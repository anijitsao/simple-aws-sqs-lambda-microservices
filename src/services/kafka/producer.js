import crypto from "node:crypto";
import { Producer, stringSerializers } from "@platformatic/kafka";

import { config } from "../../libs/kafka.client.js";
import { sendResponse } from "../../utils/response.utils.js";
import { validateSchema } from "../../utils/validation.utils.js";
import { sendKafkaReqSchema } from "../../schemas/kafka.schema.js";

export async function handler(event) {
  let producer;
  try {
    producer = new Producer({
      ...config,
      clientId: crypto.randomUUID(),
      serializers: stringSerializers,
    });
    const payload = JSON.parse(event.body);
    validateSchema(sendKafkaReqSchema, payload);
    const { username, itemPurchased, storeName } = payload;

    await producer.send({
      messages: [
        {
          topic: process.env.KAFKA_TOPIC_NAME,
          key: `${username}`,
          value: JSON.stringify({
            itemPurchased,
            storeName,
            messageId: crypto.randomUUID(),
            timestamp: new Date().toISOString(),
          }),
          headers: { source: "web-app" },
        },
      ],
    });

    console.log("Message sent to Kafka topic successfully");
    return sendResponse(process.env.SUCCESS_CODE, {
      data: { message: "Message sent to Kafka topic successfully" },
    });
  } catch (err) {
    console.log("Error occurred...", err);
    return sendResponse(process.env.ERROR_CODE, {
      error: { message: err.message },
    });
  } finally {
    await producer.close();
  }
}

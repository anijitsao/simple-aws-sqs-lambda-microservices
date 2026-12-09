import crypto from "node:crypto";
import { Producer, jsonSerializer } from "@platformatic/kafka";

import { config } from "../../libs/kafka.client.js";
async function sendMessage() {
  let producer;
  try {
    producer = new Producer({
      ...config,
      clientId: crypto.randomUUID(),
      serializers: jsonSerializer,
    });

    await producer.send({
      messages: [
        {
          topic: process.env.KAFKA_TOPIC_NAME,
          key: "user-123",
          value: JSON.stringify({ name: "Alice Doe", purchaseQty: 10 }),
          headers: { source: "web-app" },
        },
      ],
    });
    console.log("Message sent to Kafka topic successfully");
  } catch (err) {
    console.log("Error occurred...", err);
  } finally {
    await producer.close();
  }
}

sendMessage();

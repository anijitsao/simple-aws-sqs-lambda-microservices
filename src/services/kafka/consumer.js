import crypto from "node:crypto";
import { Consumer, stringDeserializer } from "@platformatic/kafka";

import { config } from "../../libs/kafka.client.js";
async function receiveMessage() {
  let consumer;
  try {
    consumer = new Consumer({
      ...config,
      deserializers: stringDeserializer,
      clientId: crypto.randomUUID(),
      groupId: process.env.KAFKA_CONSUMER_GROUP_ID,
    });

    const stream = await consumer.consume({
      topics: [process.env.KAFKA_TOPIC_NAME],
      mode: "earliest",
      autocommit: true,
      sessionTimeout: Number(process.env.KAFKA_SESSION_TIMEOUT),
      heartbeatInterval: Number(process.env.KAFKA_HEARTBEAT_INTERVAL),
    });

    stream.on("data", (message) => {
      const { key, value } = message;
      console.log(
        "message: ",
        key.toString(),
        " -> ",
        JSON.parse(value.toString()),
      );
    });

    stream.on("error", (err) => {
      console.log("Error while fetching message", err);
    });

    console.log("consumer started... waiting for message");
  } catch (err) {
    console.log("Error occurred while consuming", err);
  }
}

await receiveMessage();

import crypto from "node:crypto";

//AWS dependencies
import { ListQueuesCommand, SendMessageCommand } from "@aws-sdk/client-sqs";

// local dependencies
import { messageQueueClient } from "../libs/queue.client.js";

export async function listAllQueues() {
  const listOfQueues = await messageQueueClient.send(new ListQueuesCommand({}));
  return listOfQueues.QueueUrls;
}

export async function addMessageToQueue(
  messageAttributes,
  messageBody,
  queueUrl,
) {
  const params = {
    // DelaySeconds: 10,
    MessageAttributes: messageAttributes,
    QueueUrl: queueUrl,
    // following fields are must for FIFO queue
    MessageDeduplicationId: crypto.randomUUID(),
    MessageGroupId: process.env.MESSAGE_GROUP_ID,
    MessageBody: JSON.stringify(messageBody),
  };
  const data = messageQueueClient.send(new SendMessageCommand(params));
  return data;
}

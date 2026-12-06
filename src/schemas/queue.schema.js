import z from "zod";

const sendMessageReqSchema = z.object({
  itemPurchased: z.array(
    z.object({
      itemName: z.string().meta({
        description: "Full Name of the Item purchased",
        example: "Madhur Sugar",
      }),
      qtyPurchased: z.string().meta({
        description: "Quantity of the Item purchased",
        example: "7",
      }),
    }),
  ),
  storeName: z.string().meta({
    description: "Store Name from where the purchase is done",
    example: "Grofers",
  }),
});

const sendMessageResSchema = z.object({
  data: z.object({
    queueUrl: z.string().meta({
      description: "URL of the SQS queue where the message is published",
      example: "app-fifo-queue",
    }),
    messageId: z.string().meta({
      description: "Unique ID of the message",
      example: "uieo-llaxkel832-d790",
    }),
  }),
});

export { sendMessageReqSchema, sendMessageResSchema };

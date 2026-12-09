import z from "zod";

export const sendKafkaReqSchema = z.object({
  username: z.string().meta({
    description: "username of the Buyer",
    example: "user-123",
  }),
  itemPurchased: z.array(
    z.object({
      itemName: z.string().meta({
        description: "Full Name of the Item purchased",
        example: "Madhur Sugar",
      }),
      qtyPurchased: z.number().meta({
        description: "Quantity of the Item purchased",
        example: 7,
      }),
    }),
  ),
  storeName: z.string().meta({
    description: "Store Name from where the purchase is done",
    example: "Grofers",
  }),
});

export const sendKafkaResSchema = z.object({
  data: z.object({
    message: z.string().meta({
      description: "Success message",
      example: "Operation is completed sucessfully",
    }),
  }),
});

import fs from "node:fs";
import z from "zod";
import { createDocument } from "zod-openapi";

import {
  fileUploadReqSchema,
  fileUploadResSchema,
  failureSchema,
  getContentsResSchema,
  greetUserReqSchema,
  greetUserResSchema,
} from "../../schemas/bucket.schema.js";
import {
  sendMessageReqSchema,
  sendMessageResSchema,
} from "../../schemas/queue.schema.js";

import {
  sendKafkaReqSchema,
  sendKafkaResSchema,
} from "../../schemas/kafka.schema.js";

const jobId = z.string().meta({
  description: "A unique identifier for a job",
  example: "12345",
  id: "jobId",
});

const title = z.string().meta({
  description: "Job title",
  example: "My job",
});

const document = createDocument({
  openapi: "3.1.0",
  info: {
    title: "AWS Lambda REST APIs",
    version: "1.2.0",
  },
  paths: {
    "/upload": {
      post: {
        requestBody: {
          content: {
            "application/json": { schema: fileUploadReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: fileUploadResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
          500: {
            description: "500 Internal Server Error",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
        },
      },
    },
    "/get-contents": {
      get: {
        // Require the bearerAuth scheme for this endpoint
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: getContentsResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
          500: {
            description: "500 Internal Server Error",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
        },
      },
    },
    "/greeting": {
      post: {
        // Require the bearerAuth scheme for this endpoint
        requestBody: {
          content: {
            "application/json": { schema: greetUserReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: greetUserResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
          500: {
            description: "500 Internal Server Error",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
        },
      },
    },

    "/send-message": {
      post: {
        requestBody: {
          content: {
            "application/json": { schema: sendMessageReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: sendMessageResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
          500: {
            description: "500 Internal Server Error",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
        },
      },
    },
    "/send-kafka": {
      post: {
        requestBody: {
          content: {
            "application/json": { schema: sendKafkaReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: sendKafkaResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
          500: {
            description: "500 Internal Server Error",
            content: {
              "application/json": { schema: failureSchema },
            },
          },
        },
      },
    },
  },
});

// console.log("document", document);

export function generateSpecJSON() {
  try {
    fs.writeFileSync(
      "./src/services/docs/openapi.json",
      JSON.stringify(document, null, "\t"),
      "utf-8",
    );
    console.log("API Spec JSON is generated successfully");
  } catch (err) {
    console.log("Unable to generate API Spec JSON", err);
  }
}

// initial call to the function
generateSpecJSON();

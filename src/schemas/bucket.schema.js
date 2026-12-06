import { userInfo } from "node:os";
import z from "zod";
import { da } from "zod/v4/locales";

export const fileUploadReqSchema = z.object({
  fileName: z.string().meta({
    description: "Name of the file to store in AWS S3 bucket",
    example: "hello.txt",
  }),
  fileContents: z.string().meta({
    description: "Contents of the file",
    example: "This is hello world text",
  }),
  userId: z.string().optional().meta({
    description: "User ID of the user uploading the file",
    example: "7840awuw4js568wm4nsuar5h",
  }),
});

export const fileUploadResSchema = z.object({
  data: z.object({
    ifBucketExist: z.boolean().meta({
      description: "If the bucket is existing",
      example: true,
    }),
    uploadedFile: z.object({
      fileName: z.string().meta({
        description: "Name of the file uploaded into the S3 bucket",
        example: "hello.txt",
      }),
      url: z.string().meta({
        description: "URL of the uploaded file",
        example:
          "https://file-uploads-bucket-s3.s3.ap-southeast-1.amazonaws.com/hello.txt",
      }),
    }),
    bucketCreated: z.boolean().meta({
      description: "If any bucket is created",
      example: false,
    }),
    fileUploadStatus: z.number().meta({
      description: "Status of the upload operation",
      example: 200,
    }),
  }),
});

export const failureSchema = z.object({
  error: z.object({
    message: z.string().meta({
      description: "A failure message",
      example: "Unable to perform the operation",
    }),
  }),
});

export const getContentsResSchema = z.object({
  data: z.object({
    Contents: z.array(
      z.object({
        Key: z.string().meta({
          description: "Unique key/File Name in the bucket",
          example: "hello.txt",
        }),
        LastModified: z.string().meta({
          description: "Last modified timestamp",
          example: "2026-12-06T13:08:01.337Z",
        }),
        ETag: z.string().meta({
          description: "ETag of the file",
          example: '"d135401ba2e2b3c0966364a0a1cf9056"',
        }),
        Size: z.number().meta({
          description: "Size of the file in bytes",
          example: 66,
        }),
        StorageClass: z.string().meta({
          description: "Storage class of the file",
          example: "STANDARD",
        }),
        url: z.string().meta({
          description: "URL of the file",
          example:
            "https://file-uploads-bucket-s3.s3.ap-southeast-1.amazonaws.com/2026-12-06T13:08:00.360Z.txt",
        }),
      }),
    ),
    Marker: z.string().meta({
      description: "Marker of the file in the bucket",
      example: "",
    }),
    Prefix: z.string().meta({
      description: "Prefix of the file in the bucket",
      example: "",
    }),
    Name: z.string().meta({
      description: "Name of the bucket",
      example: "invoice-bucket",
    }),
    IsTruncated: z.boolean().meta({
      description: "If the result is Truncated",
      example: false,
    }),
  }),
});

export const greetUserReqSchema = z.object({
  name: z.string().meta({
    description: "Name of the user",
    example: "John Doe",
  }),
});

export const greetUserResSchema = z.object({
  data: z.object({
    message: z.string().meta({
      description: "Greeting message to the user",
      example: "Hello John Doe",
    }),
  }),
});

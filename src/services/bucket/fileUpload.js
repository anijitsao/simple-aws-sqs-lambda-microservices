// AWS SDK dependencies
import { PutObjectCommand } from "@aws-sdk/client-s3";

// local dependencies
import { s3Ops } from "../../libs/s3.client.js";
import { checkIfBucketExists, createBucket } from "../../utils/bucket.utils.js";
import { sendResponse } from "../../utils/response.utils.js";

import { validateSchema } from "../../utils/validation.utils.js";
import { fileUploadReqSchema } from "../../schemas/bucket.schema.js";

export async function fileUploadHandler(event) {
  try {
    const payload = JSON.parse(event.body);
    validateSchema(fileUploadReqSchema, payload);
    const { fileName, fileContents, userId } = payload;
    // check if the bucket is present
    let ifBucketExist = await checkIfBucketExists(
      process.env.FILE_UPLOAD_BUCKET,
    );
    let bucketCreated = false;

    // if the bucket is not exists create the same
    if (!ifBucketExist) {
      bucketCreated = await createBucket(process.env.FILE_UPLOAD_BUCKET);
    }
    // if userId present, create a folder with same and place the file
    const params = {
      Bucket: process.env.FILE_UPLOAD_BUCKET,
      Key: userId ? `${userId}/${fileName}` : fileName,
      Body: fileContents,
    };
    const uploadResult = await s3Ops.send(new PutObjectCommand(params));
    const res = {
      ifBucketExist,
      bucketCreated,
      fileUploadStatus: uploadResult["$metadata"].httpStatusCode,
      uploadedFile: {
        fileName,
        url: `https://${process.env.FILE_UPLOAD_BUCKET}.s3.${process.env.REGION}.${process.env.AMAZON_URL}/${params.Key}`,
      },
    };
    return sendResponse(process.env.SUCCESS_CODE, { data: res });
  } catch (error) {
    console.log("Error in file upload", error);
    const res = {
      message: "Unable to access the Bucket",
      error: error.message,
    };
    return sendResponse(process.env.ERROR_CODE, res);
  }
}

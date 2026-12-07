import { ListBucketsCommand, CreateBucketCommand } from "@aws-sdk/client-s3";
import { s3Ops } from "../libs/s3.client.js";

export async function checkIfBucketExists(bucketToCheck) {
  // data contains $metadata, Buckets and Owner info
  const data = await s3Ops.send(new ListBucketsCommand({}));

  // checking if the bucket is actually present
  for (let i = 0; i < data.Buckets.length; i++) {
    if (data.Buckets[i].Name === bucketToCheck) {
      return true;
    }
  }
  return false;
}

export async function createBucket(bucketToCreate) {
  const data = await s3Ops.send(
    new CreateBucketCommand({ Bucket: bucketToCreate }),
  );
  return data;
}

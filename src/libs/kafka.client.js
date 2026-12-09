import fs from "node:fs";
import path from "node:path";

const __dirname = import.meta.dirname;
const filePath = path.join(__dirname, "./ca/ca.pem");

export const config = {
  bootstrapBrokers: [process.env.KAFKA_BROKER_URL],

  tls: {
    ca: [fs.readFileSync(filePath, "utf-8")],
  },
  tlsServerName: true,
  sasl: {
    mechanism: process.env.KAFKA_SASL_MECHANISM,
    username: process.env.KAFKA_SASL_USERNAME,
    password: process.env.KAFKA_SASL_PASSWORD,
  },
};

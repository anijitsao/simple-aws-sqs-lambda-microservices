import fs from "node:fs";

export const config = {
  bootstrapBrokers: [process.env.KAFKA_BROKER_URL],

  tls: {
    ca: [fs.readFileSync("../ca/ca.pem", "utf-8")],
  },
  tlsServerName: true,
  sasl: {
    mechanism: process.env.KAFKA_SASL_MECHANISM,
    username: process.env.KAFKA_SASL_USERNAME,
    password: process.env.KAFKA_SASL_PASSWORD,
  },
};

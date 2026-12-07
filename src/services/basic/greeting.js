import { greetUserReqSchema } from "../../schemas/bucket.schema.js";
import { validateSchema } from "../../utils/validation.utils.js";

const greetingHandler = async (event) => {
  const headers = {
    "Content-type": "application/json",
    "x-xss-protection": "1; mode=block",
    "x-frame-options": "DENY",
  };
  try {
    const payload = event.body && JSON.parse(event.body);
    validateSchema(greetUserReqSchema, payload);
    const username = payload["name"];
    return {
      headers,
      body: JSON.stringify({ data: { message: `Hello ${username}` } }),
      // event,  // uncomment this to see the event structure
      // if you don't send status code, headers will be present in body
      statusCode: process.env.SUCCESS_CODE,
    };
  } catch (err) {
    return {
      headers,
      statusCode: process.env.ERROR_CODE,
      body: JSON.stringify({
        error: { message: "Unable to process request", error: err.toString() },
      }),
    };
  }
};

export { greetingHandler };

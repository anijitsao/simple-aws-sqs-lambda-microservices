const greetingHandler = async (event) => {
  const username = JSON.parse(event?.body)["name"] || "User";
  return {
    headers: {
      "Content-type": "application/json",
      "x-xss-protection": "1; mode=block",
      "x-frame-options": "DENY",
    },
    body: JSON.stringify({ data: { message: `Hello ${username}` } }),
    // event,  // uncomment this to see the event structure
    statusCode: 200, // if you don't send status code, headers will be present in body
  };
};

export { greetingHandler };

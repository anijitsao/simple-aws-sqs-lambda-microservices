# simple-aws-sqs-lambda-microservices

Simple [Microservices](https://aws.amazon.com/microservices/) APIs implementation using [Node JS](https://nodejs.org/en/docs/) with [AWS Lambda Functions](https://aws.amazon.com/lambda/) and [AWS Simple Queue Service](https://aws.amazon.com/sqs/) along with [AWS Simple Email Service](https://aws.amazon.com/ses/).

This example illustrates how to deploy [Microservices](https://aws.amazon.com/microservices/) using [NodeJS](https://nodejs.org/en/docs/) functions running on [AWS Lambda](https://aws.amazon.com/lambda/) using the traditional [Serverless](https://www.serverless.com/framework/docs/providers/aws/guide/intro) Framework. [Microservices](https://aws.amazon.com/microservices/) _talk_ with each other using **message queue** implemented through [AWS Simple Queue Service](https://aws.amazon.com/sqs/).

This Example works with [AWS HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop.html) events i.e. `httpApi` as well as [AWS Simple Queue Service](https://aws.amazon.com/sqs/) events i.e. `sqs`. When deployed the functions can work with various types of [AWS S3](https://aws.amazon.com/s3/) operations like `ListBuckets, CreateBucket, PutObject, GetObject`.

All _logs_ for the function is kept in [AWS Cloudwatch](https://aws.amazon.com/cloudwatch/) i.e _persistent_.

To use the code in this example you **must** have an valid [AWS account](https://aws.amazon.com/account/) and necessary [AWS IAM](https://aws.amazon.com/iam/) roles and _programmatic access_ to an user. You should **also** have an [AWS Simple Email Service ](https://aws.amazon.com/ses/) _Identity_ for sending Emails. [Zod](https://zod.dev/) is applied to validate request and response to lambda functions. For API documentation purpose [Scalar](https://scalar.com/products/docs/getting-started) is applied.

![Node JS](https://img.shields.io/badge/Node_JS-26.4.0-FFCD11?logo=nodedotjs&logoColor=FFCD11) ![Serverless Framework](https://img.shields.io/badge/Serverless_Framework-4.48.0-FD5750?logo=serverless) ![npm](https://img.shields.io/badge/npm-12.2.2-00CA8E?logo=npm) ![AWS SDK](https://img.shields.io/badge/AWS_SDK-3.1185.0-61DAFB?logo=aws) ![Zod](https://img.shields.io/badge/Zod-4.6.7-408AFF?logo=zod) ![Scalar](https://img.shields.io/badge/Scalar-2.25.3-00B388?logo=scalar&logoColor=00B388) ![Open API](https://img.shields.io/badge/Open_API-3.1.0-6BA539?logo=openapiinitiative) ![Apache Kafka](https://img.shields.io/badge/Apache_Kafka-4.3.2-7D64FF?logo=apachekafka) 

## Features

1. [AWS Lambda](https://aws.amazon.com/lambda/) functions are written using [NodeJS](https://nodejs.org/en/docs/).
2. Functions are written using latest version of [AWS SDK JavaScript v3](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/welcome.html) with all **ES6+** syntaxes like Promises, `async/await`.

<ol start="3">
  <li>
     Function are deployed using <a href="https://www.serverless.com/framework/docs/providers/aws/guide/intro">Serverless</a> Framework. Please create an account in it.
  </li>  
  <li>
    <code>serverless.yml</code> is used for deployment configuration.
  </li>  
  <li>
      All the deployment is created in <a href="https://aws.amazon.com/s3/">AWS S3</a> to store the <code>.zip</code> of the function code and <a href="https://aws.amazon.com/cloudformation/">AWS CloudFormation</a> Stack. However, for local testing and development <code>serverless-offline</code> plugin is used. For local testing and development or AWS S3 services <a href="https://neon.com/docs">Neon</a> is used.
  </li>

  <li> Basic <a href="https://aws.amazon.com/s3/">AWS S3</a> operations <code>ListBuckets, CreateBucket, PutObject, GetObject</code> are supported.</li>
</ol>

<br>

7. [AWS HTTP API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop.html) are using [AWS API GateWay](https://aws.amazon.com/api-gateway/)
8. **Three** types of events are supported namely `httpApi`, `schedule` and `sqs`.
9. Emails are sent when the corresponing functions are invoked through **HTTP POST** request
10. [NPM](https://www.npmjs.com/) dependencies are used for various purposes. 

<br>

11. This APIs can also be consumed by any <b>Frontend Application</b>.
12. [Zod](https://zod.dev/) is used for validation purpose.
13. For API documentation purpose [Scalar](https://scalar.com/products/docs/getting-started) is used. The latest specification is applied as per [Open API Initiative](https://spec.openapis.org/oas/v3.1.0.html)
14. [Kafka](https://kafka.apache.org/44/getting-started/) is integrated for message communication. [Aiven Cloud](https://aiven.io/docs/get-started) services are used for the same and it needs to create an account.


## Usage

First clone the repo

```bash
$ git clone https://github.com/anijitsao/simple-aws-sqs-lambda-microservices.git
```

Install all the necessary dependencies by going inside the directory

```bash
$ cd simple-aws-sqs-lambda-microservices

# To install necessary dependencies
$ npm install
```

### Deployment

In order to deploy the example, you need to run the following command:

```bash
$ npm start

# for local development and testing
$ npm run dev

# to run the Kafka local process
$ npm run kafka:consumer
```

### Invocation

After successful deployment, you can invoke the deployed **functions**.

However, to call HTTP API you can use any _supported_ REST Client like [Talend API Tester](https://chrome.google.com/webstore/detail/talend-api-tester-free-ed/aejoelaoggembcahagimdiliamlcdmfm?hl=en) with the `url` and _HTTP Verbs_ as shown in Terminal after using `serverless deploy`.

## API Listing
To see the API documentation please use the following command.

```shell
$ npm run generate:doc
```

If you deployed those functions locally, please visit [http://localhost:3000/docs](http://localhost:3000/docs) to see and play with the APIs. However, for AWS deployment please use the `/path/to/deployed/lambdas/docs` to see the same.

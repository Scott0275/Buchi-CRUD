import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambda from 'aws-cdk-lib/aws-lambda';

export class UnifiedCustomerRequestManagerStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // S3 bucket
    const bucket = new s3.Bucket(this, 'CustomerRequestBucket', {
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // Only for dev/test
      autoDeleteObjects: true, // Only for dev/test
    });

    // Lambda function
    const fn = new lambda.Function(this, 'EmptyFunction', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
        exports.handler = async (event) => {
          console.log("Event:", event);
          return { statusCode: 200, body: "Hello from Lambda!" };
        };
      `),
    });

    // Example: give Lambda access to the bucket
    bucket.grantReadWrite(fn);
  }
}

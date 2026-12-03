# Factorial and AWS Hosting

## Run the program

Open `index.html` in a browser, enter a non-negative whole number, and select **Calculate**. The program uses JavaScript `BigInt` so larger factorial results do not lose integer precision.

## Deploy with AWS Elastic Beanstalk

This static example can be hosted on an Elastic Beanstalk environment using the Node.js platform.

1. Create or sign in to an AWS account, enable multi-factor authentication, and choose a region.
2. Install and configure the AWS CLI and Elastic Beanstalk CLI, or use the AWS Console.
3. Create a deployment directory containing `index.html`, `style.css`, `script.js`, and a `server.js` that serves these static files on the port in `process.env.PORT` (Elastic Beanstalk provides this port).
4. Create an Elastic Beanstalk application and a Node.js environment. Select an appropriate instance size and configure access using an IAM role; do not put access keys in the application.
5. Deploy the application bundle with the Elastic Beanstalk console or CLI and wait for the environment health check to pass.
6. Open the environment URL shown in the console, test the page, and clean up/delete the environment when it is no longer needed to avoid ongoing charges.

An alternative is to deploy the same static files to an S3 bucket configured for static website hosting and optionally place CloudFront in front. AWS costs and setup requirements vary by region and configuration.

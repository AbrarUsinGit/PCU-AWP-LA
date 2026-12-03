# Factorial

## Run
Open index.html in a browser.

AWS Elastic Beanstalk steps: Create an AWS account, install AWS CLI and EB CLI, configure credentials with `aws configure`. From a Node.js app folder run `eb init`, select region and Node.js platform, then `eb create factorial-demo-env` and `eb open`. Remove it with `eb terminate factorial-demo-env` when done. AWS can charge for running resources; check current pricing. This standalone HTML page needs to be packaged into a Node.js app first.

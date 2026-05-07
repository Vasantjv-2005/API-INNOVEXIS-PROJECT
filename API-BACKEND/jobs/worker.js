const { Worker } = require("bullmq");
const Redis = require("ioredis");

const connection = new Redis();

new Worker(
  "usageQueue",
  async (job) => {
    console.log("Processing job:", job.data);
  },
  { connection }
);
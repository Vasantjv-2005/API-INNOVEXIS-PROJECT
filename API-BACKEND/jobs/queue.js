const { Queue } = require("bullmq");
const Redis = require("ioredis");

const connection = new Redis();

module.exports = new Queue("usageQueue", { connection });
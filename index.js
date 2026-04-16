
const fs = require("fs/promises");

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function readSequential() {
  console.time("Sequential");

 const f1 = await delay(1000).then(() => fs.readFile("file5.text", "utf-8"));
  console.log("Sequential file5:", f1);


  const f2 = await delay(1000).then(() => fs.readFile("file2.text", "utf-8"));
  console.log("Sequential file2:", f2);

  const f3 = await delay(1000).then(() => fs.readFile("file3.text", "utf-8"));
  console.log("Sequential file3:", f3);


  console.timeEnd("Sequential");
}

async function readConcurrent() {
  console.time("Concurrent");

  const p1 = delay(1000).then(() => fs.readFile("file5.text", "utf-8"));
  const p2 = delay(1000).then(() => fs.readFile("file2.text", "utf-8"));
  const p3 = delay(1000).then(() => fs.readFile("file3.text", "utf-8"));

  const results = await Promise.all([p1, p2, p3]);
  console.log("Concurrent results:", results);

  console.timeEnd("Concurrent");
}

async function run() {
  await readSequential();
  await readConcurrent();
}

run();






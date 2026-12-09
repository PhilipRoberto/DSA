import { MySet } from "./sets/sets";

function main() {
  // console.time("sort");
  const start = performance.now();

  
  const end = performance.now();
  console.log(`Took ${(end - start).toFixed(2)} ms`);
  // console.timeEnd("sort");
}

void main();

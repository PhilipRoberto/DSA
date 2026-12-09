import { MyQueue, PriorityQueue } from "./queue/queue";
import { MySet } from "./sets/sets";

function main() {
  // console.time("sort");
  const start = performance.now();

  // DO WORK
  const pq = new PriorityQueue();
  pq.enqueue(["John Doe", 5]);
  pq.enqueue(["Jane Doe", 4]);
  pq.enqueue(["Jake Doe", 3]);
  pq.enqueue(["Grandpa Doe", 6]);
  console.log("Current Priority Queue:\n", pq.printQueue());
  pq.dequeue();
  pq.enqueue(["Sam Doe", 5]);

  const end = performance.now();
  console.log(`Took ${(end - start).toFixed(2)} ms`);
  console.log("Current Priority Queue:\n", pq.printQueue());
  // console.timeEnd("sort");
}

void main();

type QueueableT = string | number;


export class MyQueue {
  constructor () {}

  collection: Array<QueueableT> = [];

  public showQueue() {
    return this.collection.forEach((e) => {
      console.log([`${this.collection.indexOf(e)}: ${e}`]);
    })
  }

  public enqueue(value: QueueableT) {
    return this.collection.push(value);
  }

  public dequeue(): QueueableT | undefined {
    // return this.collection.shift();
    // this.collection.splice(0, 1);
    // return console.log(this.collection);

    if (this.isEmptyQueue()) {
      return undefined;
    }

    const first = this.collection[0]!;

    for (let i = 1; i < this.collection.length; i++) {
      this.collection[i - 1] = this.collection[i]!;
    }

    this.collection.length--;

    console.log("Queue after we dequeue: ", this.collection);
    return first;
  }
  
  public front() {

    return this.collection[0];
  }

  public size(): number {
    return this.collection.length;
  }

  public isEmptyQueue(): boolean {
    return this.collection.length === 0;
  }
}

type QueueItem = [string, number];

// let's use this for numbers...
export class PriorityQueue {
  constructor() {}
  
  collection: QueueItem[] = [];

  public printQueue() {
    return this.collection;
  }

  public enqueue(element: QueueItem): QueueItem[] {
    if (this.isEmptyQueue()) {
      this.collection.push(element);
    } else {
      var added: boolean = false;
      for (var i = 0; i < this.collection.length; i++) {
        if (element[1] < this.collection[i]![1]) {
          this.collection.splice(i, 0, element);
          added = true;
          break;
        }
      }
      if (!added) {
        this.collection.push(element);
      }
    }

    return this.collection;
  }

  public dequeue(): QueueItem | undefined | null {
    if (this.isEmptyQueue()) {
      return null;
    }

    const first = this.collection[0]!;

    for (let i = 1; i < this.collection.length; i++) {
      this.collection[i - 1] = this.collection[i]!;
    }

    this.collection.length--

    console.log("Collection after dequeue: ", this.collection);

    return first;
  }

  public size(): number {
    return this.collection.length;
  }

  public isEmptyQueue(): boolean {
    return this.collection.length === 0;
  }
}

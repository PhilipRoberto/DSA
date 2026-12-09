// SETS
// sets is like an array, except that there are no duplicate items, and in no particular order.
// typically used to check the presence of an item
//  -> the built in set object does not contain all the implementations common to a set object

type MySetMethodTypes = "add" | "remove" | "count" | "print";

export class MySet {
  constructor() {}

  // the var collection will hold the set
  private collection: Array<any> = [];

  // this method will check for the presence of an element and return true or false
  has(element: any): boolean {
    return this.collection.indexOf(element) !== -1;
  }

  // this method returns the index of an element in the set
  elementIndex(element: any): number | null {
    if (!this.has(element)) {
      return null;
    }

    return this.collection.indexOf(element);
  }

  // this method returns the values in the set
  values() {
    return this.collection;
  }

  // this method adds an element to the set
  add(element: any) {
    if (this.has(element)) return;
    this.collection.push(element);
    return console.log({
      Value: element,
      Index: this.elementIndex(element),
      Collection: this.values(),
      "Collection Size": this.size(),
    });
  }

  // this method removes an element from a set
  remove(element: any) {
    var index: number | null = this.elementIndex(element);
    if (index === null) {
      return false;
    }
    return this.collection.splice(index, 1);
  }

  // this method returns the size of the collection
  size() {
    return this.collection.length;
  }

  // this method returns the union of two sets - or prehaps the union of more than two sets
  union(otherSet: MySet) {
    // the 'otherSet' parameter has to be an array like 'this.collection'
    var unionSet = new MySet();
    var firstSet = this.values();
    firstSet.forEach((e: any) => {
      unionSet.add(e);
    });
    otherSet.values().forEach((e: any) => {
      unionSet.add(e);
    });

    return console.log({
      Type: "Union Set",
      Values: unionSet.values(),
      Size: unionSet.size(),
      "First Set": firstSet,
      "Second Set": otherSet.values(),
    });
  }

  // intersection set - this method will return the intersection of two sets as a new set
  intersection(otherSet: MySet) {
    var intersectionSet = new MySet();
    var firstSet = this.values();
    firstSet.forEach((e) => {
      if (otherSet.has(e)) {
        intersectionSet.add(e);
      }
    });
    return console.log({
      Type: "Intersection Set",
      Values: intersectionSet.values(),
      Size: intersectionSet.size(),
      "First Set": firstSet,
      "Second Set": otherSet.values(),
    });
  }

  // difference - this will return the difference between the sets
  difference(otherSet: MySet) {
    var differenceSet = new MySet();
    var firstSet = this.values();

    firstSet.forEach((e: any) => {
      if (!otherSet.has(e)) {
        differenceSet.add(e);
      }
    });

    return console.log({
      Type: "Difference Set",
      Values: differenceSet.values(),
      Size: differenceSet.size(),
      'First Set': firstSet,
      'Second Set': otherSet.values(),
    })
  }

  subset(otherSet: MySet) {
    var firstSet = this.values();
    return firstSet.every((value: any) => {
      return otherSet.has(value);
    })
  }
}

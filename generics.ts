class StorageContainer<T> {
  private contents: T[];

  constructor() {
    this.contents = [];
  }

  addItem(item: T): void {
    this.contents.push(item);
  }

  getItem(idx: number): T | undefined {
    return this.contents[idx];
  }
}

const usernames = new StorageContainer<string>();
usernames.addItem("Clothes");
usernames.addItem("Jewelry");
console.log(usernames.getItem(1));

const friends = new StorageContainer<number>();
friends.addItem(142);
friends.addItem(4);
console.log(friends.getItem(1));

// let id: number = 5;
// let company: string = "Zakt Corporation";
// let isPublished: boolean = true;

// let ids: number[] = [1, 2, 3, 4, 5];
// let x: any = "pedro";
// let xArr: any[] = ["pedro", 5, true];

const concatenateValues = (a: string, b: string): string => {
  return a + b;
};

console.log(concatenateValues("Hello ", "World"));
console.log(concatenateValues("3", "5"));

interface userInterface {
  id: number;
  name: string;
  age?: string;
  greet(message: string): void;
}

const User: userInterface = {
  id: 12,
  name: "Zakt",
  age: "21",
  greet(message) {
    console.log(message);
  },
};

User.greet("Hello");

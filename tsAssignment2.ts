interface Person {
  name: string;
  age: number;
  email: string;
}

class Employee implements Person {
  name: string;
  age: number;
  email: string;

  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  displayInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
    console.log(`Email: ${this.email}`);
  }
}

let employee1 = new Employee("John", 32, "john.doe@example.com");
employee1.displayInfo();

type Union = string | number;

function handleInput(input: Union) {
  if (typeof input === "string") {
    console.log(`You entered string ${input}`);
  } else if (typeof input === "number") {
    console.log(`You entered number ${input}`);
  }
}
handleInput("Hello World");
handleInput(42);


abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super(); 
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  length: number;
  width: number;

  constructor(length: number, width: number) {
    super();
    this.length = length;
    this.width = width;
  }

  calculateArea(): number {
    return this.length * this.width;
  }
}


const circle = new Circle(5);
console.log(`Circle Area ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area ${rectangle.calculateArea()}`);




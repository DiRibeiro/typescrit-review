abstract class Animal {
  protected name: string; // Permite ser acessivel das classes que a criou das que estendem ela, mas não de fora

  constructor(name: string) {
    this.name = name;
  }

  abstract makeSound(): void;
  move(): void {
    console.log('Moving...');
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }
  makeSound(): void {
    console.log('Woof!');
    this.name = 'Joao';
  }
}

// const dog = new Dog();
// dog.makeSound();
// dog.move();

class Cat extends Animal {
  makeSound(): void {
    console.log('Meow!');
  }
}

class Person {
  // readonly só é possível mudar no constructor
  // private readonly id: string;
  // private name: string;
  // private age: number;
  // protected readonly id: string;
  // protected name: string;
  // protected age: number;

  // constructor(id: string, name: string, age: number) {
  //   this.id = id;
  //   this.name = name;
  //   this.age = age;
  // }

  // setId(id: string): void {
  //   this.id = id; 
  // }

  // Forma simplificada
  constructor(
    protected readonly id: string,
    protected readonly name: string,
    protected readonly age: number
  ) {}

  getId(): string {
    return this.id;
  }
}

const person = new Person('1', 'Diego', 23);
person.getId();
console.log(person);
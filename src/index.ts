let message: string = 'Hello World';
// message = 2; #error
message = '2';

// Type Assertion
let secondMessage = 'Hello World';
// let secondMessage: string = 'Hello World';

// Any - Evitar
let welcomeMessage: any = 'Welcome';
welcomeMessage = 2;
welcomeMessage = [];
welcomeMessage = () => {};
welcomeMessage = null;
welcomeMessage = undefined;
welcomeMessage = 'Welcome';

// Listas
const ids: number[] | Array<number> = [1, 2, 3, 4, 5];
const names: string[] = ['Diego', 'Joao', 'Maria'];
const booleans: boolean[] = [true, false, true];
const anyList: any[] = [1, 'Diego', true, null, undefined];

// Tuplas
const person: [number, string, boolean] = [1, 'Diego', true];

// Lista de Tuplas
const people: [number, string, boolean][] = [
  [1, 'Diego', true],
  [2, 'Joao', false],
  [3, 'Maria', true],
];

// Intersection Types
// Não é muito interessante o uso
const productId: string | number = '1';

// Enum
enum Colors {
  white = '#fff',
  black = '#000',
}

enum ProductCategory {
  tshirts = 'Camiseta',
  pants = 'Calça',
  shorts = 'Short',
}

const shoeCategory: ProductCategory = ProductCategory.shorts;

console.log(shoeCategory); // Short


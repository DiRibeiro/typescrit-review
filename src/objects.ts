type User = {
  id: string;
  name: string,
  age: number,
  email: string,
  password: string,
  posts?: Post[], // ? optional
  sayHello: () => string // se async declara Promise<string>
}

type Author = {
  authorID: string,
  authorBooksCount: number
}

type Post = {
  id: string;
  title: string,
}

const user: User = {
  id: '1',
  name: 'Diego',
  age: 23,
  email: '5o4yO@example.com',
  password: '123456',
  posts: [
    {
      id: '1',
      title: 'Post 1'
    },
    {
      id: '2',
      title: 'Post 2'
    }
  ],
  sayHello: () => 'Hello'
}

const sum = async (a: number, b: number): Promise<number> => a + b; // se não for async retire Promise

// Union Types
type UserAuthor = User & Author;

// Intersection Types
type UserOrAuthor = User | Author;

// const userAuthor: UserAuthor = {
//   // Contém tudo de USer e Author
// };


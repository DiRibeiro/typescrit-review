interface User extends Author {
  id: string;
  name: string,
  age: number,
  email: string,
  password: string,
  posts?: Post[], // ? optional
  sayHello: () => string // se async declara Promise<string>
}

interface Author {
  authorID: string,
  authorBooksCount: number
}

interface Post {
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
  sayHello: () => 'Hello',
  authorID: '1',
  authorBooksCount: 10
}

const sum = async (a: number, b: number): Promise<number> => a + b; // se não for async retire Promise

// const userAuthor: UserAuthor = {
//   // Contém tudo de USer e Author
// };


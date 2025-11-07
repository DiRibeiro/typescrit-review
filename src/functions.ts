type SumFunction = (a: number, b: number) => number;
type PrintFunction = (message: string) => void;

// const sum = async (a: number, b: number): Promise<number> => a + b; // se não for async retire Promise

const sum: SumFunction = (a: number, b: number) => a + b; // se não for async retire Promise

const print: PrintFunction = (message: string) => console.log(message);
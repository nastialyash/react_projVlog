
export type Category = "electronics" | "clothes" | "books";


export interface Product {
  id: number;
  title: string;
  price: number;
  category: Category;
}

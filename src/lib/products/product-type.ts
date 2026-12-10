export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock?: number;
  brand?: string;
  thumbnail: string;
  images?: string[];
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type ProductsQueryArgs = {
  limit?: number;
  skip?: number;
};

// body for POST /products/add and PUT /products/{id}
export type NewProduct = {
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
};

export type UpdateProductArgs = { id: number } & Partial<NewProduct>;

export type DeleteProductResponse = Product & {
  isDeleted: boolean;
  deletedOn: string;
};

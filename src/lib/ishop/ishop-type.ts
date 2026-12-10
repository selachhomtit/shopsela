export type IShopProduct = {
  uuid: string;
  name: string;
  description: string;
  computerSpec?: {
    processor?: string;
    ram?: string;
    storage?: string;
    gpu?: string;
    os?: string;
    screenSize?: string;
    battery?: string;
  };
  stockQuantity: number;
  priceOut: number;
  discount: number;
  thumbnail: string | null;
  warranty?: string;
  availability: boolean;
  category?: { uuid: string; name: string } | null;
  brand?: { uuid: string; name: string } | null;
};

// Spring Boot `Page<T>` response
export type IShopProductsPage = {
  content: IShopProduct[];
  totalElements: number;
  totalPages: number;
  number: number; // current page index (0-based)
  size: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
};

export type IShopProductsArgs = {
  page?: number; // 0-based
  size?: number;
};

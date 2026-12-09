export interface Category {
  categoryId: number;
  categoryName: string;
  description?: string | null;
}

export interface Product {
  productId: number;
  productName: string;
  description?: string | null;
  price: number;
  stockQuantity: number;
  categoryId: number;
  category?: Category;
}

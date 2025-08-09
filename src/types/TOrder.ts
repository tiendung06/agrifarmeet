import type { TProduct } from "./TProduct";

export type TOrder = {
  id: string;
  name: string;
  phone: string;
  address: string;
  total: number;
  createdAt: string;
  items: TProduct[];
};

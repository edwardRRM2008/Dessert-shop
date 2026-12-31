import axios from "axios";
import type { ProductType } from "../../types/ProductType";

const api = axios.create({
    baseURL: "http://localhost:3000",
})

// GET: All the deserts
export async function fetchDesserts(): Promise<ProductType[]> {
  // Here I create a delay of 1.2 seconds
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const res = await api.get<ProductType[]>("/desserts");
  return res.data;
}

// GET: A dessert per ID
export async function fetchDessertById(id: number): Promise<ProductType> {
  const res = await api.get<ProductType>(`/desserts/${id}`);
  return res.data;
}

// POST: Create a new dessert, without an ID (json-server assigns it)
export async function createDessert(
  dessert: Omit<ProductType, "id">
): Promise<ProductType> {
  const res = await api.post<ProductType>("/desserts", dessert);
  return res.data;
}

// PUT: Update the dessert, sending the complete object
export async function updateDessert(dessert: ProductType): Promise<ProductType> {
  const res = await api.put<ProductType>(`/desserts/${dessert.id}`, dessert);
  return res.data;
}

// DELETE: Delete a dessert per ID
export async function deleteDessert(id: number): Promise<void> {
  await api.delete(`/desserts/${id}`);
}
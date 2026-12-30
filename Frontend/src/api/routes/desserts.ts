import axios from "axios";
import type { ProductType } from "../../types/ProductType";

const api = axios.create({
    baseURL: "http://localhost:3000",
})

// GET: todos los postres
export async function fetchDesserts(): Promise<ProductType[]> {
  const res = await api.get<ProductType[]>("/desserts");
  return res.data;
}

// GET: un postre por id
export async function fetchDessertById(id: number): Promise<ProductType> {
  const res = await api.get<ProductType>(`/desserts/${id}`);
  return res.data;
}

// POST: crear un postre nuevo, sin id (json-server lo asigna)
export async function createDessert(
  dessert: Omit<ProductType, "id">
): Promise<ProductType> {
  const res = await api.post<ProductType>("/desserts", dessert);
  return res.data;
}

// PUT: actualizar un postre enviando el objeto completo
export async function updateDessert(dessert: ProductType): Promise<ProductType> {
  const res = await api.put<ProductType>(`/desserts/${dessert.id}`, dessert);
  return res.data;
}

// DELETE: borrar un postre por id
export async function deleteDessert(id: number): Promise<void> {
  await api.delete(`/desserts/${id}`);
}
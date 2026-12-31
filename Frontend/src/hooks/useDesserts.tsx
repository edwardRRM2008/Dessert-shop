import { useQuery } from "@tanstack/react-query";
import { fetchDesserts } from "../api/routes/desserts";

export function useDesserts() {
  return useQuery({
    queryKey: ["desserts"],
    queryFn: fetchDesserts,
  });
}
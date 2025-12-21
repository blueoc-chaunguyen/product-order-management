import useFetch from "./useFetch";

export default function useProducts() {
  return useFetch((http) => http.get("/products").then((r) => r.data), []);
}


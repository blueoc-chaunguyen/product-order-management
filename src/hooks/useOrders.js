import useFetch from "./useFetch";

export default function useOrders() {
  return useFetch((http) => http.get("/orders").then((r) => r.data), []);
}


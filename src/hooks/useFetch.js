import { useCallback, useEffect, useState } from "react";
import { getApiErrorMessage, http } from "../api/http";

export default function useFetch(getter, deps = []) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const run = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await getter(http);
      setData(result);
      return result;
    } catch (e) {
      setError(getApiErrorMessage(e));
      throw e;
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run().catch(() => {});
  }, [run]);

  return { data, setData, isLoading, error, refetch: run };
}


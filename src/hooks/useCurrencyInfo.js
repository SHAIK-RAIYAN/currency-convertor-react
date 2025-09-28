import { useState, useCallback } from "react";

function useCurrencyInfo() {
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (from, to, amount) => {
    try {
      setError(null);
      const res = await fetch(
        `https://v6.exchangerate-api.com/v6/${
          import.meta.env.VITE_EXCHANGE_API_KEY
        }/pair/${from}/${to}/${amount}`
      );
      if (!res.ok) throw new Error("Failed to fetch conversion data");
      const jsonData = await res.json();
      const newData = {
        result: jsonData.conversion_result,
        rate: jsonData.conversion_rate,
      };
      return newData;
    } catch (err) {
      setError(err.message || "Something went wrong!");
    }
  }, []);

  return { error, fetchData };
}

export default useCurrencyInfo;

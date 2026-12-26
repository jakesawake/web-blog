import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

function useLocalStorage<T>(
  key: string,
  check: (value: unknown) => value is T,
  fallback: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [data, setData] = useState<T>(() => {
    try {
      const rawStr = localStorage.getItem(key);
      if (rawStr === null) return fallback;
      const parsedData: unknown = JSON.parse(rawStr);
      return check(parsedData) ? parsedData : fallback;
    } catch (error) {
      console.log(error);
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.warn(error);
    }
  }, [key, data]);

  return [data, setData];
}

export { useLocalStorage };

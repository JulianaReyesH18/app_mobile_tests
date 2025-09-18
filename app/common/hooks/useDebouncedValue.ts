import {useEffect, useState} from 'react';

type DebouncedValue = string | number | undefined;

type UseDebouncedValueProps<T extends DebouncedValue> = {
  value: T;
  delay?: number;
  callback?: (debouncedValue: T) => void;
};

function useDebouncedValue<T extends DebouncedValue>({
  value,
  delay = 1000,
  callback,
}: UseDebouncedValueProps<T>) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  useEffect(() => {
    if (callback) {
      callback(debouncedValue as unknown as T);
    }
  }, [debouncedValue, callback]);

  return {debouncedValue};
}

export default useDebouncedValue;

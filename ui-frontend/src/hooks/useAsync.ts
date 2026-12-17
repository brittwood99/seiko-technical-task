import { useEffect, useState } from 'react';
import { ASYNC_LOADING } from '../constants';
import type { AsyncState, Loader } from '../types';

//runs an async loader whenever its reference changes and tracks loading/error/success state

export function useAsync<T>(load: Loader<T>): AsyncState<T> {
  const [result, setResult] = useState<{ load: Loader<T>; state: AsyncState<T> }>({
    load,
    state: ASYNC_LOADING,
  });

  useEffect(() => {
    let cancelled = false;
    load()
      .then((data) => {
        if (!cancelled) setResult({ load, state: { status: 'success', data } });
      })
      .catch((err: unknown) => {
        const error = err instanceof Error ? err : new Error(String(err));
        if (!cancelled) setResult({ load, state: { status: 'error', error } });
      });
    return () => {
      cancelled = true;
    };
  }, [load]);

  return result.load === load ? result.state : ASYNC_LOADING;
}

import type { AsyncContentProps } from '../types';

//renders loading, error, empty, or loaded content for an AsyncState value

export function AsyncContent<T>({
  state,
  loadingText = 'Loading…',
  errorPrefix = 'Failed to load',
  isEmpty,
  emptyText = 'Nothing to show.',
  children,
}: AsyncContentProps<T>) {
  if (state.status === 'loading') return <p role="status">{loadingText}</p>;
  if (state.status === 'error') {
    return <p role="alert">{`${errorPrefix}: ${state.error.message}`}</p>;
  }
  if (isEmpty?.(state.data)) return <p role="status">{emptyText}</p>;
  return <>{children(state.data)}</>;
}

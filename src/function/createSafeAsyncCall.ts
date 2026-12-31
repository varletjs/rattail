export interface CreateSafeAsyncCallOptions {
  onError: (error: unknown) => void
}

export function createSafeAsyncCall({ onError }: CreateSafeAsyncCallOptions) {
  return async function safeAsyncCall<Args extends any[], T>(
    fn: (...args: Args) => Promise<T>,
    ...args: Args
  ): Promise<T | undefined> {
    try {
      return await fn(...args)
    } catch (e) {
      onError(e)
    }
  }
}

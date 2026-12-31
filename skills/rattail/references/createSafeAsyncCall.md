---
category: Function
---

# createSafeAsyncCall

## Documentation

- [English](https://rattail.varletjs.org/function/create-safe-async-call)
- [Chinese docs](https://rattail.varletjs.org/zh/function/create-safe-async-call)

Creates an async caller that handles every error in one place. When the call fails, the error goes to `onError` and the result is `undefined`. To handle the error at each call site, use [tryAsyncCall](tryAsyncCall.md).

### Usage

```ts
import { createSafeAsyncCall } from 'rattail'

const safeAsyncCall = createSafeAsyncCall({
  onError: (error) => reportError(error),
})

const user = await safeAsyncCall(() => fetchUser(1))
// User, or undefined after the error is reported

// Pass arguments directly
const user2 = await safeAsyncCall(fetchUser, 1)
```

#### Rethrow specific errors

An error thrown by `onError` is passed on to the caller.

```ts
const safeAsyncCall = createSafeAsyncCall({
  onError(error) {
    if (error instanceof AuthError) {
      throw error
    }

    reportError(error)
  },
})
```

### Arguments

| Arg               | Type                       | Description                                  |
| ----------------- | -------------------------- | -------------------------------------------- |
| `options.onError` | `(error: unknown) => void` | Called with the error each time a call fails |

### Return

| Type                                                                            | Description                                                              |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `(fn: (...args: Args) => Promise<T>, ...args: Args) => Promise<T \| undefined>` | Calls `fn` with `args` and returns its result, or `undefined` on failure |

## Type declarations

```ts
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
```

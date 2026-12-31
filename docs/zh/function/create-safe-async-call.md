# createSafeAsyncCall

创建一个统一处理错误的异步调用函数。调用失败时，错误交给 `onError`，返回值为 `undefined`。需要在每个调用处自行处理错误时，请使用 [tryAsyncCall](/zh/function/try-async-call)。

### 用法

```ts
import { createSafeAsyncCall } from 'rattail'

const safeAsyncCall = createSafeAsyncCall({
  onError: (error) => reportError(error),
})

const user = await safeAsyncCall(() => fetchUser(1))
// 成功时为 User；失败时上报错误，返回 undefined

// 直接传参
const user2 = await safeAsyncCall(fetchUser, 1)
```

#### 继续抛出特定错误

`onError` 里抛出的错误会继续抛给调用方。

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

### 参数

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `options.onError` | `(error: unknown) => void` | 每次调用失败时执行，参数为捕获到的错误 |

### 返回值

| 类型 | 说明 |
| --- | --- |
| `(fn: (...args: Args) => Promise<T>, ...args: Args) => Promise<T \| undefined>` | 用 `args` 调用 `fn` 并返回结果，失败时返回 `undefined` |

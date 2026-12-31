import { describe, expect, expectTypeOf, it, vi } from 'vite-plus/test'
import { createSafeAsyncCall } from '../src'

describe('createSafeAsyncCall', () => {
  it('should return the result without calling onError on success', async () => {
    const onError = vi.fn()
    const safeAsyncCall = createSafeAsyncCall({ onError })
    const result = await safeAsyncCall(() => Promise.resolve(42))

    expectTypeOf(result).toEqualTypeOf<number | undefined>()
    expect(result).toBe(42)
    expect(onError).not.toHaveBeenCalled()
  })

  it('should pass arguments to the async function', async () => {
    const safeAsyncCall = createSafeAsyncCall({ onError: vi.fn() })
    const add = (a: number, b: number) => Promise.resolve(a + b)

    expect(await safeAsyncCall(add, 3, 4)).toBe(7)
  })

  it('should send every error to the same handler and return undefined', async () => {
    const onError = vi.fn()
    const safeAsyncCall = createSafeAsyncCall({ onError })
    const error = new Error('fail')

    expect(await safeAsyncCall(() => Promise.reject(error))).toBeUndefined()
    expect(await safeAsyncCall(() => Promise.reject('rejected'))).toBeUndefined()
    expect(onError.mock.calls).toEqual([[error], ['rejected']])
  })

  it('should handle falsy rejections and synchronous throws', async () => {
    const onError = vi.fn()
    const safeAsyncCall = createSafeAsyncCall({ onError })
    const error = new Error('sync')

    expect(await safeAsyncCall(() => Promise.reject(undefined))).toBeUndefined()
    expect(
      await safeAsyncCall((): Promise<number> => {
        throw error
      }),
    ).toBeUndefined()
    expect(onError.mock.calls).toEqual([[undefined], [error]])
  })

  it('should reject when onError throws', async () => {
    const error = new Error('fail')
    const safeAsyncCall = createSafeAsyncCall({
      onError(e) {
        throw e
      },
    })

    await expect(safeAsyncCall(() => Promise.reject(error))).rejects.toBe(error)
  })
})

import {
  act,
  renderHook,
  RenderHookResult,
  waitFor,
} from '@testing-library/react';
import { useRequest } from '..';

const mockRequest = (req: number) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (req === 0) {
        reject(new Error('fail'));
      } else {
        resolve('success');
      }
    }, 1000);
  });

describe('useRequest', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  it('useRequest 存在', () => {
    expect(useRequest).toBeDefined();
  });
  let hook: RenderHookResult<ReturnType<typeof useRequest>, any>;
  it('正常请求', async () => {
    act(() => {
      hook = renderHook(() => useRequest(mockRequest));
    });
    expect(hook.result.current.loading).toBe(false);
    act(() => {
      hook.result.current.run();
    });
    expect(hook.result.current.loading).toBe(true);
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(hook.result.current.loading).toBe(false);
      expect(hook.result.current.data).toBe('success');
    });
  });
  it('错误请求', async () => {
    act(() => {
      hook = renderHook(() => useRequest(mockRequest));
    });
    expect(hook.result.current.loading).toBe(false);
    act(() => {
      hook.result.current.run(0);
    });
    expect(hook.result.current.loading).toBe(true);
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(hook.result.current.loading).toBe(false);
      expect(hook.result.current.error).toEqual(new Error('fail'));
    });
  });
});

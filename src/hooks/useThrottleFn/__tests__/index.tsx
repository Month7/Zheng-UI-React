import {
  act,
  renderHook,
  RenderHookResult,
  waitFor,
} from '@testing-library/react';
import { useThrottleFn } from '../index';

function sleep(time: number) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, time);
  });
}

describe('useThrottleFn', () => {
  let hook: RenderHookResult<ReturnType<typeof useThrottleFn>, any>;
  let mockFn: jest.Mock<any, any, any>;
  test('延迟后调用', async () => {
    // 频繁调用 run，但只会每隔 1000ms 后执行一次相关函数
    jest.useFakeTimers();
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() => useThrottleFn(mockFn, 1000));
    });
    const { run } = hook.result.current;
    act(() => {
      run(1);
      jest.advanceTimersByTime(50);
      run(2);
      jest.advanceTimersByTime(50);
      run(3);
      jest.advanceTimersByTime(50);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenLastCalledWith(3);
    });
    jest.useRealTimers();
  });
  test('只在延迟前调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useThrottleFn(mockFn, 500, {
          leading: true,
          trailing: false,
        }),
      );
    });
    const { run } = hook.result.current;
    act(() => {
      run(1);
      jest.advanceTimersByTime(50);
      run(2);
      jest.advanceTimersByTime(50);
      run(3);
    });
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledTimes(0);
    });
    await act(async () => {
      await sleep(500);
      hook.result.current.run(4);
      hook.result.current.run(5);
      hook.result.current.run(6);
      hook.result.current.run(7);
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith(4);
    });
  });
  test('延迟前后均调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useThrottleFn(mockFn, 500, {
          leading: true,
          trailing: true,
        }),
      );
    });
    const { run } = hook.result.current;
    await act(async () => {
      run(1);
      run(2);
      run(3);
      await sleep(500);
      run(4);
      run(5);
      run(6);
      expect(mockFn).toHaveBeenCalledTimes(2);
      expect(mockFn).toHaveBeenCalledWith(3);
      expect(mockFn).toHaveBeenLastCalledWith(4);
    });
  });
  test('延迟前后均不调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useThrottleFn(mockFn, 1000, {
          trailing: false,
          leading: false,
        }),
      );
    });
    const { run } = hook.result.current;
    await act(async () => {
      run(1);
      run(2);
      run(3);
      await sleep(500);
      run(4);
      run(5);
      run(6);
      expect(mockFn).toHaveBeenCalledTimes(0);
    });
  });
  test('取消功能', async () => {
    // 频繁调用 run，但只会每隔 1000ms 后执行一次相关函数
    jest.useFakeTimers();
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() => useThrottleFn(mockFn, 1000));
    });
    const { run, cancel } = hook.result.current;
    act(() => {
      run(1);
      jest.advanceTimersByTime(50);
      run(2);
      jest.advanceTimersByTime(50);
      run(3);
      jest.advanceTimersByTime(50);
      cancel();
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledTimes(0);
    });
    jest.useRealTimers();
  });
});

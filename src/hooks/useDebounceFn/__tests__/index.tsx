import {
  act,
  renderHook,
  RenderHookResult,
  waitFor,
} from '@testing-library/react';
import { useDebounceFn } from '..';

describe('useDebounceFn', () => {
  let hook: RenderHookResult<ReturnType<typeof useDebounceFn>, any>;
  let mockFn: jest.Mock<any, any, any>;
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  test('延迟后调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() => useDebounceFn(mockFn, 1000));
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
  });
  test('延迟前后均调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useDebounceFn(mockFn, 1000, {
          leading: true,
        }),
      );
    });
    const { run } = hook.result.current;
    act(() => {
      run(1);
    });
    act(() => {
      expect(mockFn).toHaveBeenCalledWith(1);
    });
    act(() => {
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
      expect(mockFn).toHaveBeenCalledTimes(2);
      expect(mockFn).toHaveBeenLastCalledWith(3);
    });
  });
  test('只在延迟前调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useDebounceFn(mockFn, 1000, {
          leading: true,
          trailing: false,
        }),
      );
    });
    const { run } = hook.result.current;
    act(() => {
      run(1);
    });
    act(() => {
      expect(mockFn).toHaveBeenCalledWith(1);
    });
    act(() => {
      jest.advanceTimersByTime(50);
      run(2);
      jest.advanceTimersByTime(50);
      run(3);
      jest.advanceTimersByTime(1000);
      run(4);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledTimes(2);
      expect(mockFn).toHaveBeenLastCalledWith(4);
    });
  });
  test('延迟后不调用', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() =>
        useDebounceFn(mockFn, 1000, {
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
      jest.advanceTimersByTime(50);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(mockFn).toHaveBeenCalledTimes(0);
    });
  });
  test('取消功能', async () => {
    mockFn = jest.fn();
    act(() => {
      hook = renderHook(() => useDebounceFn(mockFn, 1000));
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
  });
});

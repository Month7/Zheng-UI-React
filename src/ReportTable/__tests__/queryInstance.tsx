import { act, renderHook, RenderHookResult } from '@testing-library/react';
import { useQuery } from '../core';

describe('query', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  test('query 实例结构正常', () => {
    let hooks: RenderHookResult<ReturnType<typeof useQuery>, any>;
    act(() => {
      hooks = renderHook(() => useQuery({}));
    });
    act(() => {
      expect(hooks.result.current.length).toBe(2);
      const [queryInstance] = hooks.result.current;
      expect(queryInstance).toHaveProperty('setQuery');
      expect(queryInstance).toHaveProperty('saveQuery');
      expect(queryInstance).toHaveProperty('getQuery');
      expect(queryInstance).toHaveProperty('resetQuery');
    });
  });
  test('defaultQuery 正常', () => {
    const defaultQuery = {
      b: 2,
    };
    let hooks: RenderHookResult<ReturnType<typeof useQuery>, any>;
    act(() => {
      hooks = renderHook(() => useQuery(defaultQuery));
    });
    act(() => {
      const [queryInstance, queryData] = hooks.result.current;
      expect(queryInstance.getQuery()).toEqual(defaultQuery);
      expect(queryData).toEqual(defaultQuery);
    });
  });
  test('setQuery 正常', async () => {
    const mockFn = jest.fn();
    let hooks: RenderHookResult<ReturnType<typeof useQuery>, any>;
    act(() => {
      hooks = renderHook(() => useQuery({}, mockFn));
    });
    act(() => {
      const [queryInstance] = hooks.result.current;
      expect(queryInstance.getQuery()).not.toHaveProperty('a');
      queryInstance.setQuery({
        a: 1,
      });
      expect(mockFn).toBeCalled();
    });
    act(() => {
      const [queryInstance, queryData] = hooks.result.current;
      expect(queryInstance.getQuery()).toHaveProperty('a');
      expect(queryInstance.getQuery().a).toBe(1);
      expect(queryData).toEqual(queryInstance.getQuery());
    });
  });
});

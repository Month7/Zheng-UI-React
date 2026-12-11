import {
  act,
  renderHook,
  RenderHookResult,
  waitFor,
} from '@testing-library/react';
import { useService } from '../core';
import { DATA_SOURCE_TOTAL, getDataSource } from '../demo/util';

describe('service', () => {
  let serviceHook: RenderHookResult<ReturnType<typeof useService>, any>;
  const beforeRequest = jest.fn();
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  beforeEach(() => {
    act(() => {
      serviceHook = renderHook(() =>
        useService({
          getData: getDataSource,
          defaultQuery: {},
          beforeRequest,
        }),
      );
    });
  });
  test('beforeRequest 正常执行', () => {
    act(() => {
      expect(beforeRequest).toBeCalled();
    });
  });
  test('数据正常', async () => {
    act(() => {
      const { loading } = serviceHook.result.current;
      expect(loading).toBe(true);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      const { loading, totalCount } = serviceHook.result.current;
      expect(totalCount).toBe(DATA_SOURCE_TOTAL);
      expect(loading).toBe(false);
    });
  });
  test('getTableData 方法正常', async () => {
    const { getTableData } = serviceHook.result.current;
    act(() => {
      getTableData({
        gender: 'boy',
      });
    });
    act(() => {
      expect(beforeRequest).toBeCalled();
      const { loading } = serviceHook.result.current;
      expect(loading).toBe(true);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      const { loading, tableData } = serviceHook.result.current;
      const illegalData = tableData.filter((_) => _.gender !== 'boy');
      expect(illegalData.length).toBe(0);
      expect(loading).toBe(false);
    });
  });
});

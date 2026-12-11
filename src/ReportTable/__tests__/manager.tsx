import {
  act,
  renderHook,
  RenderHookResult,
  waitFor,
} from '@testing-library/react';
import { StatusEnum } from '../adapter/antd-preset/types';
import { useCreateManager } from '../core/manager';
import { getDataSource } from '../demo/util';

describe('manager', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });
  afterAll(() => {
    jest.useRealTimers();
  });
  test('正常请求时，状态正确流转', async () => {
    let hook: RenderHookResult<ReturnType<typeof useCreateManager>, any>;
    act(() => {
      hook = renderHook(() =>
        useCreateManager({
          getData: getDataSource,
          defaultQuery: {},
        }),
      );
    });
    act(() => {
      expect(hook.result.current.manager.status).toBe(StatusEnum.Loading);
    });
    act(() => {
      jest.runAllTimers();
    });
    await waitFor(() => {
      expect(hook.result.current.manager.status).toBe(StatusEnum.Resolved);
    });
  });
});

import { act, renderHook, RenderHookResult } from '@testing-library/react';
import { usePagination } from '../core';
import { useCreateManager } from '../core/manager';
import { getDataSource } from '../demo/util';

describe('pagination', () => {
  let managerHook: RenderHookResult<ReturnType<typeof useCreateManager>, any>;
  let pageHook: RenderHookResult<ReturnType<typeof usePagination>, any>;
  beforeEach(() => {
    act(() => {
      managerHook = renderHook(() =>
        useCreateManager({
          getData: getDataSource,
          defaultQuery: {},
        }),
      );
    });
    act(() => {
      pageHook = renderHook(() =>
        usePagination(managerHook.result.current.manager),
      );
    });
  });
  test('page Hook 结构正常', () => {
    act(() => {
      const { currentPage, paginationManager } = pageHook.result.current;
      expect(currentPage).not.toBeUndefined();
      expect(paginationManager).not.toBeUndefined();
    });
  });
  test('pageInstance 功能正常', async () => {
    act(() => {
      const { currentPage } = pageHook.result.current;
      expect(currentPage).toBe(1);
      const { paginationManager } = pageHook.result.current;
      paginationManager.setCurrentPage(3);
    });
    act(() => {
      expect(managerHook.result.current.manager.getQuery().page).toBe(3);
      const { currentPage } = pageHook.result.current;
      expect(currentPage).toBe(3);
    });
  });
});

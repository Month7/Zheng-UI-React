import { useMemo, useState } from 'react';
import { Manager } from '../adapter/antd-preset/types';

export const usePagination = (manager: Manager) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const paginationManager = useMemo(
    () => ({
      setCurrentPage: (page: number) => {
        // 翻页时，将当前页数同步到 query
        manager.setQuery({ page });
        setCurrentPage(page);
        manager.refresh();
      },
    }),
    [manager],
  );
  return {
    currentPage,
    paginationManager,
  };
};

import { QueryData } from "../../adapter/antd-preset/types"
import { cloneDeep } from 'lodash';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "../const";

export const getDefaultQuery = (defaultQuery: QueryData) => {
  return {
    ...cloneDeep(defaultQuery),
    page: DEFAULT_PAGE,
    pageSize: DEFAULT_PAGE_SIZE
  }
}
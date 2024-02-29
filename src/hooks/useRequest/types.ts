export type FetchState = {
  loading: boolean;
  params: any;
  data: any;
  error: any;
};

export type RequestOptions = {
  auto?: boolean;
  params?: any;
};

export type FetchInitOptions = RequestOptions & {
  serviceRef: any;
  forceUpdate: () => any;
};

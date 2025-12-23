export type CustomResponse<T> = {
  message?: string;
  data?: T | null;
  success: boolean;
  error?: {
    errors?: {
      code?: string;
      attr?: string;
      detail?: string;
    }[];
  };
};

export type CustomPaginatedResponse<T> = CustomResponse<T[]> & {
  count: number;
  next: number | null;
  pagesCount: number | null;
  previous: number | null;
};

export type PaginationParams = {
  pageSize?: number;
  page?: number;
};

export type CustomResponse<T> = {
  message?: string;
  data?: T | null;
  results?: T | null; // TODO: Remove this after the new API
  columns?: T | null; // TODO: Remove this after the new API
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
  data?: {
    results?: T[];
  };
};

export type CustomPaginatedSupersetResponse<T> = CustomResponse<T[]> & {
  data: {
    page?: number;
    page_size?: number;
    count?: number;
    next?: number | null;
    previous?: number | null;
    total?: number;
    results?: T[];
  };
};

export type PaginationParams = {
  pageSize?: number;
  page?: number;
};

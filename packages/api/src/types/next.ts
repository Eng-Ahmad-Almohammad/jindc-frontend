export type CacheProps = {
  cache?: RequestCache;
  next?: { revalidate: number; tags: string[] };
};

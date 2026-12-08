---
title: "TanStack Query v5: Understanding the useQuery API"
sidebar_label: "TanStack Query - useQuery API"
description: My notes on the options and return values of useQuery, the TanStack Query hook I use most.
slug: "/React/useQuery-API"
last_update:
  date: 2024-09-12
keywords:
  - React
  - Hooks
  - State Management
  - React Query
  - TanStack Query
  - useQuery
tags:
  - React
---

>  **Some background:**  
[**TanStack Query**](https://tanstack.com/query/latest), formerly **React Query**, has been one of my favorite tools in the React ecosystem over the past year. [**useQuery**](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery) is the hook I use most. I like how much of the day-to-day work of fetching data it handles. One call to `useQuery` can replace a lot of async code I used to write by hand. It also has so many options that I keep having to look them up.  
I wrote these notes to go through the options and return values in one place, so next time I open the docs I can spend a little less time getting my bearings.


**useQuery** accepts two arguments: an options object and an optional **queryClient**.

```tsx
const {
  data,
  error,
  isLoading,
  refetch,
  ...otherQueryInfo
} = useQuery(options, queryClient);
```

## **Basic Usage** {#基本用法}

This example assumes a `QueryClientProvider` higher in the tree provides the client.

```tsx
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

type User = {
  id: number;
  name: string;
  email: string;
};

const fetchUser = async (id: number): Promise<User> => {
  const response = await axios.get(`/api/users/${id}`);
  return response.data;
};

const UserComponent: React.FC<{ userId: number }> = ({ userId }) => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  return (
    <div>
      <h2>{data?.name}</h2>
      <p>Email: {data?.email}</p>
      <button onClick={() => refetch()}>Refetch</button>
    </div>
  );
};

export default UserComponent;

```


<br/>


## **The Options Object** {#options-配置物件}

### **Basic Options** {#基本配置}

1. **queryKey**: `readonly unknown[]` (required)
    - The query's unique cache key. Changing the key switches to that query. Whether it fetches depends on freshness and whether the query is enabled.
    - **Example**: `['user', 1]`
2. **queryFn**: `(context: QueryFunctionContext) => Promise<TQueryFnData>` (required unless you configured a default query function)
    - The function that fetches the data. It must resolve with data other than `undefined`, or throw or reject on failure.
    - **Example**: `async () => { const response = await axios.get('/api/user'); return response.data; }`

### **Execution Conditions and State Control** {#執行條件與狀態控制}

1. **enabled**: `boolean | (query: Query) => boolean` (optional; default: `true`)
    - Controls whether the query runs automatically. Useful for queries that depend on other data.
2. **retry**: `boolean | number | (failureCount: number, error: TError) => boolean` (optional. Defaults to `3` on the client and `0` on the server.)
    - The number of retries after a query fails, or custom logic for deciding whether to retry.
3. **retryOnMount**: `boolean` (optional; default: `true`)
    - Whether to retry a query with an existing error when the component remounts.
4. **retryDelay**: `number | (retryAttempt: number, error: TError) => number` (optional)
    - The delay between retries. Supports strategies such as exponential backoff.
5. **refetchOnMount**: `boolean | "always" | ((query: Query) => boolean | "always")` (optional; default: `true`)
    - Controls refetching on mount. With `true`, the query refetches if the data is stale.
6. **refetchOnWindowFocus**: `boolean | "always" | ((query: Query) => boolean | "always")` (optional; default: `true`)
    - Controls refetching when the window regains focus. With `true`, the query refetches if the data is stale.
7. **refetchOnReconnect**: `boolean | "always" | ((query: Query) => boolean | "always")` (optional; default: `true`)
    - Controls refetching when the network reconnects. With `true`, the query refetches if the data is stale.

### **Caching and Data Handling** {#快取與資料處理}

1. **staleTime**: `number | (query: Query) => number` (optional; default: `0`)
    - How long, in milliseconds, the data remains fresh before being considered stale.
2. **gcTime**: `number | Infinity` (optional; default: `5 * 60 * 1000`, or `Infinity` for SSR)
    - How long unused cached data remains in memory.
3. **initialData**: `TQueryFnData | () => TQueryFnData | undefined` (optional)
    - Sets the initial data for the query. This data is considered stale unless `staleTime` is also configured.
4. **initialDataUpdatedAt**: `number | (() => number | undefined)` (optional)
    - The timestamp of the initial data's last update.
5. **placeholderData**: `TQueryFnData | (previousValue: TQueryFnData | undefined, previousQuery: Query | undefined) => TQueryFnData | undefined` (optional)
    - Shows placeholder data while the query is pending. It belongs to the current observer and stays out of the query cache.
6. **structuralSharing**: `boolean | (oldData: unknown | undefined, newData: unknown) => unknown` (optional; default: `true`)
    - Enables structural sharing between old and new data to improve performance.
7. **select**: `(data: TQueryFnData) => TData` (optional)
    - Selects or transforms the data for this component. The cached data stays the same.

### **Network State and Background Operations** {#網路狀態與背景操作}

1. **networkMode**: `'online' | 'always' | 'offlineFirst'` (optional; default: `'online'`)
    - Controls how the query runs as network conditions change.
2. **refetchInterval**: `number | false | ((query: Query) => number | false | undefined)` (optional)
    - The automatic refetch interval in milliseconds. Set to `false` to disable automatic polling.
3. **refetchIntervalInBackground**: `boolean` (optional; default: `false`)
    - Whether refetching continues while the window or tab is in the background.

### **Error Handling and Other Options** {#錯誤處理與其他}

1. **throwOnError**: `undefined | boolean | (error: TError, query: Query) => boolean` (optional; default: `undefined`)
    - Whether to throw query errors or return them as state for the component to handle.
2. **queryKeyHashFn**: `(queryKey: QueryKey) => string` (optional)
    - A custom hashing function for `queryKey`.
3. **notifyOnChangeProps**: `string[] | "all" | (() => string[] | "all" | undefined)` (optional)
    - Controls which property changes cause the component to re-render.
4. **meta**: `Record<string, unknown>` (optional)
    - Additional query metadata that can be used during the query's execution.
5. **queryClient**: `QueryClient` (optional)
    - Pass a custom client as the second argument to `useQuery`. Otherwise, it uses the client from the nearest `QueryClientProvider`.


<br/>


## **Return Values** {#回傳值}

### **Data** {#資料類}

1. **data**: `TData | undefined`
    - The last successful data, or the configured initial or currently displayed placeholder data. If there is no data, this is `undefined`.
2. **dataUpdatedAt**: `number`
    - The timestamp of the most recent successful data update.
3. **isStale**: `boolean`
    - `true` if the data is stale.
4. **isPlaceholderData**: `boolean`
    - `true` if the data currently being shown is placeholder data.

### **Status** {#狀態類}

1. **status**: `'pending' | 'error' | 'success'`
    - The query's current status:
        - `pending`: The query has no data or error to report yet. Check `fetchStatus` to tell whether it's actually fetching.
        - `error`: The query failed.
        - `success`: The query succeeded.
2. **fetchStatus**: `'fetching' | 'paused' | 'idle'`
    - Describes the query's fetching state:
        - `fetching`: The query is running.
        - `paused`: The query is paused.
        - `idle`: The query is idle.
3. **isFetched**: `boolean`
    - Whether the query has ever been fetched.
4. **isFetchedAfterMount**: `boolean`
    - Whether the query has been fetched since the component mounted.

### **States Derived from `status`** {#status-的衍生狀態}

1. **isPending**: `boolean`
    - `true` when `status` is `pending`.
2. **isSuccess**: `boolean`
    - `true` when `status` is `success`.
3. **isError**: `boolean`
    - `true` when `status` is `error`.

### **States Derived from `fetchStatus`** {#fetchstatus-的衍生狀態}

1. **isFetching**: `boolean`
    - `true` while the query function is running.
2. **isPaused**: `boolean`
    - `true` when the query is paused.

### **States Derived from Both `status` and `fetchStatus`** {#status-與-fetchstatus-的共同衍生狀態}

1. **isLoading**: `boolean`
    - `true` during the initial load. Equivalent to `isFetching && isPending`.
2. **isLoadingError**: `boolean`
    - `true` if the query's initial request failed.
3. **isRefetching**: `boolean`
    - `true` while the query is refetching in the background. Equivalent to `isFetching && !isPending`.
4. **isRefetchError**: `boolean`
    - `true` if a refetch failed.

### **Other Return Values** {#其他回傳值}

1. **error**: `null | TError`
    - The error object from a failed query. Defaults to `null`.
2. **errorUpdatedAt**: `number`
    - The timestamp of the most recent error.
3. **failureCount**: `number`
    - The number of query failures. Resets to `0` after a successful request.
4. **failureReason**: `null | TError`
    - The specific reason the query failed.
5. **refetch**: `(options?: { throwOnError?: boolean, cancelRefetch?: boolean }) => Promise<UseQueryResult>`
    - A function that manually triggers a refetch and returns a Promise.


<br/>


## **Reference** {#reference}

- [**@TanStack Query v5 - useQuery**](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

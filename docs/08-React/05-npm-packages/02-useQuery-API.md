---
title: TanStack Query V5 - useQuery API 解析
sidebar_label: "TanStack Query - useQuery API"
description: 這篇筆記詳細說明 TanStack Query 中最常用的 useQuery 這個 hook 的 API 配置與回傳值，幫助開發者在實際專案中高效使用 useQuery。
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

>  **前情提要:**  
[**TanStack Query**](https://tanstack.com/query/latest)(前身為 **React Query**) 是我過去一年內最喜歡的 React 生態系工具之一。其中 [**useQuery**](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery) 則是我使用最多的 hooks。我最喜愛 useQuery 的地方在於它幾乎涵蓋了所有常見的異步請求工作流程。在大多數應用場景中，使用一個 useQuery 就可以解決過去需要大量手動處理的異步邏輯。然而，它的功能和配置選項繁多，這點也讓我有時感到困擾，總是容易忘記如何正確使用 useQuery @@  
因此決定用這篇筆記一次摸熟 useQuery 所有配置選項、回傳值的定義與用法，希望可以減少日後閱讀文件時重新理解的時間。


**useQuery** 接受兩個參數：一個是配置物件，另一個則是可選的 **queryClient**。

```tsx
const {
  data,
  error,
  isLoading,
  refetch,
  ...otherQueryInfo
} = useQuery(options, queryClient);
```

## **基本用法**

以下範例假設元件上層已用 `QueryClientProvider` 提供 `QueryClient`。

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


## **Options 配置物件**

### **基本配置**

1. **queryKey**: `readonly unknown[]` (必填)
    - 查詢在快取中的唯一鍵。鍵變更時會切換至對應的查詢，是否發出請求取決於快取是否過時及查詢是否啟用。
    - **範例**: `['user', 1]`
2. **queryFn**: `(context: QueryFunctionContext) => Promise<TQueryFnData>` （未配置預設查詢函式時必填）
    - 負責取得資料的函式。成功時需傳回資料，不能傳回 `undefined`。失敗時應拋出錯誤或傳回 rejected Promise。
    - **範例**: `async () => { const response = await axios.get('/api/user'); return response.data; }`

### **執行條件與狀態控制**

1. **enabled**: `boolean | (query: Query) => boolean` (選填，預設值: `true`)
    - 控制查詢是否應自動執行，適用於依賴其他資料的查詢。
2. **retry**: `boolean | number | (failureCount: number, error: TError) => boolean` (選填，用戶端預設 `3`，伺服器端預設 `0`)
    - 查詢失敗後應重試的次數，或自訂的重試邏輯。
3. **retryOnMount**: `boolean` (選填，預設值: `true`)
    - 當元件重新掛載時，是否重新查詢（在存在錯誤的情況下）。
4. **retryDelay**: `number | (retryAttempt: number, error: TError) => number` (選填)
    - 設定重試之間的延遲時間，支援如指數型回退等策略。
5. **refetchOnMount**: `boolean | "always" | ((query: Query) => boolean | "always")` (選填，預設值: `true`)
    - 控制元件掛載時是否重新查詢。`true` 會在資料過時時重新查詢。
6. **refetchOnWindowFocus**: `boolean | "always" | ((query: Query) => boolean | "always")` (選填，預設值: `true`)
    - 控制視窗重新獲得焦點時是否重新查詢。`true` 會在資料過時時重新查詢。
7. **refetchOnReconnect**: `boolean | "always" | ((query: Query) => boolean | "always")` (選填，預設值: `true`)
    - 控制網路重新連接時是否重新查詢。`true` 會在資料過時時重新查詢。

### **快取與資料處理**

1. **staleTime**: `number | (query: Query) => number` (選填，預設值: `0`)
    - 控制資料被認為 "過時" 前的時間（毫秒）。
2. **gcTime**: `number | Infinity` (選填，預設值: `5 * 60 * 1000` 或 `Infinity` 用於 SSR)
    - 設定未使用的快取資料應保留在記憶體中的時間。
3. **initialData**: `TQueryFnData | () => TQueryFnData | undefined` (選填)
    - 設定查詢的初始資料，如果設定了此值，資料會被視為 "過時"（除非另設 `staleTime`）。
4. **initialDataUpdatedAt**: `number | (() => number | undefined)` (選填)
    - 設定初始資料的更新時間戳。
5. **placeholderData**: `TQueryFnData | (previousValue: TQueryFnData | undefined, previousQuery: Query | undefined) => TQueryFnData | undefined` (選填)
    - 查詢還在 pending 時顯示的佔位資料，只影響目前這個 observer，不會寫入查詢快取。
6. **structuralSharing**: `boolean | (oldData: unknown | undefined, newData: unknown) => unknown` (選填，預設值: `true`)
    - 用於在舊資料和新資料之間進行結構共享，提升性能。
7. **select**: `(data: TQueryFnData) => TData` (選填)
    - 從查詢資料選出或轉換成這個元件需要的值，不會更改快取中的資料。

### **網路狀態與背景操作**

1. **networkMode**: `'online' | 'always' | 'offlineFirst'` (選填，預設值: `'online'`)
    - 控制查詢應如何在網路狀態變化時運行。
2. **refetchInterval**: `number | false | ((query: Query) => number | false | undefined)` (選填)
    - 設定自動重新查詢的間隔時間（毫秒），如果為 `false`，則停用自動重新查詢。
3. **refetchIntervalInBackground**: `boolean` (選填，預設值: `false`)
    - 控制當視窗/標籤頁在背景中時，是否繼續重新查詢。

### **錯誤處理與其他**

1. **throwOnError**: `undefined | boolean | (error: TError, query: Query) => boolean` (選填，預設值: `undefined`)
    - 設定查詢發生錯誤時是否拋出錯誤，或是將錯誤返回作為狀態處理。
2. **queryKeyHashFn**: `(queryKey: QueryKey) => string` (選填)
    - 自訂 `queryKey` 的雜湊函數。
3. **notifyOnChangeProps**: `string[] | "all" | (() => string[] | "all" | undefined)` (選填)
    - 控制在哪些屬性變更時元件會重新渲染。
4. **meta**: `Record<string, unknown>` (選填)
    - 儲存查詢的額外中繼資料，這些資料可以在查詢過程中被使用。
5. **queryClient**: `QueryClient` (選填)
    - 可作為 `useQuery` 的第二個參數傳入。省略時使用最近的 `QueryClientProvider` 提供的 client。


<br/>


## **回傳值**

### **資料類**

1. **data**: `TData | undefined`
    - 最近一次成功的資料，也可能是設定的初始資料或目前顯示的佔位資料。沒有資料時為 `undefined`。
2. **dataUpdatedAt**: `number`
    - 資料最近一次成功更新的時間戳。
3. **isStale**: `boolean`
    - 如果資料是過時的，則為 `true`。
4. **isPlaceholderData**: `boolean`
    - 如果當前顯示的是佔位資料，則為 `true`。

### **狀態類**

1. **status**: `'pending' | 'error' | 'success'`
    - 查詢的當前狀態：
        - `pending`: 尚無可用資料，也沒有要回報的錯誤。是否正在請求要看 `fetchStatus`。
        - `error`: 查詢失敗。
        - `success`: 查詢成功。
2. **fetchStatus**: `'fetching' | 'paused' | 'idle'`
    - 描述查詢的進行狀態：
        - `fetching`: 查詢正在執行中。
        - `paused`: 查詢暫停。
        - `idle`: 查詢處於空閒狀態。
3. **isFetched**: `boolean`
    - 查詢是否曾被取用過。
4. **isFetchedAfterMount**: `boolean`
    - 元件掛載後是否曾取用過查詢資料。

### **`status` 的衍生狀態**

1. **isPending**: `boolean`
    - 當 `status` 為 `pending` 時為 `true`。
2. **isSuccess**: `boolean`
    - 當 `status` 為 `success` 時為 `true`。
3. **isError**: `boolean`
    - 當 `status` 為 `error` 時為 `true`。

### **`fetchStatus` 的衍生狀態**

1. **isFetching**: `boolean`
    - 當查詢函數正在執行時為 `true`。
2. **isPaused**: `boolean`
    - 當查詢暫停時為 `true`。

### **`status` 與 `fetchStatus` 的共同衍生狀態**

1. **isLoading**: `boolean`
    - 當查詢首次載入時為 `true`，相當於 `isFetching && isPending`。
2. **isLoadingError**: `boolean`
    - 查詢初次請求失敗時為 `true`。
3. **isRefetching**: `boolean`
    - 當查詢在背景中重新載入時為 `true`，相當於 `isFetching && !isPending`。
4. **isRefetchError**: `boolean`
    - 查詢重新請求失敗時為 `true`。

### **其他回傳值**

1. **error**: `null | TError`
    - 查詢失敗時的錯誤物件，默認為 `null`。
2. **errorUpdatedAt**: `number`
    - 錯誤最近一次發生的時間戳。
3. **failureCount**: `number`
    - 查詢失敗的次數，成功後重設為 `0`。
4. **failureReason**: `null | TError`
    - 查詢失敗的具體原因。
5. **refetch**: `(options?: { throwOnError?: boolean, cancelRefetch?: boolean }) => Promise<UseQueryResult>`
    - 手動觸發重新查詢的函數，回傳一個 Promise。


<br/>


## **Reference**

- [**@TanStack Query v5 - useQuery**](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

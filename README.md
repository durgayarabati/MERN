# React Query Revision Examples

This repository contains small beginner-friendly React Query examples for future revision.

## Topics Covered

- useQuery
- queryKey
- queryFn
- useMutation
- mutate
- invalidateQueries
- Loading state
- Error state
- Success state

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Revision Notes

### useQuery

Used to get data from backend API.

```js
useQuery({
  queryKey: ["todos"],
  queryFn: getTodos,
});
```

### queryKey

Cache name for API data.

```js
queryKey: ["todos"]
```

### queryFn

Function that calls the API.

```js
queryFn: getTodos
```

### useMutation

Used to create, update, or delete backend data.

```js
useMutation({
  mutationFn: addTodo,
});
```

### mutate

Used to run the mutation function.

```js
mutation.mutate(data);
```

### invalidateQueries

Used to refresh cached data after create, update, or delete.

```js
queryClient.invalidateQueries({ queryKey: ["todos"] });
```

## Simple Flow

```txt
useQuery runs
queryFn calls API
queryKey stores data in cache
UI displays data
```

```txt
useMutation runs
backend data changes
invalidateQueries refreshes useQuery data
UI updates
```

## Author

Durga Prasad

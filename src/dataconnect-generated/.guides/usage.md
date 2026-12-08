# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateCategory, useUpsertCategory, useUpdateCategory, useDeleteCategory, useGetCategory, useListCategories, useCreateUser, useUpsertUser, useUpdateUser, useDeleteUser } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateCategory();

const { data, isPending, isSuccess, isError, error } = useUpsertCategory();

const { data, isPending, isSuccess, isError, error } = useUpdateCategory();

const { data, isPending, isSuccess, isError, error } = useDeleteCategory();

const { data, isPending, isSuccess, isError, error } = useGetCategory();

const { data, isPending, isSuccess, isError, error } = useListCategories();

const { data, isPending, isSuccess, isError, error } = useCreateUser();

const { data, isPending, isSuccess, isError, error } = useUpsertUser();

const { data, isPending, isSuccess, isError, error } = useUpdateUser();

const { data, isPending, isSuccess, isError, error } = useDeleteUser();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createCategory, upsertCategory, updateCategory, deleteCategory, getCategory, listCategories, createUser, upsertUser, updateUser, deleteUser } from '@dataconnect/generated';


// Operation CreateCategory: 
const { data } = await CreateCategory(dataConnect);

// Operation UpsertCategory: 
const { data } = await UpsertCategory(dataConnect);

// Operation UpdateCategory: 
const { data } = await UpdateCategory(dataConnect);

// Operation DeleteCategory: 
const { data } = await DeleteCategory(dataConnect);

// Operation GetCategory: 
const { data } = await GetCategory(dataConnect);

// Operation ListCategories: 
const { data } = await ListCategories(dataConnect);

// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpsertUser: 
const { data } = await UpsertUser(dataConnect);

// Operation UpdateUser: 
const { data } = await UpdateUser(dataConnect);

// Operation DeleteUser: 
const { data } = await DeleteUser(dataConnect);


```
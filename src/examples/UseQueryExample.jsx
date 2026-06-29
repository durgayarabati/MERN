import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/todosApi";

function UseQueryExample() {
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (isLoading) {
    return <p>Loading todos...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>useQuery Example</h2>

      {isFetching && <p>Refreshing...</p>}

      <ul>
        {data.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default UseQueryExample;

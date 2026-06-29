import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "../api/todosApi";

function UseMutationAddExample() {
  const queryClient = useQueryClient();

  const addTodoMutation = useMutation({
    mutationFn: addTodo,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleAddTodo = () => {
    addTodoMutation.mutate({
      title: "Learn React Query",
      completed: false,
      userId: 1,
    });
  };

  return (
    <div>
      <h2>useMutation Add Example</h2>

      <button onClick={handleAddTodo}>Add Todo</button>

      {addTodoMutation.isPending && <p>Adding todo...</p>}
      {addTodoMutation.isError && <p>Failed to add todo</p>}
      {addTodoMutation.isSuccess && <p>Todo added successfully</p>}
    </div>
  );
}

export default UseMutationAddExample;

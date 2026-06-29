import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo } from "../api/todosApi";

function UseMutationDeleteExample() {
  const queryClient = useQueryClient();

  const deleteTodoMutation = useMutation({
    mutationFn: deleteTodo,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleDeleteTodo = () => {
    deleteTodoMutation.mutate(1);
  };

  return (
    <div>
      <h2>useMutation Delete Example</h2>

      <button onClick={handleDeleteTodo}>Delete Todo ID 1</button>

      {deleteTodoMutation.isPending && <p>Deleting todo...</p>}
      {deleteTodoMutation.isError && <p>Failed to delete todo</p>}
      {deleteTodoMutation.isSuccess && <p>Todo deleted successfully</p>}
    </div>
  );
}

export default UseMutationDeleteExample;

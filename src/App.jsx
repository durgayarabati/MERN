import UseQueryExample from "./examples/UseQueryExample";
import UseMutationAddExample from "./examples/UseMutationAddExample";
import UseMutationDeleteExample from "./examples/UseMutationDeleteExample";

function App() {
  return (
    <main className="container">
      <h1>React Query Revision Examples</h1>
      <p className="subtitle">
        Small beginner-friendly examples for future revision.
      </p>

      <section className="card">
        <UseQueryExample />
      </section>

      <section className="card">
        <UseMutationAddExample />
      </section>

      <section className="card">
        <UseMutationDeleteExample />
      </section>
    </main>
  );
}

export default App;

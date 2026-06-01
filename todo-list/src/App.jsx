import { TodoProvider } from "./context/TodoContext";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { TodoFilters } from "./components/TodoFilters";

// Componente raiz que envolve a aplicação com o Provider
function App() {
  return (
    <TodoProvider>
      <div className="todo-app">
        <h1>Tarefas para Fazer (To-do List)</h1>
        <TodoForm />
        <TodoFilters />
        <TodoList />
      </div>
    </TodoProvider>
  )
}

export default App
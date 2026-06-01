import { useMemo } from "react";
import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

// Lista de tarefas filtrada conforme o filtro selecionado
export function TodoList() {
    const { todos, filter } = useTodo()

    // Recalcula a lista somente quando todos ou filter mudam
    const filteredTodos = useMemo(() => {
        if(filter === 'pending') return todos.filter(todo => !todo.completed)
        if(filter === 'completed') return todos.filter(todo => todo.completed)
        return todos
    }, [todos, filter])

    // Se não houver tarefas, exibe mensagem
    if(filteredTodos.length === 0) return <p>Nenhuma tarefa encontrada.</p>

    // Renderiza a lista de tarefas
    return (
        <ul>
            {filteredTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    )
}
// import do react
import { useState, useContext, createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// criando o contexto
const TodoContext = createContext();

// provider do contexto
export function TodoProvider({ children }) {
    // Estado global das tarefas e do filtro ativo
    const [todos, setTodos] = useLocalStorage('todos', []);
    const [filter, setFilter] = useState('all') 

    // Adiciona uma nova tarefa
    function addTodo(text) {
        setTodos(prev => [...prev, { id: Date.now(), text, completed: false}])
    }

    // Alterna entre concluída ou pendente
    function toggleTodo(id) {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
        )
    }

    // Remove uma tarefa
    function removeTodo(id) {
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    // Disponibiliza o estado e as funções em toda a aplicação
    return (
        <TodoContext.Provider value={{todos, filter, setFilter, addTodo, toggleTodo, removeTodo}}>
            {children}
        </TodoContext.Provider>
    )
}
// hook para consumir o contexto
export function useTodo() {
    return useContext(TodoContext)
}
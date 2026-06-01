import { memo } from 'react'
import { useTodo } from '../context/TodoContext'

// React.memo evita re-renderização quando as props não mudam
const TodoItem = memo(function TodoItem({ todo }) {
    const { toggleTodo, removeTodo } = useTodo()

    // Renderiza o item com o checkbox, texto e botão de remoção
    return (
        <li>
            <input type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)} 
            />
            <span className={todo.completed ? 'completed' : ''}>
                {todo.text}
            </span>
            <button onClick={() => removeTodo(todo.id)}>Remover</button>
        </li>
    )
})

// Exporta o componente
export default TodoItem
import { useTodo } from '../context/TodoContext'
import { useTodoInput } from '../hooks/useTodoInput'

// Formulário para adicionar uma nova tarefa
export function TodoForm() {
    const { addTodo } = useTodo()
    const { input, handleChange, reset } = useTodoInput()

    // Gera o evento de submit do form
    function handleSubmit(e) {
        e.preventDefault()
        if (!input.trim()) return
        addTodo(input.trim())
        reset()
    }

    // renderiza o formulário
    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Adicione uma nova tarefa..."
                value={input}
                onChange={handleChange}
            />
            <button type="submit">Adicionar</button>
        </form>
    )
}
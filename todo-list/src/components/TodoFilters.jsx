import { useTodo } from '../context/TodoContext'

const FILTERS = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'completed', label: 'Concluídas' },
]

// Botões de filtro para exibir todas, pendentes ou concluídas
export function TodoFilters() {
    const { filter, setFilter } = useTodo()

    // Renderiza os botões somente quando o filtro é alterado
    return (
        <div className='filters'>
            {FILTERS.map(f => (
                <button key={f.value}
                onClick={() => setFilter(f.value)}
                className={filter === f.value ? 'active' : ''}
                >
                    {f.label}
                </button>
            ))}
        </div>
    )
}

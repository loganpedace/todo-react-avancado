import { useState } from "react";

// Hook customizado para controle do input de uma nova tarefa
export function useTodoInput() {
    const [input, setInput] = useState('')

    // Atualiza o valor do input
    function handleChange(e) {
        setInput(e.target.value)
    }

    // Limpa o input após submissão
    function reset() {
        setInput('')
    }

    // Retorna o valor do input, a função de atualização e a função de limpeza
    return { input, handleChange, reset };
}

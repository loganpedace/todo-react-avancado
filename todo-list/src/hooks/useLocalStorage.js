import { useState, useEffect } from "react";

// custom hook para manipular o local storage
export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        const stored = localStorage.getItem(key)
        return stored ? JSON.parse(stored) : initialValue
    })

    // salva no local storage sempre que o value mudar
    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value))
    }, [key, value])

    // retorna o valor e a função para atualiza-lo
    return [value, setValue]
}
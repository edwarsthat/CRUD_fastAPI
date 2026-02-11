const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

interface RequestOptions {
    method?: string
    body?: unknown
    headers?: Record<string, string>
}

export const api = async <T>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
    const { method = 'GET', body, headers = {} } = options

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({}))
        throw new Error(error.detail || 'Error en la petición')
    }

    return response.json()
}

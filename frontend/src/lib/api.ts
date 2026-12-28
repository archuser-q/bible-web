const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export async function apiGet<T>(path: string): Promise<T> {
  const url = `${API_BASE_URL}${path}`
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`API ${response.status}: ${url}`)
  }

  const data: T = await response.json()
  return data
}
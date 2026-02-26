type FetchOptions = RequestInit & {
  headers?: Record<string, string>;
};

export const apiFetch = async (
  endpoint: string,
  options: FetchOptions = {}
) => {
  const url = `${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.statusText}`);
  }

  if (response.status === 204) return undefined;

  return response.json();
};

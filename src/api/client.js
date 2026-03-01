const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '';

const buildUrl = (path) => {
  if (!path.startsWith('/')) {
    return `${API_BASE_URL}/${path}`;
  }
  return `${API_BASE_URL}${path}`;
};

export const apiRequest = async (path, options = {}) => {
  const response = await fetch(buildUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    let message = 'Request failed';
    if (isJson && payload?.message) {
      message = payload.message;
    } else if (typeof payload === 'string' && payload.trim()) {
      message = payload;
    }
    throw new Error(message);
  }

  return payload;
};

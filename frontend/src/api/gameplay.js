const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/gameplay`;

const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const getAvailableProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products`, {
    headers: getAuthHeaders()
  });
  return response.json();
};

export const registerForProduct = async (productId) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ productId })
  });
  return response.json();
};

export const getPlayerRegistrations = async () => {
  const response = await fetch(`${API_BASE_URL}/registrations`, {
    headers: getAuthHeaders()
  });
  return response.json();
};

export const startGameSession = async (productId) => {
  const response = await fetch(`${API_BASE_URL}/start`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ productId })
  });
  return response.json();
};

export const endGameSession = async (sessionId, score) => {
  const response = await fetch(`${API_BASE_URL}/end`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ sessionId, score })
  });
  return response.json();
};
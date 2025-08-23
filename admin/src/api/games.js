const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/games`;

const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const createGame = async (gameData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(gameData)
  });
  return response.json();
};

export const getGames = async () => {
  const response = await fetch(API_BASE_URL, {
    headers: getAuthHeaders()
  });
  return response.json();
};

export const getGameById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    headers: getAuthHeaders()
  });
  return response.json();
};
const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/upload`;

const getAuthHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await fetch(`${API_BASE_URL}/image`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: formData
  });
  
  return response.json();
};
const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/products`;

const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const createProduct = async (productData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(productData)
  });
  return response.json();
};

export const getProducts = async () => {
  const response = await fetch(API_BASE_URL, {
    headers: getAuthHeaders()
  });
  return response.json();
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    headers: getAuthHeaders()
  });
  return response.json();
};
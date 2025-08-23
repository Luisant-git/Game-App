const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/dashboard`;

const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const getAdminDashboard = async () => {
  const response = await fetch(`${API_BASE_URL}/admin`, {
    headers: getAuthHeaders()
  });
  return response.json();
};
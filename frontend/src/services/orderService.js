import api from './api';

export const placeOrder = async (carIds) => {
  const response = await api.post('/orders', { carIds });
  return response.data.data;
};

export const getUserOrders = async () => {
  const response = await api.get('/orders');
  return response.data.data;
};

export const getAllOrders = async () => {
  const response = await api.get('/orders/all');
  return response.data.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(`/orders/${orderId}/status?status=${status}`);
  return response.data.data;
};

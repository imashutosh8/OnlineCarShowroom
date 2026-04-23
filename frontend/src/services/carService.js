import api from './api';

export const uploadCarImage = async (carId, file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post(`/cars/${carId}/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data.data;
};

export const getAllCars = async (params) => {
  const response = await api.get('/cars', { params });
  return response.data.data;
};

export const getCarById = async (id) => {
  const response = await api.get(`/cars/${id}`);
  return response.data.data;
};

export const createCar = async (carData) => {
  const response = await api.post('/cars', carData);
  return response.data.data;
};

export const updateCar = async (id, carData) => {
  const response = await api.put(`/cars/${id}`, carData);
  return response.data.data;
};

export const deleteCar = async (id) => {
  const response = await api.delete(`/cars/${id}`);
  return response.data.data;
};

export const getAdminStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data.data;
};

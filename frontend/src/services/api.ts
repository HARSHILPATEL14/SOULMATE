import { Product } from '@/data/products';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await api.get('/products');
  return data;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const loginUser = async (credentials: any) => {
  const { data } = await api.post('/users/login', credentials);
  return data;
};

export const registerUser = async (userInfo: any) => {
  const { data } = await api.post('/users', userInfo);
  return data;
};

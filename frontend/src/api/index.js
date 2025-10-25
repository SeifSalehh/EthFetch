
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001' }); 


export const fetchTransactions = async () => {
  const response = await API.get('/transactions'); 
  return response.data;
};

export const fetchTransactionById = async (id) => {
  const response = await API.get(`/transactions/${id}`);
  return response.data;
};

import axios from 'axios';

// URL del backend - por defecto usa el puerto 3001
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const articlesService = {
  // Obtener todos los artículos con paginación
  getAllArticles: async (page = 1, limit = 100) => {
    try {
      const response = await api.get('/articles', {
        params: { page, limit }
      });
      // El backend retorna { success: true, data: [...], pagination: {...} }
      if (response.data.success && response.data.data) {
        return {
          articles: response.data.data,
          pagination: response.data.pagination
        };
      }
      // Si no viene en ese formato, retornamos directamente (compatibilidad)
      return {
        articles: response.data.data || response.data,
        pagination: null
      };
    } catch (error) {
      console.error('Error al obtener artículos:', error);
      throw error;
    }
  },

  // Eliminar un artículo
  deleteArticle: async (id) => {
    try {
      const response = await api.delete(`/articles/${id}`);
      // El backend retorna { success: true, message: '...', data: {...} }
      return response.data;
    } catch (error) {
      console.error('Error al eliminar artículo:', error);
      throw error;
    }
  },
};

export default api;


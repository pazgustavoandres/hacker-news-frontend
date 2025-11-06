import React, { useState, useEffect } from 'react';
import moment from 'moment';
import 'moment/locale/es'; // Configurar moment en español
import { articlesService } from '../services/api';
import './ArticlesTable.css';

// Configurar moment en español
moment.locale('es');

const ArticlesTable = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Función para formatear la fecha usando moment.js
  const formatDate = (dateString) => {
    if (!dateString) return 'Fecha no disponible';
    
    try {
      const date = moment(dateString);
      if (!date.isValid()) {
        return 'Fecha inválida';
      }
      // Formato: "15 de enero de 2024, 10:30"
      return date.format('D [de] MMMM [de] YYYY, HH:mm');
    } catch (error) {
      return 'Fecha inválida';
    }
  };

  // Cargar artículos desde el backend
  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      // Obtener artículos con un límite alto para mostrar todos
      const result = await articlesService.getAllArticles(1, 1000);
      
      // El servicio ahora retorna { articles: [...], pagination: {...} }
      const articlesData = result.articles || result;
      
      // Ordenar por fecha descendente (más recientes primero)
      const sortedArticles = articlesData.sort((a, b) => {
        const dateA = new Date(a.created_at || a.saved_at || a.createdAt);
        const dateB = new Date(b.created_at || b.saved_at || b.createdAt);
        return dateB - dateA;
      });
      
      setArticles(sortedArticles);
    } catch (err) {
      setError('Error al cargar los artículos. Por favor, verifica que el backend esté ejecutándose en http://localhost:3001');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Eliminar artículo
  const handleDelete = async (id) => {
    try {
      await articlesService.deleteArticle(id);
      // Eliminar inmediatamente del estado local
      setArticles(prevArticles => prevArticles.filter(article => article.id !== id));
    } catch (err) {
      setError('Error al eliminar el artículo. Por favor, intenta nuevamente.');
      console.error(err);
    }
  };

  // Cargar artículos al montar el componente
  useEffect(() => {
    fetchArticles();
    
    // Opcional: Recargar cada cierto tiempo (por ejemplo, cada 5 minutos)
    const interval = setInterval(fetchArticles, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <p>Cargando artículos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchArticles} className="retry-button">
          Reintentar
        </button>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-container">
        <p>No hay artículos disponibles.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="articles-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Fecha</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id}>
              <td className="title-cell">
                {article.url || article.story_url ? (
                  <a 
                    href={article.url || article.story_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="article-link"
                  >
                    {article.title || article.story_title || 'Sin título'}
                  </a>
                ) : (
                  <span>{article.title || article.story_title || 'Sin título'}</span>
                )}
              </td>
              <td className="author-cell">
                {article.author || 'Autor desconocido'}
              </td>
              <td className="date-cell">
                {formatDate(article.created_at || article.saved_at || article.createdAt)}
              </td>
              <td className="action-cell">
                <button
                  onClick={() => handleDelete(article.id)}
                  className="delete-button"
                  aria-label="Eliminar artículo"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ArticlesTable;


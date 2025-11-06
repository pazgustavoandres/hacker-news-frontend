# Frontend - Hacker News Articles

Aplicación web en React para mostrar artículos de Hacker News relacionados con Node.js, obtenidos desde una API REST.

## Características

- ✅ Tabla de datos con artículos ordenados por fecha descendente
- ✅ Muestra Título, Autor, Fecha formateada y acción para eliminar
- ✅ Eliminación inmediata de publicaciones (no vuelven a aparecer)
- ✅ Diseño responsive y moderno
- ✅ Manejo de estados de carga y errores

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn
- Backend ejecutándose (ver repositorio del backend para instrucciones)

## Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd front
```

2. Instala las dependencias:
```bash
npm install
```

## Configuración

1. Copia el archivo de ejemplo de variables de entorno:
```bash
cp .env.example .env
```

2. Edita el archivo `.env` y configura la URL de tu backend:
```env
REACT_APP_API_URL=http://localhost:3001/api
```

**Nota:** El backend por defecto corre en el puerto 3001. Si tu backend corre en otro puerto o dominio, actualiza esta variable según corresponda.

## Ejecución

Para ejecutar la aplicación en modo desarrollo:

```bash
npm start
```

La aplicación se abrirá automáticamente en [http://localhost:3000](http://localhost:3000)

## Estructura del Proyecto

```
front/
├── public/
│   └── index.html          # HTML principal
├── src/
│   ├── components/
│   │   ├── ArticlesTable.js    # Componente principal de la tabla
│   │   └── ArticlesTable.css   # Estilos de la tabla
│   ├── services/
│   │   └── api.js              # Servicio para comunicarse con el backend
│   ├── App.js                  # Componente principal
│   ├── App.css                 # Estilos del componente App
│   ├── index.js                # Punto de entrada
│   └── index.css               # Estilos globales
├── .env.example                # Ejemplo de variables de entorno
├── .gitignore
├── package.json
└── README.md
```

## API del Backend

La aplicación espera que el backend exponga los siguientes endpoints:

- `GET /api/articles` - Obtener todos los artículos
- `DELETE /api/articles/:id` - Eliminar un artículo por ID

### Formato esperado de los artículos:

```json
{
  "id": "número o string",
  "title": "Título del artículo",
  "author": "Nombre del autor",
  "created_at": "Fecha en formato ISO o válido para Date"
}
```

## Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm eject` - Expone la configuración de Create React App (irreversible)

## Build para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Esto creará una carpeta `build` con los archivos optimizados listos para desplegar.

## Notas

- La aplicación recarga automáticamente los artículos cada 5 minutos
- Las eliminaciones se reflejan inmediatamente en la interfaz
- El ordenamiento por fecha descendente se aplica automáticamente
- Las fechas se muestran en formato español (día, mes, año, hora)

## Solución de Problemas

### Error: "Error al cargar los artículos"

- Verifica que el backend esté ejecutándose
- Confirma que la URL en `.env` sea correcta
- Revisa la consola del navegador para más detalles

### Los artículos no se muestran

- Verifica que el backend esté retornando datos en el formato esperado
- Confirma que no haya errores de CORS en la consola del navegador

## Tecnologías Utilizadas

- React 18.2.0
- Axios para peticiones HTTP
- Moment.js para formateo de fechas
- CSS3 para estilos


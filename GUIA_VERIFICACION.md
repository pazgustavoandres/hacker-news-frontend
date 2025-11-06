# Guía de Verificación y Entrega

## ✅ Checklist de Verificación

### 1. Verificar que el Backend esté funcionando
- [ ] Backend ejecutándose en el puerto 3001
- [ ] Base de datos PostgreSQL configurada y conectada
- [ ] La tarea programada está obteniendo artículos de Hacker News
- [ ] Probar endpoint: `curl http://localhost:3001/api/articles` o abrir en navegador

### 2. Verificar que el Frontend esté funcionando
- [ ] Dependencias instaladas (`npm install`)
- [ ] Frontend se ejecuta sin errores (`npm start`)
- [ ] Aplicación se abre en http://localhost:3000
- [ ] Se muestran los artículos en la tabla
- [ ] Los artículos están ordenados por fecha descendente
- [ ] Se puede eliminar un artículo y desaparece inmediatamente

### 3. Verificar Funcionalidades
- [ ] Tabla muestra: Título, Autor, Fecha formateada, Botón Eliminar
- [ ] Los títulos son clicables (si tienen URL)
- [ ] Las fechas se muestran en formato español
- [ ] Al eliminar, el artículo desaparece de la tabla
- [ ] Los artículos eliminados no vuelven a aparecer

## 🧪 Pasos para Probar Todo

### Paso 1: Iniciar el Backend
```bash
cd /home/pazgustavoandres/back
npm start
```

**Deberías ver:**
```
🚀 Servidor corriendo en http://localhost:3001
📊 Endpoints disponibles:
   - GET http://localhost:3001/api/articles
   - GET http://localhost:3001/api/articles/:id
   - DELETE http://localhost:3001/api/articles/:id
```

### Paso 2: Iniciar el Frontend (en otra terminal)
```bash
cd /home/pazgustavoandres/front
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
npm start
```

**Deberías ver:**
- El navegador se abre automáticamente en http://localhost:3000
- Aparece una tabla con los artículos
- O un mensaje de "Cargando artículos..."

### Paso 3: Probar Funcionalidades

1. **Verificar que se muestran artículos:**
   - Deberías ver una tabla con columnas: Título, Autor, Fecha, Acción
   - Los artículos deben estar ordenados (más recientes primero)

2. **Probar eliminación:**
   - Click en el botón "Eliminar" de cualquier artículo
   - El artículo debe desaparecer inmediatamente de la tabla
   - No debe volver a aparecer aunque recargues la página

3. **Verificar formato de fecha:**
   - Las fechas deben mostrarse en español (ejemplo: "15 de enero de 2024, 10:30")

## 📦 Preparación para Entrega

### 1. Verificar que el README.md esté completo
- [ ] Instrucciones de instalación
- [ ] Instrucciones de ejecución
- [ ] Información sobre la configuración
- [ ] Solución de problemas

### 2. Verificar estructura de archivos
```
front/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ArticlesTable.js
│   │   └── ArticlesTable.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
└── README.md
```

### 3. Crear repositorio Git (si aún no lo has hecho)

```bash
cd /home/pazgustavoandres/front
git init
git add .
git commit -m "Frontend completo - Hacker News Articles"
```

### 4. Subir a GitHub/GitLab

```bash
# Crear repositorio en GitHub primero, luego:
git remote add origin <URL_DEL_REPOSITORIO>
git branch -M main
git push -u origin main
```

## 🔍 Verificación Final

### Comandos de verificación rápida:

1. **Verificar que el backend responde:**
```bash
curl http://localhost:3001/api/articles
```

2. **Verificar estructura del proyecto:**
```bash
cd /home/pazgustavoandres/front
ls -la
```

3. **Verificar que no hay errores de sintaxis:**
```bash
npm run build
```

## 📝 Notas para la Entrega

- ✅ El frontend está configurado para conectarse al backend en `http://localhost:3001/api`
- ✅ Todas las funcionalidades requeridas están implementadas
- ✅ El código está listo para producción
- ✅ El README.md tiene todas las instrucciones necesarias

## 🚨 Problemas Comunes

### El frontend no muestra artículos
- Verifica que el backend esté corriendo
- Abre la consola del navegador (F12) y revisa errores
- Verifica que la URL del backend sea correcta

### Error de CORS
- El backend debe tener CORS habilitado (ya está configurado)
- Verifica que el backend esté ejecutándose

### Los artículos no se eliminan
- Verifica que el backend esté respondiendo
- Revisa la consola del navegador para errores
- Verifica que el ID del artículo sea correcto


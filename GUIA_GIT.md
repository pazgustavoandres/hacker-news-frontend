# Guía Paso a Paso: Subir a GitHub

Esta guía te ayudará a subir tu código a GitHub paso a paso.

## 📋 Requisitos Previos

1. Tener una cuenta en GitHub (si no tienes, créala en https://github.com)
2. Tener Git instalado (ya lo tienes en WSL)

## 🚀 PASO 1: Preparar el Frontend

### 1.1. Inicializar Git en el Frontend

```bash
cd /home/pazgustavoandres/front
git init
```

### 1.2. Crear archivo .gitignore (si no existe)

Verifica que el archivo `.gitignore` tenga al menos esto:
```
node_modules/
build/
.env
.env.local
.DS_Store
```

### 1.3. Agregar todos los archivos

```bash
git add .
```

### 1.4. Hacer el primer commit

```bash
git commit -m "Frontend completo - Hacker News Articles con React"
```

## 🚀 PASO 2: Crear Repositorio en GitHub para Frontend

### 2.1. Ir a GitHub
1. Abre tu navegador y ve a: https://github.com
2. Inicia sesión en tu cuenta

### 2.2. Crear nuevo repositorio
1. Click en el botón **"+"** (arriba a la derecha)
2. Selecciona **"New repository"**
3. Completa el formulario:
   - **Repository name**: `hacker-news-frontend` (o el nombre que prefieras)
   - **Description**: "Frontend React para mostrar artículos de Hacker News"
   - **Visibility**: Selecciona **Public** ✅
   - **NO marques** "Initialize this repository with a README" (ya tienes uno)
   - **NO marques** "Add .gitignore" (ya tienes uno)
   - **NO marques** "Choose a license"
4. Click en **"Create repository"**

### 2.3. Copiar la URL del repositorio
GitHub te mostrará una página con instrucciones. **Copia la URL** que aparece (algo como: `https://github.com/TU_USUARIO/hacker-news-frontend.git`)

## 🚀 PASO 3: Conectar y Subir el Frontend

### 3.1. Agregar el repositorio remoto

```bash
cd /home/pazgustavoandres/front
git remote add origin https://github.com/TU_USUARIO/hacker-news-frontend.git
```

**⚠️ IMPORTANTE:** Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub

### 3.2. Renombrar la rama a main

```bash
git branch -M main
```

### 3.3. Subir el código

```bash
git push -u origin main
```

**⚠️ IMPORTANTE:** Si te pide usuario y contraseña:
- **Usuario**: Tu nombre de usuario de GitHub
- **Contraseña**: Necesitarás crear un **Personal Access Token** (ver instrucciones abajo)

## 🔐 Si te pide autenticación (Usuario y Contraseña)

Si Git te pide autenticación, necesitas crear un Personal Access Token:

### Opción A: Personal Access Token (Recomendado)

1. Ve a: https://github.com/settings/tokens
2. Click en **"Generate new token"** → **"Generate new token (classic)"**
3. Completa:
   - **Note**: "Frontend y Backend"
   - **Expiration**: Elige una fecha (ej: 90 días)
   - **Scopes**: Marca **"repo"** (esto da acceso completo a repositorios)
4. Click en **"Generate token"**
5. **COPIA EL TOKEN** (solo se muestra una vez)
6. Cuando Git te pida contraseña, **pega el token** (no tu contraseña de GitHub)

### Opción B: GitHub CLI (Alternativa)

```bash
# Instalar GitHub CLI
sudo apt install gh

# Autenticar
gh auth login
```

## 🚀 PASO 4: Preparar el Backend

### 4.1. Inicializar Git en el Backend

```bash
cd /home/pazgustavoandres/back
git init
```

### 4.2. Verificar .gitignore
Asegúrate de que el `.gitignore` incluya:
```
node_modules/
.env
.env.local
.DS_Store
*.log
```

### 4.3. Agregar todos los archivos

```bash
git add .
```

### 4.4. Hacer el primer commit

```bash
git commit -m "Backend completo - API REST para Hacker News Articles"
```

## 🚀 PASO 5: Crear Repositorio en GitHub para Backend

### 5.1. Crear nuevo repositorio
1. Ve a GitHub y crea un **nuevo repositorio**
2. **Repository name**: `hacker-news-backend` (o el nombre que prefieras)
3. **Description**: "Backend API REST para Hacker News Articles con Node.js"
4. **Visibility**: **Public** ✅
5. Click en **"Create repository"**
6. **Copia la URL** del repositorio

## 🚀 PASO 6: Subir el Backend

### 6.1. Conectar el repositorio

```bash
cd /home/pazgustavoandres/back
git remote add origin https://github.com/TU_USUARIO/hacker-news-backend.git
```

**⚠️ IMPORTANTE:** Reemplaza `TU_USUARIO` con tu nombre de usuario

### 6.2. Subir el código

```bash
git branch -M main
git push -u origin main
```

## ✅ PASO 7: Verificar que Todo Esté Subido

1. Ve a tu perfil de GitHub: `https://github.com/TU_USUARIO`
2. Deberías ver dos repositorios:
   - `hacker-news-frontend`
   - `hacker-news-backend`
3. Abre cada uno y verifica que todos los archivos estén ahí

## 📧 PASO 8: Enviar Email de Notificación

Crea un email con la siguiente información:

**Asunto:** Proyecto Hacker News - Repositorios Listos

**Cuerpo del email:**
```
Hola,

He completado el proyecto de Hacker News Articles. Los repositorios están disponibles en:

Frontend: https://github.com/TU_USUARIO/hacker-news-frontend
Backend: https://github.com/TU_USUARIO/hacker-news-backend

Ambos repositorios incluyen:
- Código completo y funcional
- README.md con instrucciones de instalación y ejecución
- Estructura de proyecto organizada

Saludos,
[Tu nombre]
```

**Enviar a:** (el correo que te dieron)

## 🔍 Checklist Final

Antes de enviar el email, verifica:

- [ ] Frontend subido a GitHub
- [ ] Backend subido a GitHub
- [ ] Ambos repositorios son públicos
- [ ] README.md está en ambos repositorios
- [ ] Los archivos .gitignore están configurados
- [ ] No hay archivos sensibles (.env) en los repositorios
- [ ] El código se puede clonar y ejecutar

## 🆘 Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/hacker-news-frontend.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Ver repositorios remotos
```bash
git remote -v
```

### Cambiar URL del repositorio remoto
```bash
git remote set-url origin https://github.com/TU_USUARIO/nuevo-nombre.git
```

## 📝 Notas Importantes

- ✅ Los repositorios deben ser **PÚBLICOS**
- ✅ No subas archivos `.env` (deben estar en .gitignore)
- ✅ No subas `node_modules` (deben estar en .gitignore)
- ✅ Asegúrate de que los README.md sean claros y completos


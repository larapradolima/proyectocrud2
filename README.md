API REST - Psicopedagogía

API para gestión de libros psicopedagógicos con autenticación JWT.

# Tecnologías
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv
- CORS

# Estructura de la DB

# Categorías
```json
{
  "nombre": "String (requerido)",
  "descripcion": "String (requerido)"
}
```

# Productos (Libros)
```json
{
  "titulo": "String (requerido)",
  "descripcion": "String (requerido)",
  "precio": "Number (requerido)",
  "stock": "Number (requerido)",
  "categoria": "ObjectId → Category (requerido)"
}
```

### Usuarios
```json
{
  "nombre": "String (requerido)",
  "apellido": "String (requerido)",
  "email": "String (requerido, único)",
  "password": "String (requerido, hasheado con bcrypt)"
}
```

## ⚙️ Instalación y ejecución

```bash
# Clonar repositorio
git clone https://github.com/tuusuario/proyectocrud2.git

# Instalar dependencias
npm install

# Crear archivo .env con tus credenciales
cp .env.example .env

# Correr el servidor
node app.js
```

##  Endpoints

### Categorías `/categories`
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /categories | Obtener todas |
| GET | /categories/:id | Obtener una |
| POST | /categories | Crear |
| PUT | /categories/:id | Actualizar |
| DELETE | /categories/:id | Eliminar |

### Productos `/products`
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /products | Obtener todos |
| GET | /products/:id | Obtener uno |
| POST | /products | Crear |
| PUT | /products/:id | Actualizar |
| DELETE | /products/:id | Eliminar |

### Usuarios `/users`
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /users | Obtener todos |
| GET | /users/:id | Obtener uno |
| POST | /users | Crear |
| POST | /users/login | Login → devuelve token |
| PUT | /users/:id | Actualizar  |
| DELETE | /users/:id | Eliminar  |

🔒 = requiere token en header `authorization`

## 📨 Ejemplos de datos Mock

### Crear categoría
```json
{
  "nombre": "Niños",
  "descripcion": "Libros para trabajo con niños"
}
```

### Crear producto
```json
{
  "titulo": "El cerebro del niño",
  "descripcion": "Guía práctica sobre desarrollo cognitivo",
  "precio": 2500,
  "stock": 10,
  "categoria": "ID DE CATEGORIA"
}
```

### Crear usuario
```json
{
  "nombre": "Fati",
  "email": "fati@psico.com",
  "password": "123456"
}
```

### Login
```json
{
  "email": "fati@psico.com",
  "password": "123456"
}
```
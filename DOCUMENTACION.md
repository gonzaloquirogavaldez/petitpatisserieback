# Documentación Técnica del Proyecto PETITPATISSERIE

Este documento sirve como guía completa para que cualquier programador pueda entender, modificar y continuar con el desarrollo del proyecto.

---

## 1. Información General del Proyecto

### 1.1 Descripción

**Petit Patisserie** es una aplicación web de comercio electrónico (e-commerce) para una pastelería. Permite:

- Ver productos (tortas, pasteles, productos promocionales)
- Carrito de compras
- Sistema de reservas/reservaciones
- Pago con MercadoPago
- Panel de administración para gestionar productos, categorías y tipos

### 1.2 Stack Tecnológico

| Capa | Tecnología | Versión |
|------|------------|---------|
| Frontend | Angular | 12.2.0 |
| Backend | Node.js + Express | 18.2 |
| Base de Datos | MongoDB (Mongoose) | 7.6.3 |
| Autenticación | JWT (jsonwebtoken) | 9.0.2 |
| Imágenes | Multer (almacenamiento local) | 1.4.5 |
| Pagos | MercadoPago SDK | 1.5.16 |
| Emails | Nodemailer | 6.9.7 |
| UI | Angular Material | 12.2.13 |

### 1.3 Puertos de Servicio

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| Frontend (Angular) | 4200 | Aplicación web SPA |
| Backend (Node.js) | 4000 | API REST |
| MongoDB | 27017 | Base de datos |

---

## 2. Arquitectura del Sistema

### 2.1 Diagrama de Arquitectura General

```mermaid
graph TB
    subgraph Cliente
        A[Angular SPA<br/>Puerto 4200]
    end
    
    subgraph Servidor
        B[Node.js/Express<br/>Puerto 4000]
        C[MongoDB<br/>Puerto 27017]
    end
    
    subgraph Externos
        D[MercadoPago<br/>API Pagos]
        E[Gmail SMTP<br/>Emails]
    end
    
    A -->|HTTP/HTTPS| B
    B -->|Mongoose| C
    B -->|REST API| D
    B -->|SMTP| E
    
    style A fill:#dd0031,color:#fff
    style B fill:#339933,color:#fff
    style C fill:#00684a,color:#fff
```

### 2.2 Flujo de Datos General

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Frontend (Angular)
    participant B as Backend (Express)
    participant M as MongoDB
    participant P as MercadoPago
    participant G as Gmail

    U->>F: Navega en la app
    F->>B: Solicita productos
    B->>M: Consulta productos
    M-->>B: Devuelve datos
    B-->>F: JSON con productos
    F-->>U: Muestra interfaz

    U->>F: Agrega al carrito
    U->>F: Confirma compra
    F->>B: Crea orden de pago
    B->>P: Envía preference
    P-->>B: Link de pago
    B-->>F: Redirige a pago
    U->>P: Efectúa pago
    P->>B: Webhook notificación
    B->>G: Envía email confirmación
```

---

## 3. Variables de Entorno

### 3.1 Archivo .env (Backend)

Ubicación: `back-node/.env`

```env
# Puerto del servidor backend
PORT=4000

# Semilla secreta para firmar tokens JWT
SECRET_JWT_SEED=3ST4_3S_L4_P4L4BR4_S3CR3T4

# URL del servidor backend (para rutas de imágenes)
SERVER=http://localhost:4000

# Clave API de MercadoPago (Modo TEST - comienza con TEST-)
MERCADOPAGO_API_KEY=TEST-6127318350423097-102417-b75f4d6abaefc21f872715fd1b9af035-201451813

# URL del frontend (para redirects después del pago)
SERVER_CLIENT=http://localhost:4200

# Cuenta de Gmail para enviar emails
CLIENT_MAIL=petitpatisserie18@gmail.com

# Contraseña de aplicación de Gmail (no es la contraseña normal)
CODE_MAIL=hcmz emdy ivzw wpmz
```

### 3.2 Explicación de Variables

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PORT` | Puerto donde corre el backend | `4000` |
| `SECRET_JWT_SEED` | Clave secreta para firmar JWT. **NO publicar** | Cadena larga |
| `SERVER` | URL base del backend para rutas de imágenes | `http://localhost:4000` |
| `MERCADOPAGO_API_KEY` | Token de acceso de MercadoPago (prod o test) | `TEST-...` o `APP_...` |
| `SERVER_CLIENT` | URL del frontend para redirects | `http://localhost:4200` |
| `CLIENT_MAIL` | Email desde el cual se envían los emails | `petitpatisserie18@gmail.com` |
| `CODE_MAIL` | Contraseña de aplicación de Gmail (16 caracteres) | `xxxx xxxx xxxx xxxx` |

### 3.3 Cómo Obtener las Credenciales

#### MercadoPago

1. Ir a [MercadoPago Developers](https://developers.mercadopago.com/)
2. Crear una aplicación en "Mis Apps"
3. Obtener el `Access Token` (producción) o usar en modo test

#### Gmail (App Password)

1. Ir a [Google Account](https://myaccount.google.com/)
2. Seguridad > Verificación en dos pasos > Activar
3. Contraseñas de aplicación > Crear nueva contraseña de aplicación
4. Usar para `CODE_MAIL` (16 caracteres sin espacios)

---

## 4. Backend (Node.js/Express)

### 4.1 Estructura de Carpetas

```
back-node/
├── .env                          # Variables de entorno
├── package.json                   # Dependencias npm
├── Dockerfile                   # Imagen Docker
├── src/
│   ├── index.js                 # Punto de entrada del servidor
│   ├── db/
│   │   └── config.js          # Conexión a MongoDB
│   ├── helpers/
│   │   └── jwt.js            # Generación de tokens JWT
│   ├── middlewares/
│   │   ├── validar-jwt.js    # Autenticación JWT
│   │   └── validar-campos.js # Validación de campos
│   ├── models/
│   │   ├── Users.js         # Modelo de Usuario
│   │   ├── Product.js       # Modelo de Producto
│   │   ├── Category.js     # Modelo de Categoría
│   │   ├── Types.js        # Modelo de Tipo
│   │   └── Subtypes.js     # Modelo de Subtipo
│   ├── controllers/
│   │   ├── userControllers.js
│   │   ├── productoControllers.js
│   │   ├── categoriesControllers.js
│   │   ├── typesControllers.js
│   │   ├── sutypesControllers.js
│   │   ├── paymentController.js
│   │   └── bookingControllers.js
│   ├── routes/
│   │   ├── user.js         # Rutas de usuario
│   │   ├── product.js     # Rutas de productos
│   │   ├── category.js    # Rutas de categorías
│   │   ├── type.js       # Rutas de tipos
│   │   ├── subtype.js    # Rutas de subtipos
│   │   ├── email.js     # Rutas de emails
│   │   ├── payment.js    # Rutas de pagos
│   │   └── images.js    # Rutas de imágenes
│   └── public/
│       ├── img/
│       │   └── uploads/  # Imágenes subidas por usuarios
│       └── view/
│           └── reset-pass.html  # Template reset password
```

### 4.2 Modelos de Base de Datos (MongoDB/Mongoose)

#### 4.2.1 Usuario (Users.js)

```javascript
{
    name: String,        // Nombre del usuario (requerido)
    email: String,      // Email único (requerido)
    password: String,  // Contraseña encriptada (requerido)
    isAdmin: Boolean   // Boolean es administrador (default: false)
}
```

#### 4.2.2 Producto (Product.js)

```javascript
{
    title: String,         // Título del producto (requerido)
    ephitet: String,      // Epíteto/descripción corta
    imgDirectory: String,  // Ruta de la imagen
    prize: Number,        // Precio (requerido)
    amount: Number,       // Cantidad disponible
    isPromotion: Boolean, // Es promoción
    category: [ObjectId], // Categorías asociadas (requerido)
    tipo: [String],      // Tipos asociados
    subType: [String],   // Subtipos asociados
    stock: Number,       // Stock disponible
    favorite: Boolean,   // Es favorito
    stars: Number,      // Calificación (1-5)
    origins: String,   // Origen/delivery
    cookTime: String   // Tiempo de preparación
}
```

#### 4.2.3 Categoría (Category.js)

```javascript
{
    name: String,       // Nombre de la categoría
    types: [ObjectId] // Tipos asociados (ref: Type)
}
```

#### 4.2.4 Tipo (Types.js)

```javascript
{
    typeName: String,     // Nombre del tipo
    subTypes: [ObjectId] // Subtipos asociados (ref: Subtype)
}
```

#### 4.2.5 Subtipo (Subtypes.js)

```javascript
{
    subTypeName: String  // Nombre del subtipo
}
```

### 4.3 API Routes (Endpoints)

Todas las rutas tienen el prefijo `/api/v1/`

#### 4.3.1 Rutas de Usuario (`/api/v1/user`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/new` | `crearUsuario` | Registro de usuario | No |
| POST | `/` | `loginUsuario` | Inicio de sesión | No |
| GET | `/renew` | `revalidarToken` | Renovar token JWT | Sí |
| POST | `/reset-password-email` | `sendPasswordResetEmail` | Enviar email de recuperación | No |
| GET | `/:id` | `getOne` | Obtener un usuario | No |
| GET | `/` | `getAllUsers` | Obtener todos los usuarios | No |
| PATCH | `/:id` | `editarPassword` | Cambiar contraseña | Sí |

#### 4.3.2 Rutas de Productos (`/api/v1/product`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/` | `createProduct` | Crear producto | No |
| GET | `/` | `getAllProducts` | Obtener todos | No |
| GET | `/:id` | `getProductById` | Obtener por ID | No |
| PUT | `/:id` | `updateProduct` | Actualizar producto | No |
| DELETE | `/:id` | `deleteProduct` | Eliminar producto | No |

#### 4.3.3 Rutas de Categorías (`/api/v1/category`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/` | `createCategory` | Crear categoría | No |
| GET | `/` | `getAllCategories` | Obtener todas | No |
| GET | `/:id` | `getCategoryById` | Obtener por ID | No |
| PUT | `/:id` | `updateCategory` | Actualizar categoría | No |
| DELETE | `/:id` | `deleteCategory` | Eliminar categoría | No |

#### 4.3.4 Rutas de Tipos (`/api/v1/type`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/` | `createType` | Crear tipo | No |
| GET | `/` | `getAllTypes` | Obtener todos | No |
| GET | `/:id` | `getTypeById` | Obtener por ID | No |
| PUT | `/:id` | `updateType` | Actualizar tipo | No |
| DELETE | `/:id` | `deleteType` | Eliminar tipo | No |

#### 4.3.5 Rutas de Subtipos (`/api/v1/subtype`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/` | `createSubType` | Crear subtipo | No |
| GET | `/` | `getAllSubTypes` | Obtener todos | No |
| GET | `/:id` | `getSubTypeById` | Obtener por ID | No |
| PUT | `/:id` | `updateSubType` | Actualizar subtipo | No |
| DELETE | `/:id` | `deleteSubType` | Eliminar subtipo | No |

#### 4.3.6 Rutas de Email (`/api/v1/email`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/booking` | `createBooking` | Solicitud de reserva | No |
| POST | `/contact` | `contactMe` | Formulario de contacto | No |
| POST | `/news` | `news` | Suscribirse al newsletter | No |

#### 4.3.7 Rutas de Pago (`/api/v1/pay`)

| Método | Endpoint | Controlador | Descripción | Requiere Auth |
|--------|----------|------------|-------------|-------------|
| POST | `/create-order` | `createOrder` | Crear orden MP | No |
| POST | `/create-order-email` | `payEmail` | Enviar email de compra | No |
| POST | `/webhook` | `receiveWebhook` | Webhook MP | No |
| GET | `/success` | (inline) | Redirect éxito | No |
| GET | `/failure` | (inline) | Redirect fracaso | No |
| GET | `/pending` | (inline) | Redirect pendiente | No |

### 4.4 Middlewares

#### 4.4.1 validar-jwt.js

Verifica el token JWT en el header `x-token`. Añade `uid` y `name` al request.

```javascript
// Usage
const { validarJWT } = require('../middlewares/validar-jwt');

router.get('/renew', validarJWT, revalidarToken);
```

#### 4.4.2 validar-campos.js

Verifica errores de express-validator. Retorna 400 si hay errores.

```javascript
// Usage
const { validarCampos } = require('../middlewares/validar-campos');

router.post('/new', [
    check('name', 'El nombre es obligatorio').not().isEmpty(),
    validarCampos
], crearUsuario);
```

### 4.5 Directorio Público (Imágenes)

Las imágenes se almacenan en: `back-node/public/img/uploads/`

- Multer configura el almacenamiento automáticamente
- Los archivos se renombran con UUID v4
- La ruta se guarda en `Product.imgDirectory`

---

## 5. Frontend (Angular 12)

### 5.1 Estructura de Carpetas

```
frontend/
├── angular.json               # Configuración Angular
├── package.json              # Dependencias npm
├── Dockerfile               # Imagen Docker
├── src/
│   ├── index.html          # HTML principal
│   ├── styles.css          # Estilos globales
│   ├── custom-theme.scss   # Tema de Angular Material
│   ├── environments/
│   │   ├── environment.ts      # Config desarrollo
│   │   └── environment.prod.ts  # Config producción
│   └── app/
│       ├── app.module.ts            # Módulo principal
│       ├── app-routing.module.ts  # Rutas principales
│       ├── app.component.ts       # Componente raíz
│       ├── material/
│       │   └── material.module.ts # Módulo Material
│       ├── models/
│       │   ├── Products.ts       # Interfaces de productos
│       │   └── Categories.ts    # Interfaces de categorías
│       ├── data/
│       │   ├── Cart.ts         # Carrito (datos)
│       │   └── CartItem.ts    # Items del carrito
│       ├── services/
│       │   ├── product.service.ts     # CRUD productos
│       │   ├── cart.service.ts     # Carrito
│       │   ├── categories.service.ts # Categorías
│       │   ├── emails.service.ts    # Emails
│       │   └── map.service.ts      # Mapas
│       ├── guards/
│       │   └── validar-token.guard.ts # Guarda rutas admin
│       ├── component/
│       │   ├── pages/            # Páginas principales
│       │   │   ├── home/
│       │   │   ├── cart-page/
│       │   │   ├── consumption/
│       │   │   ├── gifts/
│       │   │   ├── bookings/
│       │   │   ├── contact/
│       │   │   └── account/
│       │   └── shared/         # Componentes compartidos
│       │       ├── header/
│       │       ├── footer/
│       │       ├── card/
│       │       ├── single-card/
│       │       ├── banners/
│       │       └── ...
│       ├── auth/               # Módulo de autenticación (lazy)
│       │   ├── auth.module.ts
│       │   ├── auth-routing.module.ts
│       │   ├── services/auth.service.ts
│       │   └── pages/
│       │       ├── login/
│       │       ├── register/
│       │       └── recovery-pass/
│       └── admin/              # Módulo de administración (lazy + protected)
│           ├── admin.module.ts
│           ├── admin-routing.module.ts
│           └── pages/
│               ├── categories/
│               ├── product/
│               ├── types/
│               └── sutypes/
```

### 5.2 Rutas del Frontend

Archivo: `src/app/app-routing.module.ts`

| Path | Componente | Descripción | Auth |
|------|-----------|-------------|------|
| `/` | `HomeComponent` | Página principal | No |
| `/search/:searchTerm` | `HomeComponent` | Búsqueda de productos | No |
| `/pay-page` | `ConsumptionComponent` | Página de pago | No |
| `/gifts` | `GiftsComponent` | Productos de regalo | No |
| `/bookings` | `BookingsComponent` | Reservas | No |
| `/contact` | `ContactComponent` | Contacto | No |
| `/account` | (AuthModule lazy) | Login/Register | No |
| `/admin` | (AdminModule lazy) | Panel admin | **Sí** |
| `/cart-page` | `CartPageComponent` | Carrito | No |
| `/error` | `AccountComponent` | Página de error | No |
| `/**` | redirectTo `/` | Catch-all redirect | No |

### 5.3 Servicios del Frontend

#### 5.3.1 ProductService

```typescript
// Métodos principales
getProducts()
getProductById(id: string)
createProduct(product: any)
updateProduct(id: string, product: any)
deleteProduct(id: string)
searchProducts(searchTerm: string)
getProductsByCategory(categoryId: string)
```

#### 5.3.2 CartService

```typescript
// Métodos principales
addToCart(product: Product)
removeFromCart(productId: string)
getCart()
getCartTotal()
clearCart()
createOrder() // Crea orden en MercadoPago
```

#### 5.3.3 AuthService

```typescript
// Métodos principales
login(email: string, password: string)
register(name: string, email: string, password: string)
renewToken()
logout()
isAdmin()
```

#### 5.3.4 CategoriesService

```typescript
getCategories()
getCategoryById(id: string)
createCategory(category: any)
updateCategory(id: string, category: any)
deleteCategory(id: string)

// Tipos y Subtipos
getTypes()
getSubTypes()
```

#### 5.3.5 EmailsService

```typescript
sendBooking(booking: any)
sendContact(contact: any)
subscribeNewsletter(email: string)
```

### 5.4 Guards (Protección de Rutas)

```typescript
// ValidarTokenGuard
// Protege rutas de admin verificando JWT
// Redirige a /account/login si no hay token válido
```

---

## 6. Dockerización

### 6.1 docker-compose.yml

Ubicación: `D:\Proyectos\Nueva carpeta\PETITPATISSERIE\docker-compose.yml`

```yaml
version: '3'

services:
  frontend:
    build:
      context: ./frontend
    ports:
      - "4200:80"

  back-end:
    build:
      context: ./back-node
    ports:
      - "4000:4000"
    links:
      - mongoDB
    environment:
      - DB=mongodb://mongoDB/PetitDB
      - PORT=4000
      - SECRET_JWT_SEED=3ST4_3S_L4_P4L4BR4_S3CR3T4
      - SERVER_CLIENT=http://localhost:4200
      - SERVER=http://localhost:4000
      - MERCADOPAGO_API_KEY=TEST-...
      - CLIENT_MAIL=petitpatisserie18@gmail.com
      - CODE_MAIL=hcmz emdy ivzw wpmz

  mongoDB:
    image: mongo
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

### 6.2 Instrucciones para Levantar con Docker

```bash
# En la raíz del proyecto
cd D:\Proyectos\Nueva carpeta\PETITPATISSERIE

# Levantar todos los servicios
docker-compose up

# O en background
docker-compose up -d
```

Los servicios estarán disponibles en:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:4000`
- MongoDB: `localhost:27017`

### 6.3 Dockerfiles

#### Frontend (`frontend/Dockerfile`)

Multi-stage build con Node 16 para compilar y Nginx para servir.

#### Backend (`back-node/Dockerfile`)

Servidor Node 14 Alpine.

---

## 7. Almacenamiento de Datos

### 7.1 MongoDB

- **Base de datos**: `PetitDB`
- **Colecciones**: `usuarios`, `products`, `categories`, `types`, `subtypes`
- **Persistencia**: Volumen Docker `mongodb_data`
- **Ubicación en contenedor**: `/data/db`

### 7.2 Imágenes de Productos

- **Ubicación**: `back-node/public/img/uploads/`
- **Subida**: Multer configura automáticamente
- **Nombrado**: UUID v4 + extensión original
- **Acceso público**: `http://localhost:4000/img/uploads/filename.jpg`

---

## 8. Diagramas de Flujo

### 8.1 Flujo de Autenticación de Usuario

```mermaid
flowchart TD
    A[Usuario] -->|Accede a /account| B{Página Login}
    
    B -->|¿Tiene cuenta?| C{Check}
    C -->|No| D[Registro]
    C -->|Sí| E[Login]
    
    D -->|POST /api/v1/user/new| F[Backend]
    F -->|Crea usuario| G[MongoDB]
    G -->|Return OK| F
    F -->|Return JWT| H[Frontend]
    H -->|Guardar en localStorage| I[Token guardado]
    I --> J[Redirigir a home]
    
    E -->|POST /api/v1/user| F
    F -->|Busca usuario| G
    G -->|Verifica contraseña| H2[bcryptjs compare]
    H2 -->|OK| F
    F -->|Return JWT| I
    
    J -->|Accede a /admin| K{ValidarTokenGuard}
    K -->|¿Token válido?| L[Permitido]
    K -->|Token inválido| M[Redirigir a /account/login]
```

### 8.2 Flujo de Compra y Pago

```mermaid
flowchart TD
    A[Usuario] -->|navega productos| B[Home]
    B -->|Agrega al carrito| C[CartService]
    C -->|Guarda en localStorage| D[Carrito guardado]
    
    D -->|Va a /cart-page| E[CartPageComponent]
    E -->|Presiona Comprar| F[ConsumptionComponent]
    F -->|Confirmar pedido| G[Abre MercadoPago]
    
    G -->|POST /api/v1/pay/create-order| H[Backend]
    H -->|Crea Preference| I[MercadoPago API]
    I -->|Return init_point| J[Link de pago]
    J -->|Redirect| K[MercadoPago Web]
    
    K -->|Usuario paga| L{Pago exitoso?}
    L -->|Sí| M[Webhook /api/v1/pay/webhook]
    L -->|No| N[Redirect /failure]
    
    M -->|Notificación| H
    H -->|Envia email confirmación| O[Gmail SMTP]
    O -->|Email enviado| P[Usuario recibe email]
    
    M -->|Redirect /success| Q[Página éxito]
```

### 8.3 Flujo de Administración (CRUD)

```mermaid
flowchart TD
    A[Admin] -->|Accede a /admin| B{ValidarTokenGuard}
    B -->|¿Token válido?| C[Permitido]
    B -->|Token inválido| D[Redirigir a /account]
    
    C -->|Ver panel admin| E[AdminModule]
    E --> F{Selección}
    
    F -->|Gestión Productos| G[ProductComponent]
    G -->|GET /api/v1/product| H[Backend]
    H -->|Return productos| I[Frontend]
    I -->|Mostrar tabla| J[Admin ve productos]
    
    J -->|Crear| K[POST /api/v1/product]
    J -->|Editar| L[PUT /api/v1/product/:id]
    J -->|Eliminar| M[DELETE /api/v1/product/:id]
    
    F -->|Gestión Categorías| N[CategoryComponent]
    F -->|Gestión Tipos| O[TypesComponent]
    F -->|Gestión Subtipos| P[SubTypesComponent]
```

### 8.4 Flujo de Reservas y Contacto

```mermaid
flowchart TD
    A[Usuario] --> B{Navega menú}
    
    B -->|Reservar| C[/bookings]
    C -->|Llenar formulario| D[BookingForm]
    D -->|POST /api/v1/email/booking| E[Backend]
    E -->|Nodemailer| F[Gmail SMTP]
    F -->|Enviar email| G[petitpatisserie18@gmail.com]
    G -->|Return OK| H[Frontend]
    H -->|Mostrar mensaje| I[Reserva enviada]
    
    B -->|Contactar| J[/contact]
    J -->|Llenar formulario| K[ContactForm]
    K -->|POST /api/v1/email/contact| E
    E -->|Enviar email| G
    G -->|Return OK| H
    H -->|Mostrar mensaje| L[Mensaje enviado]
    
    B -->|Newsletter| M[/ ó footer]
    M -->|Ingresa email| N[Email input]
    N -->|POST /api/v1/email/news| E
    E -->|Guardar en DB| O[Newsletter subscrito]
```

### 8.5 Diagrama de Arquitectura de Datos

```mermaid
erDiagram
    USERS ||--o{ PRODUCTS : "creates"
    CATEGORY ||--o{ PRODUCTS : "has"
    CATEGORY ||--o{ TYPES : "has"
    TYPES ||--o{ SUBTYPES : "has"
    
    USERS {
        string name
        string email PK
        string password
        boolean isAdmin
    }
    
    PRODUCTS {
        string title
        string imgDirectory
        number prize
        boolean isPromotion
        objectId category FK
    }
    
    CATEGORY {
        string name
        objectId types FK
    }
    
    TYPES {
        string typeName
        objectId subTypes FK
    }
    
    SUBTYPES {
        string subTypeName
    }
```

---

## 9. Guía de Inicio Rápido

### 9.1 Requisitos Previos

- Node.js 14+ instalado
- Docker Desktop (opcional)
- MongoDB instalado (o usar Docker)

### 9.2 Desarrollo Local (Sin Docker)

```bash
# 1. MongoDB local
mongod

# 2. Backend
cd back-node
npm install
npm run dev
# Servidor en http://localhost:4000

# 3. Frontend (otra terminal)
cd frontend
npm install
npm start
# App en http://localhost:4200
```

### 9.3 Docker (Todos los servicios)

```bash
# En raíz del proyecto
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

### 9.4 Producción

```bash
# Frontend build
cd frontend
npm run build
# Output en dist/frontend-Petit/

# Backend start
cd back-node
npm start
```

---

## 10. Notas Importantes para el Desarrollador

### 10.1 Primeros Pasos Recomendados

1. **Configurar MongoDB**: Asegúrate de tener MongoDB corriendo (local o Docker)
2. **Configurar .env**: Revisa `back-node/.env` y configura tus credenciales
3. **Probar API**: Usa Postman o curl para probar los endpoints
4. **Primer usuario**: Al crear el primer usuario, será **admin** por defecto (si es el único)
5. **MercadoPago**: Usa tokens TEST para pruebas

### 10.2 Errores Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| `Connection refused` | MongoDB no corriendo | Iniciar MongoDB |
| `401 Unauthorized` | Token JWT inválido/expira | Renew token |
| `CORS error` | Frontend no autorizado | Configurar CORS en backend |
| `multer error` | Imagen muy grande | Reducir tamaño |
| `MercadoPago error` | Token inválido | Verificar API key |

### 10.3 Archivos Importantes a Revisar

- `back-node/.env` - Credenciales
- `back-node/src/index.js` - Configuración servidor
- `back-node/src/db/config.js` - Conexión MongoDB
- `back-node/src/middlewares/validar-jwt.js` - Auth
- `frontend/src/environments/environment.ts` - URLs API

---

## 11. Glosario

| Término | Descripción |
|---------|-------------|
| JWT | JSON Web Token (autenticación sin estado) |
| Mongoose | ODM para MongoDB |
| Middleware | Función que se ejecuta entre petición y respuesta |
| Endpoint | Ruta específica de API |
| SPA | Single Page Application |
| Lazy Load | Carga diferida de módulos |
| Guard | Protecciones de rutas en Angular |

---

**Documento creado**: 27 de Abril de 2026
**Proyecto**: PETITPATISSERIE
**Stack**: Angular 12 + Node.js + Express + MongoDB
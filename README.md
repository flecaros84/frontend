# 🏗️ Parcial 2 — Aplicación React Fullstack

## 📋 Descripción General

Este proyecto corresponde al **Parcial 2** del módulo de *Desarrollo Fullstack II*, y consiste en la implementación de una aplicación web React para la empresa **König Arquitectura & Urbanismo**, que incluye una **tienda de planos para autoconstrucción**, un **panel de administración** y un sistema de **gestión de usuarios, pedidos y carrito de compras**.

La aplicación implementa además **pruebas unitarias automatizadas con Jasmine y Karma**, siguiendo las directrices entregadas por el docente.

---

## 🧩 Tecnologías Utilizadas

| Categoría | Herramientas / Frameworks |
|------------|-----------------------------|
| **Frontend** | React 19, React Router DOM 7, Bootstrap 5 |
| **Testing** | Jasmine 5, Karma, React Testing Library |
| **Transpilador** | Babel 7 (con presets para React y ES2020) |
| **Gestión de estados** | Hooks personalizados (`useCart`, `useOrders`) |
| **Estilos** | CSS y Bootstrap Icons |
| **Persistencia local** | `localStorage` para productos, usuarios y carrito |

---

## 📁 Estructura del Proyecto

```
parcial2/
├── public/
│   ├── assets/
│   │   ├── css/
│   │   └── img/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js / Footer.js / ProtectedRoute.js
│   │   ├── Header.spec.js / Footer.spec.js
│   ├── hooks/
│   │   ├── useCart.js / useCart.spec.js
│   │   ├── useOrders.js
│   ├── pages/
│   │   ├── Home.js / Login.js / Cuenta.js / Tienda.js / Checkout.js / Carro.js
│   │   ├── admin/ (Dashboard, Orders, Inventory, Users)
│   │   └── Tienda.spec.js
│   ├── services/
│   │   └── products.js
│   ├── App.js / App.test.js
│   ├── index.js / index.css
│   └── setupTests.js
├── spec/
│   └── helpers/
│       └── setupTestingLibrary.js
├── babel.config.json
├── karma.conf.js
├── package.json
└── README.md
```

---

## 🧠 Funcionalidades Principales

### 🏠 Sitio Público
- Navegación entre secciones: Inicio, Tienda, Portafolio, Contacto.
- Catálogo de planos cargado dinámicamente desde `localStorage` con semilla inicial.
- Carrito de compras persistente, gestionado por el hook `useCart`.
- Sistema de usuarios con inicio de sesión y vista de cuenta personal.

### 🧰 Panel de Administración
- Acceso protegido mediante `ProtectedRoute`.
- CRUD básico para órdenes, usuarios y planos.
- Sincronización de datos simulada vía almacenamiento local.
- Navegación lateral adaptada con React Router DOM.

---

## 🧪 Pruebas Unitarias (Jasmine + Karma)

Las pruebas unitarias se desarrollaron según la **pauta docente de alcance**, cubriendo renderizado, props, estado y eventos:

| Tipo de Prueba | Descripción | Archivo |
|----------------|--------------|----------|
| **Renderizado Correcto** | Verifica que los componentes principales (`Header`, `Footer`) se rendericen con los datos esperados. | `Header.spec.js`, `Footer.spec.js` |
| **Props** | Comprueba que los componentes reciban y muestren correctamente los valores de las propiedades (`Footer` → año y nombre). | `Footer.spec.js` |
| **Gestión de Estado (Hooks)** | Evalúa el cambio del estado interno del carrito (`useCart`) al agregar o eliminar productos. | `useCart.spec.js` |
| **Simulación de Eventos** | Simula clics en botones para comprobar reacciones de interfaz (`Tienda` → agregar producto). | `Tienda.spec.js` |
| **Renderizado Condicional (opcional)** | La estructura permite añadir test para mostrar mensajes de “sin productos”. | `Tienda.spec.js` |

### 💡 Ejemplo de Ejecución

```bash
npm test
```

Salida esperada:

```
Chrome Headless (Windows 10): Executed 6 of 6 SUCCESS (0.06 secs)
TOTAL: 6 SUCCESS
```

---

## ⚙️ Configuración de Testing

- **Karma** ejecuta los tests en modo `ChromeHeadless`.
- **Babel** transpila JSX a ES2020.
- **Jasmine** se usa como framework de assertions.
- **React Testing Library** maneja renderizado y simulación de eventos.

Archivos clave:
- `karma.conf.js` → Configura Karma + Webpack.
- `babel.config.json` → Define presets `@babel/preset-react`.
- `setupTestingLibrary.js` → Helpers de compatibilidad con Jasmine.

---

## 🚀 Ejecución del Proyecto

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm start

# Ejecutar pruebas unitarias
npm test

# Compilar para producción
npm run build
```

---

## 🧾 Créditos

**Autor:** Fabián Lecaros  
**Asignatura:** Desarrollo Fullstack II  
**Docente:** Marcelo Crisostomo  
**Institución:** DuocUC Puerto Montt
**Fecha:** Noviembre 2025

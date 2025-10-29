// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, ScrollRestoration } from 'react-router-dom';
import './index.css';

// Layout & guards
import Layout from './components/layout/Layout.jsx';
import PrivateRoute from "./components/layout/PrivateRoute.jsx";

// Páginas
import App from './App.jsx';
import Events from './pages/Events.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Checkout from './pages/Checkout.jsx';

// (Opcional) Contexto de Auth si lo tienes
// import { AuthProvider } from './context/AuthContext.jsx';

function RootWithScroll() {
  return (
    <>
      <ScrollRestoration />
      <Layout />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootWithScroll />,
    errorElement: (
      <div className="min-h-screen grid place-items-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold">Ups… algo salió mal</h1>
          <p className="opacity-70">Intenta recargar la página o vuelve al inicio.</p>
        </div>
      </div>
    ),
    children: [
      { index: true, element: <App /> }, // Landing
      { path: 'events', element: <Events /> },
      // Detalle de función / selector de asientos
      { path: 'event/:eventId/function/:id', element: <FunctionSeats /> },
      // Auth
      { path: 'auth/login', element: <Login /> },
      { path: 'auth/register', element: <Register /> },

      // Rutas protegidas
      {
        element: <PrivateRoute />,
        children: [
          { path: 'checkout', element: <Checkout /> },
          { path: 'order', element: <Order /> },
          { path: 'orders', element: <Orders /> },
        ],
      },
    ],
  },
], {
  // si sirves detrás de subcarpeta, configura basename aquí
  // basename: import.meta.env.BASE_URL, // opcional
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <AuthProvider> */}
      <RouterProvider router={router} />
    {/* </AuthProvider> */}
  </React.StrictMode>
);

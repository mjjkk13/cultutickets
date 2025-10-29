import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './ui/Layout.jsx';
import PrivateRoute from './ui/PrivateRoute.jsx';
import App from './App.jsx';
import Events from './pages/Events.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Checkout from './pages/Checkout.jsx';
import Order from './pages/Order.jsx';
import Orders from './pages/Orders.jsx';
import FunctionSeats from './pages/FunctionSeats.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <App /> },                 // Landing aquí
      { path: 'events', element: <Events /> },
      { path: 'event/:eventId/function/:id', element: <FunctionSeats /> },
      { path: 'auth/login', element: <Login /> },
      { path: 'auth/register', element: <Register /> },
      {
        element: <PrivateRoute />,                       // protegidas
        children: [
          { path: 'checkout', element: <Checkout /> },
          { path: 'order', element: <Order /> },
          { path: 'orders', element: <Orders /> },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);

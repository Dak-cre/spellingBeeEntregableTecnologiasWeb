// Punto de entrada de la aplicación
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/800.css';
import './styles/index.css';
import { rutas } from './router/rutas';
import { escucharCambios } from './utils/tiempoReal';
import { ProveedorToasts } from './components/ui/Toasts';

const router = createHashRouter(rutas);

// Cuando el servidor avisa que algo cambió (otro juez votó, el admin avanzó…), se recargan los loaders
escucharCambios(() => router.revalidate());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProveedorToasts>
      <RouterProvider router={router} />
    </ProveedorToasts>
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './styles/industry.css';
import './styles/app.css';
import { AmyProvider } from './state/amy';
import { AppShell } from './components/AppShell';
import { CommandPage } from './pages/Command';
import { ShipmentPage } from './pages/Shipment';
import { AgentsPage } from './pages/Agents';
import { DecisionPage } from './pages/Decision';
import { CompanionGallery } from './pages/CompanionGallery';
import { Placeholder } from './pages/Placeholder';

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <CommandPage /> },
      { path: '/shipments/:id', element: <ShipmentPage /> },
      { path: '/agents', element: <AgentsPage /> },
      { path: '/decisions/:id', element: <DecisionPage /> },
      { path: '/network', element: <Placeholder title="Network" /> },
      { path: '/audit', element: <Placeholder title="Audit" /> },
      { path: '*', element: <Placeholder title="Not found" /> },
    ],
  },
  { path: '/companion', element: <CompanionGallery /> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AmyProvider>
      <RouterProvider router={router} />
    </AmyProvider>
  </StrictMode>,
);

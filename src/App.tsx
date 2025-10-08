import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { ForgotPin } from '@/pages/ForgotPin';
import { SetPin } from '@/pages/SetPin';
import { Dashboard } from '@/pages/Dashboard';
import { Transfer } from '@/pages/Transfer';
import { Beneficiaries } from '@/pages/Beneficiaries';
import { History } from '@/pages/History';
import { Profile } from '@/pages/Profile';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      retry: 1,
    },
  },
});

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/forgot-pin',
    element: <ForgotPin />,
  },
  {
    path: '/set-pin',
    element: <SetPin />,
  },
  {
    element: <ProtectedRoute><AppLayout /></ProtectedRoute>,
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/transfer',
        element: <Transfer />,
      },
      {
        path: '/beneficiaries',
        element: <Beneficiaries />,
      },
      {
        path: '/history',
        element: <History />,
      },
      {
        path: '/profile',
        element: <Profile />,
      },
    ],
  },
]);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

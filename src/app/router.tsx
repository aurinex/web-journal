import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/Dashboard';
import Grades from '../pages/Grades';
import Students from '../pages/Students';
import Users from '../pages/admin/Users';
import Classes from '../pages/admin/Classes';
import Login from '../pages/Login';
import { RequireAuth, RequireRole } from '../auth/Protected';


export const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        children: [
            { index: true, element: (
                <RequireAuth>
                    <Dashboard />
                </RequireAuth>
            ) },
            { path: 'grades', element: (
                <RequireAuth>
                    <Grades />
                </RequireAuth>
            ) },
            { path: 'students', element: (
                <RequireAuth>
                    <Students />
                </RequireAuth>
            ) },
            { path: 'admin', element: (
                <RequireRole role="admin">
                    <AdminLayout />
                </RequireRole>
            ), children: [
                { path: 'users', element: <Users /> },
                { path: 'classes', element: <Classes /> },
            ]},
            { path: 'login', element: <Login /> },
        ],
    },
]);
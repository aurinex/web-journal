import { Box, Paper, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';


export default function AdminLayout() {
    return (
        <Box sx={{ display: 'grid', gap: 2 }}>
            <Paper sx={{ p: 2 }}>
                <Typography variant="h6">Панель администратора</Typography>
                <Typography variant="body2" color="text.secondary">
                    Управляйте пользователями и классами.
                </Typography>
            </Paper>
            <Outlet />
        </Box>
    );
}
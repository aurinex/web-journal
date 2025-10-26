import { Paper, Typography } from '@mui/material';


export default function Dashboard() {
    return (
        <Paper sx={{ p: 3 }}>
            <Typography variant="h5">Главная</Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
                Добро пожаловать в электронный журнал.
            </Typography>
        </Paper>
    );
}
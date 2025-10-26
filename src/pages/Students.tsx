import { Paper, Stack, TextField, Button } from '@mui/material';


export default function Students() {
    return (
        <Paper sx={{ p: 2, display: 'grid', gap: 2 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} gap={1}>
                <TextField label="ФИО" fullWidth />
                <TextField label="Класс" sx={{ width: { xs: '100%', sm: 200 } }} />
                <Button variant="contained">Добавить</Button>
            </Stack>
        </Paper>
    );
}
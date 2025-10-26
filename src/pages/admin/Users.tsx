import { Paper, Typography, List, ListItem, ListItemText } from '@mui/material';


const users = [
    { id: 'u1', name: 'Админ', role: 'admin' },
    { id: 'u2', name: 'Учитель', role: 'user' },
];


export default function Users() {
    return (
        <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>Пользователи</Typography>
            <List>
                {users.map(u => (
                    <ListItem key={u.id} divider>
                        <ListItemText primary={u.name} secondary={`Роль: ${u.role}`} />
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
}
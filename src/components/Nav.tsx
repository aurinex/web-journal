import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../auth/useAuth';

export default function Nav() {
  const { user, logout } = useAuth();

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          sx={{ mr: 1 }}
          component={RouterLink}
          to="/"
        >
          <MenuBookIcon />
        </IconButton>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Электронный журнал
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={RouterLink} to="/grades">
            Оценки
          </Button>
          <Button color="inherit" component={RouterLink} to="/students">
            Ученики
          </Button>
          <Button color="inherit" component={RouterLink} to="/admin/users">
            Админ
          </Button>
          {user ? (
            <Button color="inherit" onClick={logout}>
              Выйти
            </Button>
          ) : (
            <Button color="inherit" component={RouterLink} to="/login">
              Войти
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

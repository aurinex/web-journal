import { Box } from '@mui/material';
import LoginWithTelegram from '../components/LoginWithTelegram';

export default function Login() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: '50vh' }}>
      <LoginWithTelegram />
    </Box>
  );
}

import { Container, CssBaseline, Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Nav from '../components/Nav';


export default function AppLayout() {
    return (
        <>
            <CssBaseline />
            <Nav />
            <Container maxWidth="lg">
                <Box sx={{ py: 3 }}>
                    <Outlet />
                </Box>
            </Container>
        </>
    );
}
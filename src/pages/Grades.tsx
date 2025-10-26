import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { Paper } from '@mui/material';


const rows = [
    { id: 1, student: 'Иванов И.', subject: 'Математика', grade: 5 },
    { id: 2, student: 'Петров П.', subject: 'Физика', grade: 4 },
];


const cols: GridColDef[] = [
    { field: 'student', headerName: 'Ученик', flex: 1 },
    { field: 'subject', headerName: 'Предмет', flex: 1 },
    { field: 'grade', headerName: 'Оценка', width: 120 },
];


export default function Grades() {
    return (
        <Paper sx={{ height: 420, p: 2 }}>
            {/* @mui/x-data-grid — опционально: npm i @mui/x-data-grid */}
            <DataGrid rows={rows} columns={cols} disableRowSelectionOnClick />
        </Paper>
    );
}
import { useState } from 'react';
import {TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper} from '@mui/material';
import axios from 'axios';
import './Student.css';

function Student() {
    const [idNumber, setIdNumber] = useState('');
    const [firstName, setFirstName] = useState('');
    const [middleName, setMiddleName] = useState('');
    const [lastName, setLastName] = useState('');
    const [course, setCourse] = useState('');
    const [year, setYear] = useState('');
    const [students, setStudents] = useState([]); 

    const handleSubmit = async () => {
        const newStudent = {
            idNumber,
            firstName,
            middleName,
            lastName,
            course,
            year,
        };

        try {
            const response = await axios.post(
                "http://localhost:1337/add-student",
                newStudent
            );

            console.log("Student added!", response.data);

            setStudents([...students, newStudent]);

            setIdNumber('');
            setFirstName('');
            setMiddleName('');
            setLastName('');
            setCourse('');
            setYear('');

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>This is Student PAKAK!</h1>

            <div className="student-wrapper">
                <div className="form-box">
                    <h2>Add Students</h2>

                    <TextField
                        label="ID Number"
                        type="number"
                        margin="dense"
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value)}
                    />

                    <TextField
                        label="First Name"
                        margin="dense"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />

                    <TextField
                        label="Middle Name"
                        margin="dense"
                        value={middleName}
                        onChange={(e) => setMiddleName(e.target.value)}
                    />

                    <TextField
                        label="Last Name"
                        margin="dense"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />

                    <TextField
                        label="Course"
                        margin="dense"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    />

                    <TextField
                        label="Year"
                        type="number"
                        margin="dense"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    />

                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        sx={{ marginTop: 2 }}
                    >
                        Add Student
                    </Button>
                </div>

                <TableContainer component={Paper} sx={{ marginTop: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>ID Number</strong></TableCell>
                                <TableCell><strong>First Name</strong></TableCell>
                                <TableCell><strong>Middle Name</strong></TableCell>
                                <TableCell><strong>Last Name</strong></TableCell>
                                <TableCell><strong>Course</strong></TableCell>
                                <TableCell><strong>Year</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {students.map((student, index) => (
                                <TableRow key={index}>
                                    <TableCell>{student.idNumber}</TableCell>
                                    <TableCell>{student.firstName}</TableCell>
                                    <TableCell>{student.middleName}</TableCell>
                                    <TableCell>{student.lastName}</TableCell>
                                    <TableCell>{student.course}</TableCell>
                                    <TableCell>{student.year}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

            </div>
        </div>
    );
}

export default Student;
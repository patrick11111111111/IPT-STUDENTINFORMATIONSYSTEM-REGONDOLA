import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Student.css';

function Student() {
    const [idNumber, setIdNumber] = useState('');
    const [firstName, setFirstName] = useState('');
    const [middleName, setMiddleName] = useState('');
    const [lastName, setLastName] = useState('');
    const [course, setCourse] = useState('');
    const [year, setYear] = useState('');
    const [submitted, setSubmitted] = useState(null);

    const handleAddStudent = () => {
        setSubmitted({
            idNumber,
            firstName,
            middleName,
            lastName,
            course,
            year
        });
    };

    return (
        <div>
            <div><h1>This is Student PAKAK!</h1></div>
            
            <div className="student-wrapper">
                <div className="form-box">
                    <div><h2>Add Students</h2></div>
                    <TextField 
                        id="outlined-basic" 
                        label="ID Number" 
                        variant="outlined" 
                        type="number" 
                        margin="dense"
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value)}
                    /><br/>
                    <TextField 
                        id="outlined-basic" 
                        label="First Name" 
                        variant="outlined" 
                        margin="dense"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    /><br/>
                    <TextField 
                        id="outlined-basic" 
                        label="Middle Name" 
                        variant="outlined" 
                        margin="dense"
                        value={middleName}
                        onChange={(e) => setMiddleName(e.target.value)}
                    /><br/>
                    <TextField 
                        id="outlined-basic" 
                        label="Last Name" 
                        variant="outlined" 
                        margin="dense"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    /><br/>
                    <TextField 
                        id="outlined-basic" 
                        label="Course" 
                        variant="outlined" 
                        margin="dense"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    /><br/>
                    <TextField 
                        id="outlined-basic" 
                        label="Year" 
                        variant="outlined" 
                        type="number" 
                        margin="dense"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    /><br/>
                    <Button variant="contained" margin="dense" onClick={handleAddStudent}>Add Student</Button>
                </div>
                
                {submitted && (
                    <div className="info-box">
                        <h2>Student Information</h2>
                        <p><strong>ID Number:</strong> {submitted.idNumber}</p>
                        <p><strong>First Name:</strong> {submitted.firstName}</p>
                        <p><strong>Middle Name:</strong> {submitted.middleName}</p>
                        <p><strong>Last Name:</strong> {submitted.lastName}</p>
                        <p><strong>Course:</strong> {submitted.course}</p>
                        <p><strong>Year:</strong> {submitted.year}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Student;
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function Student(){

    return(
        
        <div>
            <div><h1>This is Student PAKAK!</h1></div>
            <div><h2>Add Students</h2></div>
            <TextField id="outlined-basic" label="ID Number" variant="outlined" type="number" margin="dense"/><br/>
            <TextField id="outlined-basic" label="First Name" variant="outlined" margin="dense"/><br/>
            <TextField id="outlined-basic" label="Middle Name" variant="outlined" margin="dense"/><br/>
            <TextField id="outlined-basic" label="Last Name" variant="outlined" margin="dense"/><br/>
            <TextField id="outlined-basic" label="Course" variant="outlined" margin="dense"/><br/>
            <TextField id="outlined-basic" label="Year" variant="outlined" type="number" margin="dense"/><br/>
            <Button variant="contained" margin="dense">Add Student</Button>
        </div>
    )
}
export default Student
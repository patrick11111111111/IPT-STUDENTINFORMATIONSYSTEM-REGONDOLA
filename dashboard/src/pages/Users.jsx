import React from 'react'
import { useState, useEffect } from 'react';
import axios from "axios";

function Users() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:1337/users")
            .then((response) => {
                setUsers(response.data);
                console.log("Fetched users:", response.data);
            })
            .catch((error) => {
                console.error("Error fetching users:", error);
            });
    }, []);

    const handleSubmit = async () => {
        try {
            await axios.post("https://localhost:1337/add-user", {
                name: name,
                email: email,
            });
            console.log("User added!"); 
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div>
            <div><h1>Users</h1></div>
            <TextField>
                label="Name"
                value={name}

            </TextField>
            <div></div>
        </div>
    )
};
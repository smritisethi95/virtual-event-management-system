const fs = require('fs');
const express = require('express');
const app = express();

app.use(express.json());


/*
Routes 
    - user registration (POST/register)
    - login(POST/login)
    - Event Creation (POST/events)
    - updating Events (PUT/events/:id)
    - event registration (POST/events/:id/register)
*/

//test route

app.get('/', (req, res) => {
    res.send('Server is up and Running!')
})

module.exports = app;
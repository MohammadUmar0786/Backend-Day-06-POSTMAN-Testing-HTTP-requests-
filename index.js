// Will use "Postman" to test below following http request methods:-
// 1. Test "GET" OR "Use" method:-

// Create server using express
const express = require('express');
const app = express();

// send response to client/user

// Get method testing (Only can select GET method at postman)
app.get('/about',(req,res)=>{
    res.send("Coder Army Platform")
})

// Use method testing (Use=> by default "GET" method hi accept krta h)
app.use('/user', (req,res)=>{
    res.send("Hello bhailog");
})

// listen at a port no.
app.listen(3000,()=>{
    console.log("listening at a port no. 3000")
})

// 2. "POST" method testing using "Postman":

// Create server:
const express = require ('express');
const app = express();

// Middleware to read JSON from client
app.use(express.json()); // Use to do parsing of data received from client as like here we are getting data from postman
// That data which we got from frontend (like here from postman) will be in json format
// So, to convert it from json to js object, we used middleware

// POST method:
app.post('/about', (req,res)=>{

// Now, We have to check data in here at terminal:-
console.log(req.body); // without above middleware line output :- undefined, with middleware => Correct output:- {name:'Mohammad Umar', age: 24}
    res.send('Data Saved Successfully'); // yhe postman pr output m show krega
})

// Listen at a port no.
app.listen(3000,()=>{
    console.log("Listening at a port no. 3000");
})

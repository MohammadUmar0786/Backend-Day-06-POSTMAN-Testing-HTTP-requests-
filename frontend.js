// Format to do "POST" request:
// Can use "fetch" operation or app.post (using express):-
const format = await fetch("http//localhost:3000",{
    method:'POST',
    headers:{
        'content-Type':'application/Json'
    },
    body: JSON.stringify({name:'Umar', age:24})
});
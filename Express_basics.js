/*
==========================================
EXPRESS.JS BASICS
==========================================

What is Express?

Express is a Node.js framework.

It is used to build:

- APIs
- Backend servers
- Authentication systems
- Full Stack applications

Install:

npm install express

Run:

node express_basics.js

==========================================
*/

const express = require("express");

const app = express();

/*
==========================================
PORT
==========================================
*/

const PORT = 5000;


/*
==========================================
MIDDLEWARE

Converts JSON data into JavaScript object.
==========================================
*/

app.use(express.json());


/*
==========================================
HOME ROUTE

GET /

localhost:5000/
==========================================
*/

app.get("/", (req,res)=>{

 res.send("Home Page");

});


/*
==========================================
ABOUT ROUTE

GET /about

localhost:5000/about
==========================================
*/

app.get("/about",(req,res)=>{

 res.send("About Page");

});


/*
==========================================
CONTACT ROUTE

GET /contact

localhost:5000/contact
==========================================
*/

app.get("/contact",(req,res)=>{

 res.send("Contact Page");

});


/*
==========================================
URL PARAMETERS

localhost:5000/user/101
==========================================
*/

app.get("/user/:id",(req,res)=>{

 const id = req.params.id;

 res.send(`User ID = ${id}`);

});


/*
==========================================
QUERY PARAMETERS

localhost:5000/search?name=sujal

==========================================
*/

app.get("/search",(req,res)=>{

 const name = req.query.name;

 res.send(`Searching ${name}`);

});


/*
==========================================
POST REQUEST

Body:

{
 "name":"Sujal"
}

==========================================
*/

app.post("/user",(req,res)=>{

 const user = req.body;

 res.send(user);

});


/*
==========================================
PUT REQUEST

Update data

==========================================
*/

app.put("/user/:id",(req,res)=>{

 res.send(`Updated User ${req.params.id}`);

});


/*
==========================================
DELETE REQUEST

==========================================
*/

app.delete("/user/:id",(req,res)=>{

 res.send(`Deleted User ${req.params.id}`);

});


/*
==========================================
CUSTOM MIDDLEWARE

Runs before every request

==========================================
*/

app.use((req,res,next)=>{

 console.log("Middleware Executed");

 next();

});


/*
==========================================
STATUS CODES

200 -> Success

201 -> Created

400 -> Bad Request

401 -> Unauthorized

403 -> Forbidden

404 -> Not Found

500 -> Server Error

==========================================
*/

app.get("/status",(req,res)=>{

 res.status(200).send("Success");

});


/*
==========================================
START SERVER

==========================================
*/

app.listen(PORT,()=>{

 console.log(`Server Running on Port ${PORT}`);

});


/*
==========================================
EXPRESS COMMANDS

Create Project

mkdir express-app

cd express-app

npm init -y

Install Express

npm install express

Run

node express_basics.js

Install Nodemon

npm install -g nodemon

Run

nodemon express_basics.js

==========================================
*/


/*
==========================================
PROJECT STRUCTURE

express-app/

package.json

express_basics.js

==========================================
*/


/*
==========================================
MOST IMPORTANT THINGS TO LEARN

1. app.get()

2. app.post()

3. app.put()

4. app.delete()

5. Middleware

6. req.params

7. req.query

8. req.body

9. Status Codes

10. Express Router

==========================================
*/


/*
==========================================
EXPRESS ROADMAP

Node.js

↓

Express Setup

↓

Routes

↓

Middleware

↓

REST APIs

↓

MongoDB

↓

Authentication

↓

JWT

↓

Projects

==========================================
*/
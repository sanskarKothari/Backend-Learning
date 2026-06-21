/*
=====================================
NODE.JS + NPM BASICS
Author: Sujal
=====================================
*/

/*
1. What is Node.js?

Node.js is a JavaScript runtime.

It allows JavaScript to run outside the browser.

Uses:
- Backend Development
- REST APIs
- Authentication
- File Handling
- Real Time Applications

Commands:

node -v
npm -v

=====================================
2. First Program
=====================================
*/

console.log("Hello Node.js");


/*
=====================================
3. Variables
=====================================
*/

const name = "Sujal";

let age = 20;

console.log(name);

console.log(age);


/*
=====================================
4. Data Types
=====================================
*/

const isStudent = true;

const marks = [90, 95, 99];

const user = {

 name: "Sujal",

 city: "Mumbai"

};

console.log(typeof name);

console.log(typeof age);

console.log(typeof isStudent);


/*
=====================================
5. Functions
=====================================
*/

function add(a, b){

 return a + b;

}

console.log(add(10,5));


/*
=====================================
6. Arrow Functions
=====================================
*/

const multiply = (a,b)=>{

 return a*b;

};

console.log(multiply(5,6));


/*
=====================================
7. Arrays
=====================================
*/

const arr = [10,20,30];

arr.push(40);

console.log(arr);


/*
=====================================
8. Objects
=====================================
*/

const person = {

 name:"Sujal",

 age:20

};

console.log(person.name);


/*
=====================================
9. Loops
=====================================
*/

for(let i=0;i<5;i++){

 console.log(i);

}


/*
=====================================
10. If Else
=====================================
*/

let num=10;

if(num%2===0){

 console.log("Even");

}

else{

 console.log("Odd");

}


/*
=====================================
11. Module Export

Create math.js separately

function add(a,b){

 return a+b;

}

module.exports=add;

=====================================
Use:

const add=require("./math");

console.log(add(10,20));

=====================================
*/


/*
=====================================
12. Multiple Exports

math.js

function add(a,b){

 return a+b;

}

function sub(a,b){

 return a-b;

}

module.exports={

 add,

 sub

};

=====================================
*/


/*
=====================================
13. OS Module
=====================================
*/

const os = require("os");

console.log(os.platform());

console.log(os.arch());

console.log(os.cpus().length);


/*
=====================================
14. Path Module
=====================================
*/

const path = require("path");

console.log(path.basename(__filename));

console.log(path.dirname(__filename));

console.log(path.extname(__filename));


/*
=====================================
15. File System Module
=====================================
*/

const fs = require("fs");

fs.writeFileSync(

 "demo.txt",

 "Hello Node"

);

const data = fs.readFileSync(

 "demo.txt",

 "utf8"

);

console.log(data);


/*
=====================================
16. Create Folder
=====================================
*/

if(!fs.existsSync("public")){

 fs.mkdirSync("public");

}


/*
=====================================
17. Delete File
=====================================
*/

// fs.unlinkSync("demo.txt");


/*
=====================================
18. Event Emitter
=====================================
*/

const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on(

 "login",

 ()=>{

  console.log("User Logged In");

 }

);

emitter.emit("login");


/*
=====================================
19. HTTP Server
=====================================
*/

const http = require("http");

const server = http.createServer(

 (req,res)=>{

  res.write("Hello World");

  res.end();

 }

);

// server.listen(5000);


/*
Open:

localhost:5000

=====================================
20. JSON
=====================================
*/

const student = {

 name:"Sujal",

 age:20

};

console.log(

 JSON.stringify(student)

);


/*
=====================================
21. Process Object
=====================================
*/

console.log(process.version);

console.log(process.platform);

console.log(process.cwd());


/*
=====================================
22. Async Await
=====================================
*/

async function getData(){

 return "Data";

}

getData()

.then(console.log);


/*
=====================================
23. Try Catch
=====================================
*/

try{

 console.log("Success");

}

catch(error){

 console.log(error);

}


/*
=====================================
24. NPM Basics

Create Project

mkdir my-node-app

cd my-node-app

npm init -y

Install Package

npm install express

Uninstall

npm uninstall express

Global Install

npm install -g nodemon

List Packages

npm list

=====================================
*/


/*
=====================================
25. Express Basics

npm install express

server.js

const express=require("express");

const app=express();

app.get("/",(req,res)=>{

 res.send("Home");

});

app.listen(5000);

=====================================
*/


/*
=====================================
26. Middleware

app.use((req,res,next)=>{

 console.log("Middleware");

 next();

});

=====================================
*/


/*
=====================================
27. REST API Methods

GET -> Read

POST -> Create

PUT -> Update

DELETE -> Delete

PATCH -> Partial Update

=====================================
*/


/*
=====================================
28. Project Structure

my-node-app/

package.json

node_npm_basics.js

math.js

server.js

demo.txt

public/

=====================================
*/


/*
=====================================
29. Most Important Commands

node node_npm_basics.js

npm init -y

npm install

npm install express

npm uninstall express

npm install -g nodemon

nodemon server.js

=====================================
*/


/*
=====================================
30. Roadmap

JavaScript

↓

Node Basics

↓

NPM

↓

Modules

↓

File System

↓

HTTP

↓

Express

↓

REST APIs

↓

MongoDB

↓

Authentication

=====================================
*/
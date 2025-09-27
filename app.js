const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;


// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


// static files
app.use(express.static(path.join(__dirname, 'public')));


// sample student data
const students = [
    { name: "Prathmesh salunke", rollNo: "00", course: "MERN STACK", batch: "Backend-901-10-12 AM " },
{ name: "Aarav Mehta", rollNo: "101", course: "ExpressJS", batch: "10-12 AM" },
{ name: "Riya Sharma", rollNo: "102", course: "MongoDB", batch: "12-3 PM" },
{ name: "Rohit Patil", rollNo: "103", course: "NodeJS", batch: "2:30-4:30 PM" },
{ name: "Neha Kulkarni", rollNo: "104", course: "EJS", batch: "5-6 PM" }
];


// routes
app.get('/', (req, res) => {
res.render('pages/home', { title: 'Home' });
});


app.get('/students', (req, res) => {
res.render('pages/students', { title: 'Students', students });
});


app.get('/contact', (req, res) => {
res.render('pages/contact', { title: 'Contact' });
});


// start server
app.listen(PORT, () => {
console.log(`Server is  running on : http://localhost:${PORT}`);
});
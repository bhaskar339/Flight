const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const ejs = require('ejs');
const User=require('./models/User');
const bcrypt = require('bcryptjs');
const path =require('path');

const ab="mongodb+srv://bhasa:12345@cluster0.2wajixl.mongodb.net/Bhaskar";
dotenv.config(); 

const app = express();
const port = process.env.PORT || 2000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));

 
mongoose.connect(ab)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection error:", err))


app.get('/signup', (req, res) => res.render('register'));
app.get('/login', (req, res) => res.render('login'));
app.get('/board', (req, res) => res.render('board'));
app.get('/plane' ,(req,res) => res.render('plane'));
app.get('/about' , (req,res) => res.render('about'));
app.get('/support',(req,res)=> res.render('support'));
app.get('/contact',(req,res)=> res.render('contact'));
app.get('/seat',(req,res)=> res.render('seat'));
app.get('/index',(req,res)=> res.render('index'));



app.get('/dashboard', (req, res) => res.send("Welcome to dashboard"));

app.post('/register',async(req,res)=>{
       const {username,email,password}=req.body
       let u=await User.findOne({email})
       if(u){
        return res.redirect('/signup')
       }
       const hashedPassword=await bcrypt.hash(password,12)
       u = new User({
        username,
        email,
        password:hashedPassword
       })
       await u.save()
       res.redirect('/login')
}) 



app.post('/user-login', async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        // User doesn't exist
        return res.redirect('/signup');
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
        // Password is incorrect
        return res.redirect('/login');
    }

    // Login successful - render the home page
    res.render('index', { username: user.username }); // pass data if needed
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.ejs'));
});
app.get('/board',(req, res)=>{
    res.sendFile(path.join(__dirname,'views','board.ejs'));
})
 app.get('/about' ,(req,res)=>{
    res.sendFile(path.join(__dirname,'views','about.ejs'));
 });
 app.get('/plane' ,(req,res)=>{
    res.sendFile(path.join(__dirname,'views','plane.ejs'));
 });
 app.get('/support',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','support.ejs'));
 });
 app.get('/contact',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','contact.ejs'));
 });
app.get('/seat',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','seat.ejs'));
});
app.get('/index',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','seat.ejs'));
});





app.listen(port, () => console.log(`Server started on port ${port}`));
 
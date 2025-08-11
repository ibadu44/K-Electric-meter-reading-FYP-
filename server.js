const express = require('express');
const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = require('firebase/auth');
const { getDatabase } = require('firebase/database');
const session = require('express-session');
const path = require('path');

const app = express();

const firebaseConfig = {
    apiKey: "AIzaSyBjCGrFxgOYmCnkstXJ7FmkPdXVwHba3-E",
    authDomain: "fypproject-444a6.firebaseapp.com",
    databaseURL: "https://fypproject-444a6-default-rtdb.firebaseio.com",
    projectId: "fypproject-444a6",
    storageBucket: "fypproject-444a6.appspot.com",
    messagingSenderId: "1022375542881",
    appId: "1:1022375542881:web:40d8a9faf42f1e50eeea20",
    measurementId: "G-9S73DS1KQY"
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../FRONT-END/public')));
app.use(session({
    secret: 'fyp2025',
    resave: false,
    saveUninitialized: false
}));

// Ensure /home serves the home page for logged-in users
app.get('/', (req, res) => {
    if (req.session.user) {
        res.sendFile(path.join(__dirname, '../FRONT-END/views/login.html'));
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => res.sendFile(path.join(__dirname, '../FRONT-END/views/login.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, '../FRONT-END/views/signup.html')));
app.get('/home', (req, res) => {
    if (req.session.user) {
        res.sendFile(path.join(__dirname, '../FRONT-END/views/home.html'));
    } else {
        res.redirect('/login');
    }
});
app.get('/dashboard', (req, res) => {
    if (req.session.user) res.sendFile(path.join(__dirname, '../FRONT-END/views/dashboard.html'));
    else res.redirect('/login');
});

app.get('/alert', (req, res) => {
    if (req.session.user) res.sendFile(path.join(__dirname, '../FRONT-END/views/alert.html'));
    else res.redirect('/login');
});

app.get('/data', (req, res) => {
    if (req.session.user) res.sendFile(path.join(__dirname, '../FRONT-END/views/data.html'));
    else res.redirect('/login');
});

app.get('/get-uid', (req, res) => {
    if (req.session.user) {
        res.json({ uid: req.session.user });
    } else {
        res.status(401).json({ error: 'Not logged in' });
    }
});

app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    console.log('Signup attempt - Name:', name, 'Email:', email, 'Password:', password);
    createUserWithEmailAndPassword(auth, email, password)
        .then(userCredential => {
            console.log('Signup success - UID:', userCredential.user.uid);
            req.session.user = userCredential.user.uid;
            req.session.name = name; // Store name in session
            res.redirect('/home');
        })
        .catch(err => {
            console.error('Signup error:', err.message);
            res.send(`Sign-up Error: ${err.message}`);
        });
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Login attempt - Email:', email, 'Password:', password);
    signInWithEmailAndPassword(auth, email, password)
        .then(userCredential => {
            console.log('Login success - UID:', userCredential.user.uid);
            req.session.user = userCredential.user.uid;
            res.redirect('/home');
        })
        .catch(err => {
            console.error('Login error:', err.message);
            res.send(`Login Error: ${err.message}`);
        });
});

app.get('/logout', (req, res) => {
    console.log('Logout triggered');
    req.session.destroy(err => {
        if (err) console.error('Logout error:', err);
        res.redirect('/login');
    });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
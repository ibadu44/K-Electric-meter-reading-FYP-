import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js';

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

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
window.firebase = { database };
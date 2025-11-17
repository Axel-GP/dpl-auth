require('dotenv').config();
const express = require('express');
const path = require('path');
const admin = require('firebase-admin');
const cookieParser = require('cookie-parser'); 

try {
    const serviceAccount = require(process.env.FIREBASE_CREDENTIALS_PATH);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin SDK inicializado.');
} catch (error) {
    console.error('ERROR al inicializar Firebase Admin SDK:', error.message);
    
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


const authRoutes = require('./routes/authRoutes'); 
app.use('/', authRoutes);

app.listen(PORT, () => {
  console.log(`Servidor Express ejecutándose en: http://localhost:${PORT}`);
});
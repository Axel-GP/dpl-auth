const admin = require('firebase-admin');
let lastRegisteredUser = null; 


exports.isAuthenticated = (req, res, next) => {
    
    if (lastRegisteredUser) {
        
        req.user = {
            email: lastRegisteredUser.email, 
            uid: lastRegisteredUser.uid,
        };
        console.log(`Simulación de sesión para: ${req.user.email}`);
        next(); 
    } else {
        
        console.log('No hay sesión simulada activa. Redirigiendo a login.');
        return res.redirect('/login?error=Se requiere iniciar sesión (simulación).'); 
        
    }
};



exports.showRegister = (req, res) => {
    res.render('register', { error: null });
};

exports.showLogin = (req, res) => {
    res.render('login', { error: null, message: null });
};


exports.showHome = (req, res) => {
    
    
    if (!req.user) {
        return res.redirect('/login?error=No hay datos de usuario disponibles. Vuelva a intentar.');
    }
    
    res.render('home', { 
        email: req.user.email, 
        uid: req.user.uid 
    });
};


exports.registerUser = async (req, res) => {
    const { email, password } = req.body; 

    try {
        const userRecord = await admin.auth().createUser({ email, password });
        
        console.log('Usuario creado en Firebase...');
        
        lastRegisteredUser = {
            email: userRecord.email,
            uid: userRecord.uid
        };
        console.log(`Simulación de sesión guardada para: ${userRecord.email}`);
        
        return res.redirect('/home');
        
    } catch (error) {
        
        let errorMessage = 'Error al registrar el usuario.';
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'El correo ya está registrado.';
        } else if (error.code === 'auth/invalid-password') {
            errorMessage = 'La contraseña debe tener al menos 6 caracteres.';
        }
        res.render('register', { error: errorMessage });
    }
};

exports.logout = (req, res) => {
    res.redirect('/login');
};
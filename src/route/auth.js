const router = require('express').Router();

const {registerUser,loginController} = require('../controller/auth');

router.post('/register',registerUser);

router.post('/login', loginController);


module.exports = router;
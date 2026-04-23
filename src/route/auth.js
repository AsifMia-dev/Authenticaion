const router = require('express').Router();

const registerUser = require('../controller/auth');

router.post('/register',registerUser);

router.post('/login', (req,res,_next) => {

})


module.exports = router;
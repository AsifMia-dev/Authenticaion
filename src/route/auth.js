const router = require('express').Router();

router.post('/login', (req,res,_next) => {
      console.log(req);
      return res.json({ message : successful});
})


module.exports = router;
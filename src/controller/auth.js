const User = require('../model/user')

const bcrypt = require('bcrypt');

const registerUser = async (req,res,next) => {
      try{
            const {name,email,password} = req.body;

            if(!name || !email || !password){
                  return res.status(400).json({ message : "Invalid credential"})
            }

            const userExist = await User.findOne({email});

            if(userExist){
                  return res.status(400).json({ message : "User already exist"});
            }

            const salt = await bcrypt.genSalt(10);

            const hashPassword = await bcrypt.hash(password,salt);
            
            
                  const user = new User(
                        {
                              name,
                              email,
                              password:hashPassword
                        }
                  )
                  await user.save();
                  return res.status(201).json({ message : "Registration successful",user})
                  
      }catch(e){
            console.log(e);
            next(e);
      }
   
}

const loginController = async (req,res,next) => {

      const {email,password} = req.body;
      if(!email || !password) return res.status(400).json({ message: "Invalid credential"});

      const user = await User.findOne({email});

      if(!user){
            return res.status(400).json({ message : "Invalid credential"});
      }

      console.log(user);
      console.log(password);
      console.log(email);

      bcrypt.compare(password, user.password)
      .then((isMatch) =>{
            if(!isMatch){
                  return res.status(400).json({ message : "Invalid credential"});
            }

            // delete user._doc.password;
            return res.status(200).json({ message : "Login successful",user});

      }).catch((e) => {
            next(e);
      })
}



module.exports = {registerUser,loginController};
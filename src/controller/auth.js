const User = require('../model/user')

const bcrypt = require('bcrypt');

const registerUser = async (req,res,next) => {
      try{
            const {name,email,password} = req.body;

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
            
            delete user._doc.password;

            return res.status(201).json({ message : "Registration successful",user});
      }catch(e){
            console.log(e);
            next(e);
      }
}

module.exports = registerUser;
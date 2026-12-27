import { findUserByEmail,findUserById,createUser } from "../models/user.model.js";
import bcrypt from 'bcrypt'
import { signToken } from "../utils/token.js";

export async function register(req,res) {
   try{
     const {name,email,password} = req.body;
    if(typeof name !== 'string' ||  !name.trim()){
        return res.status(404).json({
            error: 'Please input username'
        })
    }
    if(typeof email !== 'string' || !email.includes('@')){
        return res.status(404).json({
            error: 'Please input a correct email'
        })
    }
    if(typeof password !== 'string' || password.length <8){
        return res.status(404).json({
            error: 'Please type password'
        })

    }
    const existing = await findUserByEmail(email.trim().toLowerCase())
    if(existing){
        return res.status(404).json({
            error: 'Email already exists'
        })
    }
    const passwordHash = await bcrypt.hash(password,10)
    const user = await await createUser({name,email:email.toLowerCase(),passwordHash})
    res.status(201).json({user,token: signToken(user.id)})
   }
   catch(error){
    console.log(error)
    res.status(505).json({
        error: 'Failed to create user'
    })

   }
}
export async function login (req,res) {
    try{
        const {email,password} = req.body
         if(typeof email !== 'string' || typeof password !== 'string'){
        return res.status(400).json({
            error: 'Password and email required'
        })
    }
    const user = await findUserByEmail(email.trim().toLowerCase())
   
        if (!user) {
            return res.status(401).json({
                error: 'Invalid email or password'
            })
        }
    
        const ok = await bcrypt.compare(password, user.password_hash)
        if (!ok) {
            return res.status(401).json({
                error: 'Invalid email or password'
            })
        }
     
        const { password_hash, ...safeUser } = user;
res.json({ user: safeUser, token: signToken(user.id) });

    } catch(error){
         console.log(error)
        res.status(500).json({
            error: 'Failed to log in'
        })

    }
    
}
export const getMe = (req, res) => {
  res.json({ user: req.user });
};
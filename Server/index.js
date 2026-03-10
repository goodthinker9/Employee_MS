import express from 'express'
import dotenv from 'dotenv';
import cors from 'cors'
import { adminRouter } from './Routes/AdminRoute.js';
import { EmployeeRouter } from './Routes/EmployeeRoute.js';
import jwt  from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
const app = express()
dotenv.config()
const PORT = process.env.PORT 
app.use(cors({
	origin:["http://localhost:5173"],
	methods:["GET","POST","PUT","DELETE"],
	credentials:true
}))
app.use(express.json())
app.use(cookieParser())
app.use('/auth',adminRouter)
app.use('/employee',EmployeeRouter)

app.get('/verify')
app.use(express.static('Public'))

const verifyUser=(req,res,next)=>{
	const token=req.cookies.token;
	if(token){
      jwt.verify(token,"jwt_secret_key",(err,decoded)=>{
		if(err) return res.json({Status:false,Error:"Wrong token"})
			//instead of decoding the email directly we can decode the id
			// const email=decoded.email;
			req.id=decoded.id;
		    req.role=decoded.role ;
			next()
	  })
	}else{
		return res.json({Status:false,Error:"Not authenticated"})
	}
}
app.get('/verify', verifyUser, (req,res)=>{
 return res.json({
   Status:true,
   role:req.role,
   id:req.id
 })
})
app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`)
})

export default app


import express from 'express'
import dotenv from 'dotenv';
import cors from 'cors'
import { adminRouter } from './Routes/AdminRoute.js';
const app = express()
dotenv.config()
const PORT = process.env.PORT 
app.use(cors({
	origin:["http://localhost:5173"],
	methods:["GET","POST","PUT","DELETE"],
	credentials:true
}))
app.use(express.json())

app.use('/auth',adminRouter)
app.use(express.static('Public'))
app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`)
})

export default app


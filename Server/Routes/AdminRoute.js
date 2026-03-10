import express from 'express'
import con from '../utils/db.js'
import jwt from 'jsonwebtoken'
import bcrypt  from'bcrypt'
import multer from 'multer'
import path from 'path'
import db from "../utils/db.js"
const router=express.Router()

router.post('/adminlogin',(req,res)=>{
    const sql="SELECT *from admin where email =? and password=?"
    con.query(sql,[req.body.email,req.body.password],(err,result)=>{
        if(err) return res.json({loginStatus:false,Error:"query error"})
        if(result.length>0){
            const email=result[0].email;
               //role and email store in the decoded when the token verify
            const token=jwt.sign({role:"admin",email:email,id:result[0].id}, "jwt_secret_key",{expiresIn:"1d"} )

            res.cookie('token',token)
            return res.json({loginStatus:true})
        }else{
            return res.json({loginStatus:false,Error:"wrong email or password"})
        }
    })
})

router.get('/category',(req,res)=>{
    const sql="SELECT * FROM category";
    con.query(sql,(err,result)=>{
 if(err) return res.json({loginStatus:false,Error:"query error"})
            return res.json({Status:true,Result:result})
    })
})

router.post('/add_category',(req,res)=>{
    const sql="INSERT INTO category (`name`) VALUES(?)"
    con.query(sql,[req.body.category],(err,result)=>{
        if(err) return res.json({loginStatus:false,Error:"query error"})
            return res.json({Status:true})
        // if(result.length>0){
        //     const email=result[0].email;

        //     const token=jwt.sign({role:"admin",email:email }, "jwt_secret_key",{expiresIn:"1d"} )

        //     res.cookie('token',token)
        //     return res.json({loginStatus:true})
        // }else{
        //     return res.json({loginStatus:false,Error:"wrong email or password"})
        // }
    })
})

//image upload

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'Public/Images')
    },
filename:(req,file,cb)=>{
        cb(null,file.fieldname + "_" + Date.now() + path.extname(file.originalname))
    }
})

 const upload = multer({
     storage:storage
    })

router.post('/add_employee',upload.single('image'),
    
    (req,res)=>{
    const sql=`INSERT INTO employee (name,email,password,address,salary,image,category_id) VALUES(?)`
    
     bcrypt.hash(req.body.password.toString(),10,(err,hash)=>{
        if(err) return res.json({loginStatus:false,Error:"query error"})
        const values=[
         req.body.name,
         req.body.email,
         hash,
         req.body.address,
         req.body.salary,
         req.file.filename,
         req.body.category_id,
        ]
        con.query(sql,[values],(err,result)=>{
      if(err) return res.json({loginStatus:false,Error:"query error"})
            return res.json({Status:true})
        })
     })
    })
router.get('/employee',(req,res)=>{
    const sql="SELECT * FROM employee";
    con.query(sql,(err,result)=>{
   if(err) return res.json({loginStatus:false,Error:"query error"})
            return res.json({Status:true,Result:result})
    })
})

router.get('/employee/:id',(req,res)=>{
    const id=req.params.id;
    const sql="SELECT * FROM employee WHERE id=?";
    con.query(sql,[id],(err,result)=>{
   if(err) return res.json({loginStatus:false,Error:"query error"})
            return res.json({Status:true,Result:result})
    })
})
router.put('/edit_employee/:id',(req,res)=>{
    const id = req.params.id;

    const sql = `UPDATE employee 
                 SET name=?, email=?, salary=?, address=?, category_id=? 
                 WHERE id=?`;

    const values = [
        req.body.name,
        req.body.email,
        req.body.salary,
        req.body.address,
        req.body.category_id,
        
    ];

    db.query(sql,[...values,id] , (err,result)=>{
        if(err) return res.json({Status:false, Error:"Query Error"});
        return res.json({Status:true});
    })
})

// con.query(sql,[req.body.name,req.body.email,req.body.salary,req.body.name,req.body.name],(err,result)=>{
router.delete('/delete_employee/:id',(req,res)=>{
    const id=req.params.id;
    const sql="delete from employee where id = ?"
    db.query(sql,[id] , (err,result)=>{
        if(err) return res.json({Status:false, Error:"Query Error"});
        return res.json({Status:true});
    })
})
router.get('/admin_count', (req, res) => {
    const sql = "SELECT COUNT(id) AS admin FROM admin"; 
    db.query(sql, (err, result) => {
        if (err) return res.json({ Status: false, Error: err });
        return res.json({ Status: true, Result: result }); 
    });
});
router.get('/employee_count', (req, res) => {
    const sql = "SELECT COUNT(id) AS employee FROM employee"; 
    db.query(sql, (err, result) => {
        if (err) return res.json({ Status: false, Error: err });
        return res.json({ Status: true, Result: result }); 
    });
});
router.get('/salary_count', (req, res) => {
    const sql = "SELECT SUM(salary) AS salary FROM employee"; 
    db.query(sql, (err, result) => {
        if (err) return res.json({ Status: false, Error: err });
        return res.json({ Status: true, Result: result }); 
    });
});
router.get('/admin_records',(req,res)=>{
    const sql="select *from admin"
    db.query(sql, (err, result) => {
        if (err) return res.json({ Status: false, Error: err });
        return res.json({ Status: true, Result: result }); 
    });
})
router.get('/logout',(req,res)=>{
    res.clearCookie('token')
    return res.json({Status:true})
})
export {router as adminRouter}
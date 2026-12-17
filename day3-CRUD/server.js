const express = require("express");
const app = express();
app.use(express.json());
let port = 3000;
let user = [];
// Post to create
app.post("/create",(req,res)=>{
  let body = req.body;
  user.push(body);
  res.send("User save successFully")
})
// Get  to read
app.get('/',(req,res)=>{
  res.send(user)
})

// update
// app.put("/update/:id",(req,res)=>{
// const express = require("express");
// const app = express();
// app.use(express.json());
// let port = 3000;
// let user = [];
// Post to create
// app.post("/create",(req,res)=>{
//   let body = req.body;
//   user.push(body);
//   res.send("User save successFully")
// })
// Get  to read
// app.get('/',(req,res)=>{
//   res.send(user)
// })

// update
app.put("/update/:id",(req,res)=>{
  let  { id } = req.params;
  let updateUser = user.map((val)=>val.id===id ? {id,name:"Mai change hua hu ",age:18}:val)
  res.send(updateUser)
})
// delete
app.delete("/delete/:id",(req,res)=>{
  let {id}  = req.params;
  let userData = user.filter((val)=>val.id !== id)
   user = userData
  res.send("Delete sucessful")
})
app.listen(3000,()=>{
  console.log(`Server is runing ${port}`)
})

// })
// delete
// app.delete("/delete/:id",(req,res)=>{
//   let {id}  = req.params;
//   let userData = user.filter((val)=>val.id !== id)
//    user = userData
//   res.send("Delete sucess ful")
// })
// app.listen(3000,()=>{
//   console.log(`Server is runing ${port}`)
// })

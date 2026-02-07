let express=  require('express') 
let mongoose=  require('mongoose')
mongoose.connect('mongodb://127.0.0.1:27107/BGMI').then(()=>{
console.log('chal gaya....ab');

}) .catch.log(err);
let. app=  express()
app.get('/',(req,res)=>{
    res.send('hellooooo')
})

let. app=  express()
app.get('/',(req,res)=>{
    res.send('hello')
})
   app. post('/create',(req,res)=>{
   let user= req.body

})

    app.listen(5000),()=>{

    }
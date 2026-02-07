import React, {useState} from 'react'
import{useNavigate} from 'react-router-dom'

const signUp=()=>{
  let navigate= useNavigate()
  let [input,SetInput]=usestate({
    name:"",
    email:"",
    passWord:"",
  })
function fun1(e){
  e.preventDefault()
  let {name,value}=e. target
  setInput({...input,[name]:value})
}
function done(){
  console.log(input,"hehehe");
  localStorage.setItem('user',JSON.stringify(input))
  navigate('/login')
}
  return (
    <div>
        <fieldset>
          <input onChange={fun1} name='name' value={input.name} placeholder='Enter your name'/>
          <br></br>
          <br></br>
          <input onChange={fun1} name='name' value={input.name} placeholder='Enter your name'/>
          <br></br>
          <br></br>
          <input type='password' name='password' value={input.passWord} onchange={fun1} placeholder='Enter your name'/>
          <br></br>
           <br></br>
           <button onClick={done} type='submit' ></button>
        </fieldset>
            
        
    </div>
  )
}
export default signUp
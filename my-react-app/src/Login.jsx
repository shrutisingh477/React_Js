import React, {useState} from 'react'
const Lpgin =()=> {
    let [input,SetInpt]=useState({
        email:"",
        passWord:"",
    })
    function fun1(e){
        let {name,value}= e,target
        setInput({...input,[name]:value})
    }
    function done(){
        let localData=localStorage.getItem('user')
        letnewData= JSON.perse(localData)
        console.log(newData,"hehehe");
        if(nweData,email==input.email && newData.password==input.passWord){
            alert('login done')
        }
        else{
            alert('fake ho tum')
        }
    }
    return(
        <div> <fieldset>
            <input onChange={fun1} name='email' value={input.email} placeholder='Enter your email'/>
            <br></br>
            <br></br>
            <input onChange={fun1} name='email' value={input.email} placeholder='Enter your email'/>
            <br></br>
            <br></br>
            <button onClick={done}>save</button>
            </fieldset>
        </div>
    )
}
export default login
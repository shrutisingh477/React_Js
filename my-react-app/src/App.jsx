// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
// //9993671830
//  import React, { useState } from 'react'
// const App = () => {
//   let [samay,SetSamay]=useState()
//   setInterval(()=>{
//     let time=    new Date().toLocaleTimeString()
//     SetSamay(time)
//   })
//    return (
//     <div>
//       <h2>{samay}</h2>
//        <button>stop</button>
//      </div>
//    )
//  }

//  export default 
 

import React from 'react'
import NavBar from 'NavBar'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
const App = () => {
  // npm  i react-router-dom
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route  path='/'  element={<Home/>}/>
        <Route  path='/about'  element={<About/>}/>
        <Route  path='/contact'  element={<contact/>}/>

      </Routes>
    </div>
  )
}

export default App



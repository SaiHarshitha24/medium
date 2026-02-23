import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './auth/Login'
import Signup from './auth/Signup'

function App() {
    return (
        <div>
            <BrowserRouter>
            
                <Routes>
                   <Route path='/login' element={<Login/>}/> 
                   <Route path='/signup' element={<Signup/>}/> 
                </Routes>

            </BrowserRouter>
        </div>
    )
}

export default App

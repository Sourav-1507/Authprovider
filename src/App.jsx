import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './Component/ProtectedRoute'


function App() {
  
  return (
    <>
     
         <Routes>
           <Route path='*' element={<Login/>}/>

           <Route element={<ProtectedRoute/>}>
              <Route path='/dashboard' element={<Dashboard/>}/>
           </Route>
           
            <Route path="*" element={<Login />} />
         </Routes>
     
     
    </>
  )
}

export default App

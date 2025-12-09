
import './App.css'
import Login from './loginForm';
import Posts from './Posts'

import {BrowserRouter, Routes,Route, Navigate}  from 'react-router-dom';
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/posts' element={<Posts/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;

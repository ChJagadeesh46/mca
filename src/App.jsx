import './App.css';
import Home from './pages/Home';
import Login from './pages/login';
import Signup from './pages/Signup';
import Products from './pages/Products';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path='/' element={<Home />} />

        {/* Login */}
        <Route path='/login' element={<Login />} />

        {/* Signup */}
        <Route path='/signup' element={<Signup />} />

        {/* product */}
        <Route path='/product' element={<Products />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
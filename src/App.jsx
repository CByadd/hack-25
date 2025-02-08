import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Landing from './pages/landing';
import Login from './pages/login';
import Studentdashboard from './pages/studentdashboard';
import Teacherdashboard from './pages/teacherdashboard';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>

      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/student" element={<Studentdashboard/> }/>
        <Route path="/teacher" element={<Teacherdashboard/> }/>
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Landing from './pages/landing';
// import Login from './pages/login';
// import Studentdashboard from './pages/studentdashboard';
import Login from './pages/Login';
import QuizApp from './pages/QuizApp';
import Acheivment from './pages/Acheivment';
import Dashboard from './pages/Dashboard';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>

      <Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/student" element={<Studentdashboard/> }/> */}
       
        <Route path="/mcr" element={<QuizApp/> }/>
        <Route path="/ach" element={<Acheivment/> }/>
        <Route path="/dash" element={<Dashboard/> }/>
      </Routes>
    </Router>
  );
}

export default App;

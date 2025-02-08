import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Landing from './pages/landing';
import Login from './pages/login';
// import Studentdashboard from './pages/studentdashboard';
import Teacherdashboard from './pages/teacherdashboard';
import MCQs from './pages/MCQs';
import Mcqsr from './pages/Mcqsr';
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
        <Route path="/teacher" element={<Teacherdashboard/> }/>
        <Route path="/mcq" element={<MCQs/> }/>
        <Route path="/mcqsr" element={<Mcqsr/> }/>
        <Route path="/mcr" element={<QuizApp/> }/>
        <Route path="/acheivment" element={<Acheivment/> }/>
        <Route path="/dash" element={<Dashboard/> }/>
      </Routes>
    </Router>
  );
}

export default App;

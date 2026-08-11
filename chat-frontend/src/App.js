import './App.css';
import { Route, Routes } from "react-router-dom";
import Login from "./components/pages/Login"
import Register from './components/pages/Register';
import Chat from './components/pages/Chat';
function App() {
  return (
    <div>
     <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/chat' element={<Chat/>}/>
     </Routes>
    </div>
     
  );
}

export default App;

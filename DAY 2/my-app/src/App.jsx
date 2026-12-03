// import Navbar from "./component/Navbar.jsx";

// import UserContext from "./component/UserContext";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import ProfileSection from './pages/ProfileSection';
import Home from './pages/Home';
import Login from './pages/Login';
// import Profile from "./component/Profile";
// import Counter from "./component/Counter.jsx";
// import Effect from "./component/Effect.jsx";
// import Basic from "./component/Basic.jsx";
// import Form from "./component/Form.jsx";
// import FormComponent from "./component/FormComponent.jsx";
function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          //home page
          <Route path="/home" element={<Home />} />
          //attendance page
          <Route path="/attendance" element={<Attendance />} />
          //marks page
          <Route path="/marks" element={<Marks />} />
          //profile page
          <Route path="/profile" element={<ProfileSection />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
      

            {/* <Navbar username={username} /> */}

            {/* <Counter /> */}
            {/* <Effect /> */}
            {/* <Basic /> */}
            {/* <Form /> */}
            {/* <FormComponent /> */}
        </>
  );
}

export default App;
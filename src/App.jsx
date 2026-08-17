import { useState } from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";
import MainPage from "./components/MainPage";

import FloatingActions from "./components/FloatingActions";

// Pages
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import AttackPage from "./pages/AttackPage";
import UserDashboard from "./pages/UserDashboard";
import OSPage from "./pages/OSPage";



function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <>
      <Navbar
        openLogin={() => setShowLogin(true)}
        openSignup={() => setShowSignup(true)}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/signup" element={<Signup />} />
         <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/attack" element={<AttackPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/os" element={<OSPage />} />

      </Routes>

      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} />
      <SignupModal show={showSignup} onClose={() => setShowSignup(false)} />

      <Footer />
    </>
  );
}

export default App;
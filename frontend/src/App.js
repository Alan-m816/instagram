// import React from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

// import HomePage from "./components/HomePage.js"
// import Signup from "./components/Signup.js";
// import Login from "./components/Login.js";
// import ForgotPassword from "./components/ForgotPassword.js";
// import ResetPassword from "./components/ResetPassword.js";
// import PostCard from "./components/PostCard.js";
// import Stories from "./components/Stories.js";
// import Navbar from "./components/Navbar.js";


// export default function App() {
//   return (
//     <Router>
//       {/* <nav>
//         <Link to="/signup">Signup</Link> |{" "}
//         <Link to="/login">Login</Link> |{" "}
//         <Link to="/forgot-password">Forgot Password</Link> |{" "}
//         <Link to="/profile">Profile</Link>
//       </nav> */}
       
//       <Routes>
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login/>} />
//         <Route path="/homepage" element={<HomePage />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/reset-password" element={<ResetPassword />} />
//         <Route path="/navbar" element={<Navbar />} />
//         <Route path="/postcard" element={<PostCard />} />
//         <Route path="/stories" element={<Stories />} />
//       </Routes>
//     </Router>
//   );
// }


import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import HomePage from "./components/HomePage";
import Signup from "./components/Signup";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import PostCard from "./components/PostCard";
import Stories from "./components/Stories";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/postcard" element={<PostCard />} />
        <Route path="/stories" element={<Stories />} />

        {/* Catch all unmatched routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

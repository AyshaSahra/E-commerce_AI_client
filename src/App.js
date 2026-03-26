import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import SalesPage from "./pages/SalesPage";
import DealsPage from "./pages/DealsPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" replace />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/deals" element={<DealsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

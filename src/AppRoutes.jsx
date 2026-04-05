// src/AppRoutes.jsx
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
// ... your imports

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* ... other routes */}
      </Routes>
    </BrowserRouter>
  );
}
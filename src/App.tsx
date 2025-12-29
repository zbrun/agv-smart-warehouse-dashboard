import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DashboardPage } from './pages/DashboardPage';
import { FoamDataPage } from './pages/FoamDataPage';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/foam-data" element={<FoamDataPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
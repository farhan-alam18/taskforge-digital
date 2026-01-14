import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import MarkAssist from './pages/MarkAssist';
import AutoDev from './pages/AutoDev';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/markassist" element={<MarkAssist />} />
          <Route path="/autodev" element={<AutoDev />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
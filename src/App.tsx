/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          {/* Add more routes here as needed */}
          <Route path="tasks" element={<div className="text-white p-8">Tasks Page (Coming Soon)</div>} />
          <Route path="team" element={<div className="text-white p-8">Team Page (Coming Soon)</div>} />
          <Route path="settings" element={<div className="text-white p-8">Settings Page (Coming Soon)</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

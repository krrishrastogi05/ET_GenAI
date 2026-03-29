/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';
import Layout from './components/Layout';
import Welcome from './pages/Welcome';
import SmartProfiling from './pages/SmartProfiling';
import Dashboard from './pages/Dashboard';
import FinancialNavigator from './pages/FinancialNavigator';
import Marketplace from './pages/Marketplace';

export default function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Welcome />} />
            <Route path="profiling" element={<SmartProfiling />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="navigator" element={<FinancialNavigator />} />
            <Route path="marketplace" element={<Marketplace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProfileProvider>
  );
}

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ContractsDashboard } from './pages/ContractsDashboard';
import { Blueprints } from './pages/Blueprints';
import { CreateContract } from './pages/CreateContract';
import { ContractView } from './pages/ContractView';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
        {/* Simple Header */}
        <header className="bg-white border-b shadow-sm sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
              <span className="text-xl font-bold text-gray-800">Eurusys Contracts</span>
            </div>
            <nav className="text-sm font-medium text-gray-500">
              Assignment Solution
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/" element={<ContractsDashboard />} />
            <Route path="/blueprints" element={<Blueprints />} />
            <Route path="/create" element={<CreateContract />} />
            <Route path="/contracts/:id" element={<ContractView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;

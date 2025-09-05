import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AskQuestions from './pages/AskQuestions';
import ReportIssue from './pages/ReportIssue';
import Guidelines from './pages/Guidelines';
import Emergency from './pages/Emergency';
import Admin from './pages/Admin';
import { AuthProvider } from './contexts/AuthContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-orange-50">
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="ask" element={<AskQuestions />} />
                <Route path="report" element={<ReportIssue />} />
                <Route path="guidelines" element={<Guidelines />} />
                <Route path="emergency" element={<Emergency />} />
                <Route path="admin" element={<Admin />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
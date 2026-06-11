import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/layout/Layout';

// Auth
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';

// Pages
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Cases from './pages/Cases';
import Appointments from './pages/Appointments';
import Tasks from './pages/Tasks';
import TodoList from './pages/TodoList';
import HumanResource from './pages/HumanResource';
import Leave from './pages/Leave';
import { Contacts, Courts, OppositeLawyers, LobbyingList, HearingDates } from './pages/CRUDPages';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { fontFamily: 'Inter, sans-serif', borderRadius: '12px', fontSize: '14px', border: '1.5px solid rgba(30,27,75,0.1)', boxShadow: '0 4px 20px rgba(30,27,75,0.12)' },
            success: { iconTheme: { primary: '#1A1740', secondary: '#fff' } },
            error: { iconTheme: { primary: '#DC2626', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected */}
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />

            {/* Contacts */}
            <Route path="contacts" element={<Contacts />} />
            <Route path="contacts/add" element={<Contacts />} />

            {/* Clients */}
            <Route path="clients" element={<Clients />} />
            <Route path="clients/add" element={<Clients />} />

            {/* Cases */}
            <Route path="cases" element={<Cases />} />
            <Route path="cases/add" element={<Cases />} />

            {/* Opposite Lawyers */}
            <Route path="opposite-lawyers" element={<OppositeLawyers />} />

            {/* Lobbying */}
            <Route path="lobbying" element={<LobbyingList />} />

            {/* Hearing Dates */}
            <Route path="hearings" element={<HearingDates />} />

            {/* Courts */}
            <Route path="courts" element={<Courts />} />
            <Route path="courts/add" element={<Courts />} />

            {/* Appointments */}
            <Route path="appointments" element={<Appointments />} />

            {/* Tasks */}
            <Route path="tasks" element={<Tasks />} />
            <Route path="tasks/add" element={<Tasks />} />

            {/* Todo */}
            <Route path="todos" element={<TodoList />} />

            {/* HR */}
            <Route path="hr" element={<HumanResource />} />
            <Route path="hr/add" element={<HumanResource />} />

            {/* Leave */}
            <Route path="leaves" element={<Leave />} />
            <Route path="leaves/apply" element={<Leave />} />

            {/* Profile & Settings */}
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

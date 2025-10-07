import { AppProvider } from './contexts/AppContext';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import Dashboard from './components/dashboard/Dashboard';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Layout>
          <Dashboard />
        </Layout>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;


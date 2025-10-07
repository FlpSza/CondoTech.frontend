import { createContext, useState, useEffect } from 'react';
import tenantService from '../services/tenantService';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentTenant, setCurrentTenant] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState('light');

  // Carregar tenant atual ao iniciar
  useEffect(() => {
    const initializeTenant = async () => {
      try {
        const tenantId = tenantService.getCurrentTenant();
        if (tenantId) {
          const tenantData = await tenantService.getTenantDetails(tenantId);
          setCurrentTenant(tenantData);
        }
        
        // Carregar lista de tenants
        const tenantsList = await tenantService.listTenants();
        setTenants(tenantsList);
      } catch (error) {
        console.error('Erro ao inicializar tenant:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeTenant();
  }, []);

  // Alternar tenant
  const switchTenant = async (tenantId) => {
    try {
      setLoading(true);
      const tenantData = await tenantService.switchTenant(tenantId);
      setCurrentTenant(tenantData);
    } catch (error) {
      console.error('Erro ao trocar tenant:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const value = {
    currentTenant,
    tenants,
    loading,
    sidebarOpen,
    theme,
    switchTenant,
    toggleSidebar,
    toggleTheme
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};


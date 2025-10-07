// Constantes da aplicação
export const APP_NAME = 'CondoTech';
export const APP_VERSION = '1.0.0';

// API
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
export const API_TIMEOUT = 30000;

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'condotech_auth_token',
  USER_DATA: 'condotech_user_data',
  TENANT_ID: 'condotech_tenant_id',
  THEME: 'condotech_theme'
};

// Status
export const STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Tipos de usuário
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  RESIDENT: 'resident',
  DOORMAN: 'doorman'
};

// Tipos de despesa
export const EXPENSE_TYPES = {
  MAINTENANCE: 'maintenance',
  CLEANING: 'cleaning',
  SECURITY: 'security',
  UTILITIES: 'utilities',
  OTHER: 'other'
};

// Cores do tema
export const THEME_COLORS = {
  primary: '#4F46E5',
  secondary: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  success: '#10B981'
};

// Navegação
export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  RESIDENTS: '/residents',
  FINANCES: '/finances',
  MAINTENANCE: '/maintenance',
  ANNOUNCEMENTS: '/announcements',
  REPORTS: '/reports',
  SETTINGS: '/settings',
  LOGIN: '/login'
};


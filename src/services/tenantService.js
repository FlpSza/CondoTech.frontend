import api from './api';
import { STORAGE_KEYS } from '../utils/constants';

class TenantService {
  // Obter tenant atual
  getCurrentTenant() {
    const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID);
    return tenantId;
  }
  
  // Definir tenant atual
  setCurrentTenant(tenantId) {
    if (tenantId) {
      localStorage.setItem(STORAGE_KEYS.TENANT_ID, tenantId);
    } else {
      localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
    }
  }
  
  // Listar todos os tenants do usuário
  async listTenants() {
    try {
      const response = await api.get('/tenants');
      return response.data;
    } catch (error) {
      console.error('Erro ao listar tenants:', error);
      throw error;
    }
  }
  
  // Obter detalhes de um tenant específico
  async getTenantDetails(tenantId) {
    try {
      const response = await api.get(`/tenants/${tenantId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao obter detalhes do tenant:', error);
      throw error;
    }
  }
  
  // Criar novo tenant (para super admins)
  async createTenant(tenantData) {
    try {
      const response = await api.post('/tenants', tenantData);
      return response.data;
    } catch (error) {
      console.error('Erro ao criar tenant:', error);
      throw error;
    }
  }
  
  // Atualizar tenant
  async updateTenant(tenantId, tenantData) {
    try {
      const response = await api.put(`/tenants/${tenantId}`, tenantData);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar tenant:', error);
      throw error;
    }
  }
  
  // Deletar tenant
  async deleteTenant(tenantId) {
    try {
      const response = await api.delete(`/tenants/${tenantId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao deletar tenant:', error);
      throw error;
    }
  }
  
  // Alternar entre tenants
  async switchTenant(tenantId) {
    try {
      this.setCurrentTenant(tenantId);
      // Recarregar dados do novo tenant
      const tenantData = await this.getTenantDetails(tenantId);
      return tenantData;
    } catch (error) {
      console.error('Erro ao trocar tenant:', error);
      throw error;
    }
  }
  
  // Verificar se usuário tem acesso ao tenant
  async checkTenantAccess(tenantId) {
    try {
      const response = await api.get(`/tenants/${tenantId}/check-access`);
      return response.data.hasAccess;
    } catch (error) {
      console.error('Erro ao verificar acesso ao tenant:', error);
      return false;
    }
  }
  
  // Obter configurações do tenant
  async getTenantSettings(tenantId) {
    try {
      const response = await api.get(`/tenants/${tenantId}/settings`);
      return response.data;
    } catch (error) {
      console.error('Erro ao obter configurações do tenant:', error);
      throw error;
    }
  }
  
  // Atualizar configurações do tenant
  async updateTenantSettings(tenantId, settings) {
    try {
      const response = await api.put(`/tenants/${tenantId}/settings`, settings);
      return response.data;
    } catch (error) {
      console.error('Erro ao atualizar configurações do tenant:', error);
      throw error;
    }
  }
}

export default new TenantService();


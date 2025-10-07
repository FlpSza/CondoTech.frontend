import { Users, DollarSign, AlertTriangle, CheckCircle } from 'lucide-react';
import StatCard from './StatCard';
import Card from '../common/Card';
import { formatCurrency } from '../../utils/formatters';

const Dashboard = () => {
  // Dados de exemplo - em produção viriam de uma API
  const stats = [
    {
      title: 'Total de Moradores',
      value: '156',
      icon: Users,
      trend: 5,
      trendLabel: 'vs mês anterior',
      color: 'indigo'
    },
    {
      title: 'Receita Mensal',
      value: formatCurrency(45000),
      icon: DollarSign,
      trend: 12,
      trendLabel: 'vs mês anterior',
      color: 'green'
    },
    {
      title: 'Pendências',
      value: '8',
      icon: AlertTriangle,
      trend: -20,
      trendLabel: 'vs mês anterior',
      color: 'yellow'
    },
    {
      title: 'Tarefas Concluídas',
      value: '24',
      icon: CheckCircle,
      trend: 15,
      trendLabel: 'vs mês anterior',
      color: 'blue'
    }
  ];

  const recentActivities = [
    { id: 1, type: 'payment', description: 'Pagamento recebido - Apto 101', time: '2 horas atrás' },
    { id: 2, type: 'maintenance', description: 'Manutenção concluída - Elevador A', time: '5 horas atrás' },
    { id: 3, type: 'announcement', description: 'Novo comunicado publicado', time: '1 dia atrás' },
    { id: 4, type: 'resident', description: 'Novo morador cadastrado - Apto 305', time: '2 dias atrás' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Visão geral do condomínio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card title="Atividades Recentes">
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Ações Rápidas">
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <Users className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Novo Morador</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <DollarSign className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Lançamento</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <AlertTriangle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Chamado</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <CheckCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700">Comunicado</p>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;


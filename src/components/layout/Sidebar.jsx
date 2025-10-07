import { Home, Users, DollarSign, Wrench, Megaphone, FileText, Settings } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

const Sidebar = () => {
  const { sidebarOpen } = useApp();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Moradores', path: '/residents' },
    { icon: DollarSign, label: 'Financeiro', path: '/finances' },
    { icon: Wrench, label: 'Manutenção', path: '/maintenance' },
    { icon: Megaphone, label: 'Comunicados', path: '/announcements' },
    { icon: FileText, label: 'Relatórios', path: '/reports' },
    { icon: Settings, label: 'Configurações', path: '/settings' }
  ];

  return (
    <aside
      className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200
        transition-all duration-300 ease-in-out z-40
        ${sidebarOpen ? 'w-64' : 'w-20'}
      `}
    >
      <nav className="h-full overflow-y-auto py-4">
        <ul className="space-y-2 px-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={index}>
                <a
                  href={item.path}
                  className="flex items-center gap-3 px-3 py-2.5 text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors duration-200"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span
                    className={`
                      font-medium transition-opacity duration-300
                      ${sidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}
                    `}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;


# CondoTech

Sistema de gerenciamento de condomínios com suporte a multi-tenancy e PWA.

## Estrutura do Projeto

```
condotech/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── service-worker.js      # Service worker para PWA
│   └── icons/                 # Ícones do app (192x192, 512x512)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TopBar.jsx
│   │   │   └── Layout.jsx
│   │   ├── common/
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   └── Card.jsx
│   │   └── dashboard/
│   │       ├── StatCard.jsx
│   │       └── Dashboard.jsx
│   ├── contexts/
│   │   ├── AppContext.jsx     # Context atual
│   │   └── AuthContext.jsx    # Para autenticação futura
│   ├── hooks/
│   │   ├── useApp.js
│   │   └── useAuth.js
│   ├── services/
│   │   ├── api.js             # Axios/Fetch config
│   │   └── tenantService.js   # Multi-tenancy
│   ├── utils/
│   │   ├── formatters.js      # Formatação de valores
│   │   └── constants.js       # Constantes do app
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Funcionalidades

- ✅ Dashboard com estatísticas
- ✅ Layout responsivo com sidebar colapsável
- ✅ Sistema de autenticação (AuthContext)
- ✅ Multi-tenancy (suporte a múltiplos condomínios)
- ✅ PWA (Progressive Web App)
- ✅ Componentes reutilizáveis (Button, Card, Badge, etc)
- ✅ Utilitários de formatação
- ✅ Service Worker para cache offline

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

## Build

```bash
npm run build
```

## Tecnologias

- React 18
- Vite
- Tailwind CSS
- Axios
- Lucide Icons
- Context API
- Service Workers (PWA)

## Próximos Passos

- [ ] Implementar React Router
- [ ] Conectar com API backend
- [ ] Adicionar mais páginas (Moradores, Financeiro, etc)
- [ ] Implementar autenticação real
- [ ] Adicionar testes
- [ ] Melhorar PWA com notificações push


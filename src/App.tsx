import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart3,
  Building2,
  CalendarClock,
  ChevronDown,
  CircleDollarSign,
  Crosshair,
  Database,
  Filter,
  Gauge,
  LineChart,
  Map,
  MapPin,
  MessagesSquare,
  PhoneCall,
  Route,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import './styles.css';

type FunnelStatus =
  | 'Lead'
  | 'Contato feito'
  | 'Demonstração agendada'
  | 'Proposta enviada'
  | 'Fechado'
  | 'Perdido';

type Office = {
  name: string;
  cnpj: string;
  city: string;
  state: 'RN' | 'PB' | 'CE' | 'PE';
  neighborhood: string;
  clients: number;
  employees: number;
  system: 'Domínio' | 'Alterdata' | 'Fortes' | 'Questor' | 'Outro';
  contact: string;
  whatsapp: string;
  email: string;
  owner: string;
  size: 'Pequeno' | 'Médio' | 'Grande';
  niche: string;
  status: FunnelStatus;
  mrr: number;
  score: number;
  x: number;
  y: number;
};

const totals = [
  { state: 'RN', total: 994, market: 1.6, color: '#1d9a8a' },
  { state: 'PB', total: 1428, market: 2.2, color: '#2f6ee5' },
  { state: 'CE', total: 3143, market: 4.9, color: '#e0a025' },
  { state: 'PE', total: 2567, market: 4.1, color: '#cf4d45' },
];

const offices: Office[] = [
  {
    name: 'Atlas Contábil',
    cnpj: '12.345.678/0001-90',
    city: 'João Pessoa',
    state: 'PB',
    neighborhood: 'Manaíra',
    clients: 186,
    employees: 22,
    system: 'Domínio',
    contact: 'Marina Lopes',
    whatsapp: '(83) 98811-2040',
    email: 'marina@atlascontabil.com.br',
    owner: 'Marina Lopes',
    size: 'Grande',
    niche: 'Serviços e saúde',
    status: 'Proposta enviada',
    mrr: 4100,
    score: 92,
    x: 46,
    y: 49,
  },
  {
    name: 'RN Fiscal & Folha',
    cnpj: '23.456.789/0001-11',
    city: 'Natal',
    state: 'RN',
    neighborhood: 'Lagoa Nova',
    clients: 142,
    employees: 18,
    system: 'Alterdata',
    contact: 'Paulo Andrade',
    whatsapp: '(84) 99124-8801',
    email: 'paulo@rnfiscal.com.br',
    owner: 'Paulo Andrade',
    size: 'Médio',
    niche: 'Comércio varejista',
    status: 'Demonstração agendada',
    mrr: 3200,
    score: 88,
    x: 38,
    y: 40,
  },
  {
    name: 'Campina Business Contábil',
    cnpj: '34.567.890/0001-22',
    city: 'Campina Grande',
    state: 'PB',
    neighborhood: 'Centro',
    clients: 118,
    employees: 14,
    system: 'Questor',
    contact: 'Rafaela Nunes',
    whatsapp: '(83) 99620-1004',
    email: 'rafaela@campinabusiness.com.br',
    owner: 'Rafaela Nunes',
    size: 'Médio',
    niche: 'Simples Nacional',
    status: 'Contato feito',
    mrr: 2500,
    score: 80,
    x: 42,
    y: 54,
  },
  {
    name: 'Mossoró Prime Contabilidade',
    cnpj: '45.678.901/0001-33',
    city: 'Mossoró',
    state: 'RN',
    neighborhood: 'Nova Betânia',
    clients: 96,
    employees: 11,
    system: 'Fortes',
    contact: 'Ítalo Martins',
    whatsapp: '(84) 98113-5540',
    email: 'italo@mossoroprime.com.br',
    owner: 'Ítalo Martins',
    size: 'Médio',
    niche: 'Agronegócio e comércio',
    status: 'Lead',
    mrr: 2100,
    score: 74,
    x: 27,
    y: 37,
  },
  {
    name: 'Recife Gestão Fiscal',
    cnpj: '56.789.012/0001-44',
    city: 'Recife',
    state: 'PE',
    neighborhood: 'Boa Viagem',
    clients: 220,
    employees: 28,
    system: 'Domínio',
    contact: 'Luciana Ferraz',
    whatsapp: '(81) 98701-7743',
    email: 'luciana@recifegestao.com.br',
    owner: 'Luciana Ferraz',
    size: 'Grande',
    niche: 'Lucro presumido',
    status: 'Proposta enviada',
    mrr: 5600,
    score: 90,
    x: 52,
    y: 63,
  },
  {
    name: 'Fortaleza Contábil 360',
    cnpj: '67.890.123/0001-55',
    city: 'Fortaleza',
    state: 'CE',
    neighborhood: 'Aldeota',
    clients: 260,
    employees: 31,
    system: 'Fortes',
    contact: 'Bruno Cavalcante',
    whatsapp: '(85) 99914-3200',
    email: 'bruno@contabil360.com.br',
    owner: 'Bruno Cavalcante',
    size: 'Grande',
    niche: 'Serviços e indústria',
    status: 'Demonstração agendada',
    mrr: 6200,
    score: 87,
    x: 17,
    y: 23,
  },
  {
    name: 'Caruaru Escritório Integrado',
    cnpj: '78.901.234/0001-66',
    city: 'Caruaru',
    state: 'PE',
    neighborhood: 'Maurício de Nassau',
    clients: 108,
    employees: 13,
    system: 'Alterdata',
    contact: 'Sérgio Valença',
    whatsapp: '(81) 99108-3000',
    email: 'sergio@caruaruintegrado.com.br',
    owner: 'Sérgio Valença',
    size: 'Médio',
    niche: 'Comércio atacadista',
    status: 'Fechado',
    mrr: 2900,
    score: 83,
    x: 48,
    y: 70,
  },
  {
    name: 'Patos Soluções Contábeis',
    cnpj: '89.012.345/0001-77',
    city: 'Patos',
    state: 'PB',
    neighborhood: 'Belo Horizonte',
    clients: 74,
    employees: 8,
    system: 'Outro',
    contact: 'Fernanda Sá',
    whatsapp: '(83) 98832-9011',
    email: 'fernanda@patossolucoes.com.br',
    owner: 'Fernanda Sá',
    size: 'Pequeno',
    niche: 'MEI e Simples',
    status: 'Contato feito',
    mrr: 1500,
    score: 68,
    x: 35,
    y: 58,
  },
];

const cityRanking = [
  { city: 'João Pessoa', state: 'PB', score: 94, offices: 540, mrr: 184000 },
  { city: 'Natal', state: 'RN', score: 91, offices: 370, mrr: 129000 },
  { city: 'Campina Grande', state: 'PB', score: 86, offices: 285, mrr: 93000 },
  { city: 'Mossoró', state: 'RN', score: 78, offices: 145, mrr: 48000 },
  { city: 'Recife', state: 'PE', score: 76, offices: 850, mrr: 285000 },
  { city: 'Fortaleza', state: 'CE', score: 74, offices: 1250, mrr: 410000 },
];

const forecast = [
  { month: 'Jun', previsto: 42000, fechado: 18000 },
  { month: 'Jul', previsto: 68000, fechado: 26000 },
  { month: 'Ago', previsto: 91000, fechado: 39000 },
  { month: 'Set', previsto: 118000, fechado: 54000 },
  { month: 'Out', previsto: 143000, fechado: 71000 },
  { month: 'Nov', previsto: 171000, fechado: 93000 },
];

const funnel = [
  { name: 'Lead', value: 380, fill: '#2f6ee5' },
  { name: 'Contato feito', value: 212, fill: '#1d9a8a' },
  { name: 'Demo agendada', value: 96, fill: '#e0a025' },
  { name: 'Proposta', value: 41, fill: '#d8683a' },
  { name: 'Fechado', value: 14, fill: '#26945f' },
];

const competitors = [
  { name: 'Domínio', value: 38, color: '#2f6ee5' },
  { name: 'Alterdata', value: 24, color: '#1d9a8a' },
  { name: 'Fortes', value: 21, color: '#e0a025' },
  { name: 'Questor', value: 9, color: '#cf4d45' },
  { name: 'Outro', value: 8, color: '#6f7b8f' },
];

const stateLabels = {
  Todos: 'Todos os estados',
  RN: 'Rio Grande do Norte',
  PB: 'Paraíba',
  CE: 'Ceará',
  PE: 'Pernambuco',
};

function money(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

function App() {
  const [stateFilter, setStateFilter] = useState<'Todos' | Office['state']>('Todos');
  const [competitorFilter, setCompetitorFilter] = useState<'Todos' | Office['system']>('Todos');
  const [selectedOffice, setSelectedOffice] = useState<Office>(offices[0]);

  const filteredOffices = useMemo(() => {
    return offices.filter((office) => {
      const byState = stateFilter === 'Todos' || office.state === stateFilter;
      const byCompetitor = competitorFilter === 'Todos' || office.system === competitorFilter;
      return byState && byCompetitor;
    });
  }, [stateFilter, competitorFilter]);

  const filteredTotals = stateFilter === 'Todos' ? totals : totals.filter((item) => item.state === stateFilter);
  const totalOffices = filteredTotals.reduce((sum, item) => sum + item.total, 0);
  const weightedPipeline = filteredOffices.reduce((sum, office) => sum + office.mrr * (office.score / 100), 0);
  const expectedMrr = filteredOffices.reduce((sum, office) => sum + office.mrr, 0);
  const qualified = filteredOffices.filter((office) => office.score >= 70).length;
  const conversion = filteredOffices.length ? Math.round((filteredOffices.filter((office) => office.status === 'Fechado').length / filteredOffices.length) * 100) : 0;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <strong>SCI Growth</strong>
            <span>Command Center NE</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Navegação principal">
          {[
            [Gauge, 'Visão geral', true],
            [Map, 'Mapa comercial'],
            [Building2, 'Escritórios'],
            [Target, 'Funil'],
            [BarChart3, 'KPIs'],
            [ShieldCheck, 'Estratégia'],
            [Database, 'Automações'],
          ].map(([Icon, label, active]) => (
            <button className={active ? 'nav-item active' : 'nav-item'} key={String(label)}>
              {React.createElement(Icon as typeof Gauge, { size: 18 })}
              <span>{String(label)}</span>
            </button>
          ))}
        </nav>

        <section className="strategy-card">
          <Crosshair size={18} />
          <strong>Foco atual</strong>
          <span>Dominar RN e PB com prova social antes de avançar para Recife e Fortaleza.</span>
        </section>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <h1>Dashboard estratégico de prospecção contábil</h1>
            <p>Mercado endereçável, rotas comerciais, funil e previsão de MRR para a revenda SCI no Nordeste.</p>
          </div>

          <div className="toolbar">
            <label>
              <span>Estado</span>
              <select value={stateFilter} onChange={(event) => setStateFilter(event.target.value as typeof stateFilter)}>
                {Object.entries(stateLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </label>

            <label>
              <span>Concorrente</span>
              <select value={competitorFilter} onChange={(event) => setCompetitorFilter(event.target.value as typeof competitorFilter)}>
                {['Todos', 'Domínio', 'Alterdata', 'Fortes', 'Questor', 'Outro'].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} />
            </label>

            <button className="icon-button" aria-label="Filtrar">
              <Filter size={18} />
            </button>
          </div>
        </header>

        <section className="kpi-grid">
          <Kpi icon={<Building2 size={20} />} label="Escritórios no território" value={totalOffices.toLocaleString('pt-BR')} detail="Base CFC por UF" tone="blue" />
          <Kpi icon={<Users size={20} />} label="Leads qualificados" value={qualified.toString()} detail="Score acima de 70" tone="green" />
          <Kpi icon={<CircleDollarSign size={20} />} label="MRR previsto" value={money(expectedMrr)} detail={`Ponderado: ${money(weightedPipeline)}`} tone="amber" />
          <Kpi icon={<TrendingUp size={20} />} label="Conversão atual" value={`${conversion}%`} detail="Fechados / carteira filtrada" tone="red" />
        </section>

        <section className="main-grid">
          <article className="panel map-panel">
            <div className="panel-header">
              <div>
                <h2>Mapa comercial</h2>
                <p>Concentração, rotas e oportunidades por região.</p>
              </div>
              <button className="secondary-button">
                <Route size={16} />
                Otimizar rota
              </button>
            </div>

            <div className="map-canvas">
              <svg viewBox="0 0 100 100" role="img" aria-label="Mapa comercial simplificado RN PB CE PE">
                <path className="map-region ce" d="M8 14 L27 10 L36 24 L28 42 L13 44 L6 32 Z" />
                <path className="map-region rn" d="M25 31 L45 26 L51 38 L38 46 L27 41 Z" />
                <path className="map-region pb" d="M31 47 L52 41 L61 53 L46 64 L31 59 Z" />
                <path className="map-region pe" d="M40 62 L63 57 L75 66 L61 81 L39 76 Z" />
                <polyline className="route-line" points="38,40 46,49 42,54 35,58 48,70 52,63 17,23" />
                {filteredOffices.map((office) => (
                  <g key={office.name} className={selectedOffice.name === office.name ? 'office-point selected' : 'office-point'} onClick={() => setSelectedOffice(office)}>
                    <circle cx={office.x} cy={office.y} r={office.score / 15} />
                    <text x={office.x + 3} y={office.y - 2}>
                      {office.city}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="map-detail">
                <span className="status-dot" />
                <strong>{selectedOffice.city} · {selectedOffice.state}</strong>
                <p>{selectedOffice.name}</p>
                <div>
                  <span>Score {selectedOffice.score}</span>
                  <span>{money(selectedOffice.mrr)}/mês</span>
                </div>
              </div>
            </div>
          </article>

          <article className="panel ranking-panel">
            <div className="panel-header">
              <div>
                <h2>Ranking de cidades</h2>
                <p>Oportunidade comercial ponderada.</p>
              </div>
            </div>
            <div className="ranking-list">
              {cityRanking.map((city, index) => (
                <button className="ranking-row" key={city.city}>
                  <span className="rank">{index + 1}</span>
                  <span className="city-name">
                    <strong>{city.city}</strong>
                    <small>{city.state} · {city.offices} escritórios</small>
                  </span>
                  <span className="score-bar">
                    <i style={{ width: `${city.score}%` }} />
                  </span>
                  <span className="score">{city.score}</span>
                </button>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <h2>Funil comercial</h2>
                <p>Distribuição por etapa de venda.</p>
              </div>
            </div>
            <div className="funnel-stack">
              {funnel.map((item, index) => (
                <div className="funnel-row" key={item.name}>
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                  <i
                    style={{
                      width: `${Math.max(22, (item.value / funnel[0].value) * 100)}%`,
                      background: item.fill,
                      opacity: 1 - index * 0.08,
                    }}
                  />
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <h2>Mercado por estado</h2>
                <p>Organizações contábeis ativas.</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={248}>
              <BarChart data={totals} margin={{ top: 14, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7ebf2" />
                <XAxis dataKey="state" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => `${Number(value).toLocaleString('pt-BR')} escritórios`} />
                <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                  {totals.map((entry) => (
                    <Cell key={entry.state} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </article>

          <article className="panel wide-panel">
            <div className="panel-header">
              <div>
                <h2>Forecast de MRR</h2>
                <p>Previsão de fechamento versus receita fechada.</p>
              </div>
              <span className="panel-badge">
                <CalendarClock size={15} />
                Próximos 6 meses
              </span>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={forecast} margin={{ top: 10, right: 18, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="forecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2f6ee5" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2f6ee5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="closed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1d9a8a" stopOpacity={0.26} />
                    <stop offset="95%" stopColor="#1d9a8a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7ebf2" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${Number(value) / 1000}k`} />
                <Tooltip formatter={(value) => money(Number(value))} />
                <Area type="monotone" dataKey="previsto" stroke="#2f6ee5" strokeWidth={3} fill="url(#forecast)" />
                <Area type="monotone" dataKey="fechado" stroke="#1d9a8a" strokeWidth={3} fill="url(#closed)" />
              </AreaChart>
            </ResponsiveContainer>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <h2>Concorrência atual</h2>
                <p>Sistemas encontrados na prospecção.</p>
              </div>
            </div>
            <div className="competitor-wrap">
              <div className="donut-chart" />
              <div className="donut-center">
                <strong>100%</strong>
                <span>base mapeada</span>
              </div>
            </div>
            <div className="legend-list">
              {competitors.map((item) => (
                <span key={item.name}>
                  <i style={{ background: item.color }} />
                  {item.name}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="data-section panel">
          <div className="panel-header">
            <div>
              <h2>Base de escritórios</h2>
              <p>Estrutura comercial para CRM, qualificação, migração e follow-up.</p>
            </div>
            <div className="search-box">
              <Search size={16} />
              <input placeholder="Buscar escritório, cidade ou responsável" />
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Escritório</th>
                  <th>Cidade</th>
                  <th>Sistema</th>
                  <th>Porte</th>
                  <th>Clientes</th>
                  <th>Status</th>
                  <th>MRR</th>
                  <th>Contato</th>
                </tr>
              </thead>
              <tbody>
                {filteredOffices.map((office) => (
                  <tr key={office.cnpj} onClick={() => setSelectedOffice(office)}>
                    <td>
                      <strong>{office.name}</strong>
                      <small>{office.cnpj}</small>
                    </td>
                    <td>
                      {office.city}
                      <small>{office.neighborhood} · {office.state}</small>
                    </td>
                    <td>{office.system}</td>
                    <td>{office.size}</td>
                    <td>{office.clients}</td>
                    <td>
                      <span className={`status-chip ${office.status.toLowerCase().replaceAll(' ', '-')}`}>{office.status}</span>
                    </td>
                    <td>{money(office.mrr)}</td>
                    <td>
                      <span className="contact-line">
                        <PhoneCall size={14} />
                        {office.contact}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="playbook-grid">
          <Playbook icon={<MessagesSquare size={20} />} title="Cadência comercial" text="WhatsApp D0, ligação D1, e-mail técnico D3, convite para diagnóstico D5 e reativação D12." />
          <Playbook icon={<MapPin size={20} />} title="Entrada em cidades pequenas" text="Atacar líderes locais, criar case regional, vender migração assistida e escalar por indicação." />
          <Playbook icon={<LineChart size={20} />} title="Expansão regional" text="RN/PB para prova social, interior PE/CE como ponte e capitais com operação comercial madura." />
        </section>
      </section>
    </main>
  );
}

function Kpi({ icon, label, value, detail, tone }: { icon: React.ReactNode; label: string; value: string; detail: string; tone: string }) {
  return (
    <article className={`kpi-card ${tone}`}>
      <div className="kpi-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </article>
  );
}

function Playbook({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="playbook-card">
      <div>{icon}</div>
      <strong>{title}</strong>
      <p>{text}</p>
    </article>
  );
}

createRoot(document.getElementById('root')!).render(<App />);

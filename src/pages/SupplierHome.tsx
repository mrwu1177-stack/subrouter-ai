import { useState } from 'react';
import { 
  Zap, LayoutDashboard, Server, Cpu, DollarSign, Settings, Plus, 
  CheckCircle, TrendingUp, Users, Activity, Edit2, Trash2, Star, 
  Link as LinkIcon, ChevronDown, ChevronUp, LogOut, Menu, X,
  BarChart3, History, CreditCard, Home as HomeIcon
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Mock data
const stats = {
  totalRequests: 1256789,
  totalRevenue: 45678.50,
  activeChannels: 3,
  totalUsers: 234,
};

const channels = [
  { 
    id: 1, 
    name: 'OpenAI GPT-4', 
    type: 'openai',
    baseUrl: 'https://api.openai.com',
    status: 'active', 
    priority: 1,
    weight: 100,
    models: ['gpt-4', 'gpt-4-turbo'],
    requests: 456789, 
    revenue: 15234.50,
    successRate: '99.5%',
    isPinned: true,
  },
  { 
    id: 2, 
    name: 'Claude 3 API', 
    type: 'anthropic',
    baseUrl: 'https://api.anthropic.com',
    status: 'active', 
    priority: 2,
    weight: 80,
    models: ['claude-3-opus', 'claude-3-sonnet'],
    requests: 234567, 
    revenue: 8765.25,
    successRate: '98.9%',
    isPinned: true,
  },
  { 
    id: 3, 
    name: 'DeepSeek Chat', 
    type: 'deepseek',
    baseUrl: 'https://api.deepseek.com',
    status: 'pending', 
    priority: 3,
    weight: 60,
    models: ['deepseek-chat'],
    requests: 0, 
    revenue: 0,
    successRate: '-',
    isPinned: false,
  },
];

const models = [
  { id: 1, name: 'GPT-4 Turbo', status: 'active', requests: 256789, revenue: 8234.50, ratio: 15 },
  { id: 2, name: 'Claude 3 Opus', status: 'active', requests: 134567, revenue: 5432.25, ratio: 15 },
  { id: 3, name: 'GPT-3.5 Turbo', status: 'active', requests: 98765, revenue: 1234.80, ratio: 0.5 },
];

export default function SupplierHome() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedChannel, setExpandedChannel] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // 导航项
  const navItems = [
    { id: 'overview', label: '数据概览', icon: LayoutDashboard },
    { id: 'channels', label: '渠道管理', icon: Server },
    { id: 'models', label: '模型管理', icon: Cpu },
    { id: 'finance', label: '财务结算', icon: DollarSign },
    { id: 'settings', label: '系统设置', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* 左侧边栏 */}
      <aside className={`fixed left-0 top-0 bottom-0 bg-gray-800 border-r border-gray-700 transition-all duration-300 z-50 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-gray-700">
          {sidebarOpen ? (
            <div className="flex items-center">
              <Zap className="w-8 h-8 text-teal-500" />
              <span className="ml-2 text-lg font-bold text-white">供应商中心</span>
            </div>
          ) : (
            <Zap className="w-8 h-8 text-teal-500" />
          )}
        </div>

        {/* 主导航 */}
        <nav className="p-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-3 py-3 rounded-lg transition ${
                activeTab === item.id 
                  ? 'bg-teal-500/20 text-teal-400' 
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
              title={!sidebarOpen ? item.label : ''}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* 分隔线 */}
        <div className="mx-4 my-4 border-t border-gray-700" />

        {/* 底部操作 */}
        <div className="absolute bottom-0 left-0 right-0 p-2 border-t border-gray-700">
          {/* 返回用户端 */}
          <a
            href="/"
            className="w-full flex items-center px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition mb-1"
            title={!sidebarOpen ? '返回用户端' : ''}
          >
            <HomeIcon className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">返回用户端</span>}
          </a>

          {/* 退出 */}
          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-red-400 transition"
            title={!sidebarOpen ? '退出' : ''}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">退出登录</span>}
          </button>

          {/* 收起/展开按钮 */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center py-2 text-gray-500 hover:text-white mt-2"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* 主内容区 */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        {/* 顶部栏 */}
        <header className="h-16 bg-gray-900/95 backdrop-blur border-b border-gray-800 flex items-center justify-between px-6">
          <h1 className="text-xl font-bold text-white">
            {navItems.find(n => n.id === activeTab)?.label}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">AI Model Co.</span>
            <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
          </div>
        </header>

        {/* 内容区 */}
        <div className="p-6 h-[calc(100vh-64px)] overflow-y-auto">
          {/* 数据概览 */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 统计卡片 */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="总请求数" value={stats.totalRequests.toLocaleString()} icon={<Activity className="w-6 h-6 text-blue-500" />} />
                <StatCard title="总收入" value={`¥ ${stats.totalRevenue.toFixed(2)}`} icon={<DollarSign className="w-6 h-6 text-green-500" />} />
                <StatCard title="活跃渠道" value={String(stats.activeChannels)} icon={<Server className="w-6 h-6 text-purple-500" />} />
                <StatCard title="使用用户" value={String(stats.totalUsers)} icon={<Users className="w-6 h-6 text-orange-500" />} />
              </div>

              {/* 快捷操作 */}
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setActiveTab('channels')}
                  className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500/50 transition text-left"
                >
                  <Plus className="w-8 h-8 text-teal-500 mb-3" />
                  <p className="text-white font-medium">添加渠道</p>
                  <p className="text-sm text-gray-400">接入新的 AI 模型</p>
                </button>
                <button 
                  onClick={() => setActiveTab('finance')}
                  className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500/50 transition text-left"
                >
                  <DollarSign className="w-8 h-8 text-green-500 mb-3" />
                  <p className="text-white font-medium">申请提现</p>
                  <p className="text-sm text-gray-400">当前可提现 ¥12,456.80</p>
                </button>
              </div>

              {/* 最近动态 */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">最近动态</h3>
                <div className="space-y-3">
                  {[
                    { user: 'user@example.com', action: '调用了 GPT-4', time: '2分钟前', amount: 12.50 },
                    { user: 'dev@example.com', action: '调用了 Claude 3', time: '5分钟前', amount: 8.30 },
                    { user: 'test@example.com', action: '调用了 GPT-4', time: '10分钟前', amount: 15.20 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div>
                        <p className="text-white">{item.user}</p>
                        <p className="text-sm text-gray-400">{item.action} · {item.time}</p>
                      </div>
                      <span className="text-green-400 font-medium">+ ¥{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 渠道管理 */}
          {activeTab === 'channels' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">渠道列表</h2>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  添加渠道
                </button>
              </div>

              <div className="space-y-4">
                {channels.map((channel) => (
                  <div key={channel.id} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                    <div 
                      className="p-6 flex items-center justify-between cursor-pointer hover:bg-gray-750"
                      onClick={() => setExpandedChannel(expandedChannel === channel.id ? null : channel.id)}
                    >
                      <div className="flex items-center">
                        {channel.isPinned && <Star className="w-5 h-5 text-yellow-500 mr-3 fill-current" />}
                        <div>
                          <h3 className="text-lg font-semibold text-white">{channel.name}</h3>
                          <p className="text-sm text-gray-400">{channel.baseUrl}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          channel.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                        }`}>
                          {channel.status === 'active' ? '正常' : '审核中'}
                        </span>
                        <span className="text-gray-400">权重: {channel.weight}</span>
                        <span className="text-teal-400">¥ {channel.revenue.toFixed(2)}</span>
                        {expandedChannel === channel.id ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>

                    {expandedChannel === channel.id && (
                      <div className="px-6 pb-6 border-t border-gray-700">
                        <div className="grid grid-cols-3 gap-4 mt-4 mb-4">
                          <div className="p-3 bg-gray-900 rounded-lg text-center">
                            <p className="text-2xl font-bold text-white">{channel.requests.toLocaleString()}</p>
                            <p className="text-xs text-gray-400">请求数</p>
                          </div>
                          <div className="p-3 bg-gray-900 rounded-lg text-center">
                            <p className="text-2xl font-bold text-white">{channel.successRate}</p>
                            <p className="text-xs text-gray-400">成功率</p>
                          </div>
                          <div className="p-3 bg-gray-900 rounded-lg text-center">
                            <p className="text-2xl font-bold text-teal-400">¥ {channel.revenue.toFixed(2)}</p>
                            <p className="text-xs text-gray-400">收入</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <button className="flex items-center px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition">
                            <Edit2 className="w-4 h-4 mr-2" />
                            编辑
                          </button>
                          <button className="flex items-center px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition">
                            <LinkIcon className="w-4 h-4 mr-2" />
                            测试连接
                          </button>
                          <button className="flex items-center px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm transition">
                            <Trash2 className="w-4 h-4 mr-2" />
                            删除
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 模型管理 */}
          {activeTab === 'models' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">模型列表</h2>
                <button className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  <Plus className="w-5 h-5 mr-2" />
                  添加模型
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {models.map((model) => (
                  <div key={model.id} className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">{model.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        model.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'
                      }`}>
                        {model.status === 'active' ? '已上线' : '已下架'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-2 bg-gray-900 rounded text-center">
                        <p className="text-lg font-bold text-white">{model.requests.toLocaleString()}</p>
                        <p className="text-xs text-gray-400">请求</p>
                      </div>
                      <div className="p-2 bg-gray-900 rounded text-center">
                        <p className="text-lg font-bold text-teal-400">¥{model.revenue.toFixed(0)}</p>
                        <p className="text-xs text-gray-400">收入</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">倍率: {model.ratio}x</span>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-white">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-yellow-400">
                          <Star className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 财务结算 */}
          {activeTab === 'finance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-xl border border-teal-500/30 p-6">
                  <p className="text-gray-400 mb-2">可提现金额</p>
                  <p className="text-4xl font-bold text-white">¥ 12,456.80</p>
                  <button className="mt-4 w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                    申请提现
                  </button>
                </div>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-400 mb-2">本月收入</p>
                  <p className="text-4xl font-bold text-green-400">¥ 8,234.50</p>
                  <p className="mt-2 text-sm text-gray-400">较上月 +15.3%</p>
                </div>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-400 mb-2">结算周期</p>
                  <p className="text-4xl font-bold text-white">T+7</p>
                  <p className="mt-2 text-sm text-gray-400">申请后7天到账</p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">结算记录</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div>
                      <p className="text-white font-medium">结算 #202403001</p>
                      <p className="text-sm text-gray-400">2026-03-01 · 银行卡 ****1234</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">¥ 5,678.00</p>
                      <span className="text-xs text-green-400">已完成</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 系统设置 */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">API 配置</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">API 基础 URL</label>
                    <input
                      type="url"
                      defaultValue="https://api.yourcompany.com/v1"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">回调 URL</label>
                    <input
                      type="url"
                      placeholder="https://your-domain.com/callback"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">结算账户</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">银行账户</label>
                    <input
                      type="text"
                      defaultValue="**** **** **** 1234"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">开户行</label>
                    <input
                      type="text"
                      defaultValue="中国工商银行"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 添加渠道弹窗 */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-gray-800 rounded-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">添加渠道</h2>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">渠道名称</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white" placeholder="如：OpenAI GPT-4" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">API 地址</label>
                <input type="url" className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white" placeholder="https://api.openai.com/v1" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">API Key</label>
                <input type="password" className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white" placeholder="sk-..." />
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition"
              >
                提交审核
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
        {icon}
      </div>
    </div>
  );
}

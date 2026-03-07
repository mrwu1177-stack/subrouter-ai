import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Cpu, 
  DollarSign, 
  Settings, 
  LogOut,
  Plus,
  CheckCircle,
  TrendingUp,
  Users,
  Activity,
  Server,
  Edit2,
  Trash2,
  Power,
  Star,
  Link as LinkIcon,
  BarChart3
} from 'lucide-react';

export default function SupplierDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Mock data
  const stats = {
    totalRequests: 1256789,
    totalRevenue: 45678.50,
    activeChannels: 3,
    totalUsers: 234,
  };

  // Channels (融合供应商 = 渠道)
  const channels = [
    { 
      id: 1, 
      name: 'OpenAI GPT-4', 
      type: 'openai',
      baseUrl: 'https://api.openai.com',
      status: 'active', 
      priority: 1,
      weight: 100,
      models: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
      requests: 456789, 
      revenue: 15234.50,
      successRate: '99.5%',
      isPinned: true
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
      isPinned: true
    },
    { 
      id: 3, 
      name: 'DeepSeek Chat', 
      type: 'deepseek',
      baseUrl: 'https://api.deepseek.com',
      status: 'active', 
      priority: 3,
      weight: 60,
      models: ['deepseek-chat', 'deepseek-coder'],
      requests: 156789, 
      revenue: 2345.80,
      successRate: '99.1%',
      isPinned: false
    },
    { 
      id: 4, 
      name: 'Gemini Pro', 
      type: 'google',
      baseUrl: 'https://generativelanguage.googleapis.com',
      status: 'pending', 
      priority: 4,
      weight: 50,
      models: ['gemini-pro', 'gemini-ultra'],
      requests: 0, 
      revenue: 0,
      successRate: '-',
      isPinned: false
    },
  ];

  // Models with management
  const models = [
    { id: 1, name: 'GPT-4 Turbo', channel: 'OpenAI', status: 'active', requests: 256789, revenue: 8234.50, isPinned: true, ratio: 15 },
    { id: 2, name: 'Claude 3 Opus', channel: 'Anthropic', status: 'active', requests: 134567, revenue: 5432.25, isPinned: true, ratio: 15 },
    { id: 3, name: 'GPT-3.5 Turbo', channel: 'OpenAI', status: 'active', requests: 98765, revenue: 1234.80, isPinned: false, ratio: 0.5 },
    { id: 4, name: 'DeepSeek Coder', channel: 'DeepSeek', status: 'active', requests: 56789, revenue: 890.50, isPinned: false, ratio: 0.1 },
  ];

  const recentTransactions = [
    { id: 1, user: 'user@example.com', model: 'GPT-4 Turbo', amount: 12.50, time: '2分钟前' },
    { id: 2, user: 'test@example.com', model: 'Claude 3', amount: 8.30, time: '5分钟前' },
    { id: 3, user: 'dev@example.com', model: 'GPT-4 Turbo', amount: 15.20, time: '10分钟前' },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center mr-3">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">供应商中心</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">AI Model Co.</span>
              <button 
                onClick={() => navigate('/')}
                className="p-2 text-gray-400 hover:text-white"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 border-r border-gray-700 min-h-screen">
          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                activeTab === 'overview' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              <LayoutDashboard className="w-5 h-5 mr-3" />
              数据概览
            </button>
            <button
              onClick={() => setActiveTab('channels')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                activeTab === 'channels' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Server className="w-5 h-5 mr-3" />
              渠道管理
            </button>
            <button
              onClick={() => setActiveTab('models')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                activeTab === 'models' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Cpu className="w-5 h-5 mr-3" />
              模型管理
            </button>
            <button
              onClick={() => setActiveTab('finance')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                activeTab === 'finance' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              <DollarSign className="w-5 h-5 mr-3" />
              财务结算
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                activeTab === 'settings' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Settings className="w-5 h-5 mr-3" />
              设置
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-white">数据概览</h1>
              
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="总请求数" value={stats.totalRequests.toLocaleString()} icon={<Activity className="w-6 h-6 text-blue-500" />} />
                <StatCard title="总收入" value={`¥ ${stats.totalRevenue.toFixed(2)}`} icon={<DollarSign className="w-6 h-6 text-green-500" />} />
                <StatCard title="活跃渠道" value={String(stats.activeChannels)} icon={<Server className="w-6 h-6 text-purple-500" />} />
                <StatCard title="使用用户" value={String(stats.totalUsers)} icon={<Users className="w-6 h-6 text-orange-500" />} />
              </div>

              {/* Recent Transactions */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">最近交易</h3>
                <div className="space-y-3">
                  {recentTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                      <div>
                        <p className="text-white font-medium">{tx.user}</p>
                        <p className="text-sm text-gray-400">{tx.model} · {tx.time}</p>
                      </div>
                      <span className="text-green-400 font-medium">+ ¥{tx.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'channels' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">渠道管理</h1>
                <button className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  <Plus className="w-5 h-5 mr-2" />
                  添加渠道
                </button>
              </div>

              {/* Channels Table */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-900">
                    <tr className="text-left text-sm text-gray-400">
                      <th className="px-6 py-4">渠道名称</th>
                      <th className="px-6 py-4">状态</th>
                      <th className="px-6 py-4">权重</th>
                      <th className="px-6 py-4">成功率</th>
                      <th className="px-6 py-4">请求数</th>
                      <th className="px-6 py-4">收入</th>
                      <th className="px-6 py-4">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {channels.map((channel) => (
                      <tr key={channel.id} className="text-sm hover:bg-gray-700/50">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {channel.isPinned && <Star className="w-4 h-4 text-yellow-500 mr-2 fill-current" />}
                            <div>
                              <p className="text-white font-medium">{channel.name}</p>
                              <p className="text-xs text-gray-500">{channel.baseUrl}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                            channel.status === 'active' 
                              ? 'bg-green-500/10 text-green-400' 
                              : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {channel.status === 'active' ? (
                              <><CheckCircle className="w-3 h-3 mr-1" /> 正常</>
                            ) : (
                              '审核中'
                            )}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-300">{channel.weight}</td>
                        <td className="px-6 py-4 text-gray-300">{channel.successRate}</td>
                        <td className="px-6 py-4 text-gray-300">{channel.requests.toLocaleString()}</td>
                        <td className="px-6 py-4 text-teal-400">¥ {channel.revenue.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <button className="text-teal-400 hover:text-teal-300 mr-3">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="text-red-400 hover:text-red-300">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Channel Test */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">渠道测试</h3>
                <div className="flex items-center space-x-4">
                  <select className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-700 text-white">
                    <option>选择渠道</option>
                    {channels.map(c => <option key={c.id}>{c.name}</option>)}
                  </select>
                  <button className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition flex items-center">
                    <LinkIcon className="w-4 h-4 mr-2" />
                    测试连接
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'models' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">模型管理</h1>
                <button className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  <Plus className="w-5 h-5 mr-2" />
                  添加模型
                </button>
              </div>

              {/* Models Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {models.map((model) => (
                  <div key={model.id} className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        {model.isPinned && <Star className="w-5 h-5 text-yellow-500 mr-2 fill-current" />}
                        <div>
                          <h3 className="text-lg font-semibold text-white">{model.name}</h3>
                          <p className="text-sm text-gray-400">{model.channel}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        model.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'
                      }`}>
                        {model.status === 'active' ? '已上线' : '已下架'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-900 rounded-lg">
                        <p className="text-xs text-gray-400">请求数</p>
                        <p className="text-lg font-semibold text-white">{model.requests.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-gray-900 rounded-lg">
                        <p className="text-xs text-gray-400">收入</p>
                        <p className="text-lg font-semibold text-teal-400">¥{model.revenue.toFixed(0)}</p>
                      </div>
                      <div className="text-center p-3 bg-gray-900 rounded-lg">
                        <p className="text-xs text-gray-400">倍率</p>
                        <p className="text-lg font-semibold text-white">{model.ratio}x</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-yellow-400" title={model.isPinned ? '取消置顶' : '置顶'}>
                          <Star className={`w-5 h-5 ${model.isPinned ? 'fill-current text-yellow-500' : ''}`} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-white" title="编辑">
                          <Edit2 className="w-5 h-5" />
                        </button>
                      </div>
                      <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition">
                        查看详情
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Model Stats */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">模型使用趋势</h3>
                <div className="h-64 flex items-center justify-center bg-gray-900 rounded-lg">
                  <BarChart3 className="w-12 h-12 text-gray-600" />
                  <span className="ml-4 text-gray-500">图表数据加载中...</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'finance' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-white">财务结算</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-400 mb-2">可提现金额</p>
                  <p className="text-3xl font-bold text-white">¥ 12,456.80</p>
                  <button className="mt-4 w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                    申请提现
                  </button>
                </div>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-400 mb-2">本月收入</p>
                  <p className="text-3xl font-bold text-green-400">¥ 8,234.50</p>
                  <p className="mt-2 text-sm text-gray-400">较上月 +15.3%</p>
                </div>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <p className="text-gray-400 mb-2">结算周期</p>
                  <p className="text-3xl font-bold text-white">T+7</p>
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

          {activeTab === 'settings' && (
            <div className="space-y-8">
              <h1 className="text-2xl font-bold text-white">设置</h1>
              
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">API 配置</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">API 基础 URL</label>
                    <input
                      type="url"
                      value="https://api.yourcompany.com/v1"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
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

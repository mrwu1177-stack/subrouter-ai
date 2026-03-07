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
  XCircle,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';

export default function SupplierDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Mock data
  const stats = {
    totalRequests: 1256789,
    totalRevenue: 45678.50,
    activeModels: 8,
    totalUsers: 234,
  };

  const models = [
    { id: 1, name: 'GPT-4 Turbo', status: 'active', requests: 456789, revenue: 15234.50 },
    { id: 2, name: 'Claude 3 Opus', status: 'active', requests: 234567, revenue: 8765.25 },
    { id: 3, name: 'Gemini Pro', status: 'pending', requests: 0, revenue: 0 },
    { id: 4, name: 'DeepSeek Coder', status: 'active', requests: 156789, revenue: 2345.80 },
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
                <StatCard title="活跃模型" value={String(stats.activeModels)} icon={<Cpu className="w-6 h-6 text-purple-500" />} />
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

          {activeTab === 'models' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">模型管理</h1>
                <button className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  <Plus className="w-5 h-5 mr-2" />
                  添加模型
                </button>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-900">
                    <tr className="text-left text-sm text-gray-400">
                      <th className="px-6 py-4">模型名称</th>
                      <th className="px-6 py-4">状态</th>
                      <th className="px-6 py-4">请求数</th>
                      <th className="px-6 py-4">收入</th>
                      <th className="px-6 py-4">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {models.map((model) => (
                      <tr key={model.id} className="text-sm">
                        <td className="px-6 py-4 text-white font-medium">{model.name}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                            model.status === 'active' 
                              ? 'bg-green-500/10 text-green-400' 
                              : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {model.status === 'active' ? (
                              <><CheckCircle className="w-3 h-3 mr-1" /> 已上线</>
                            ) : (
                              <><TrendingUp className="w-3 h-3 mr-1" /> 审核中</>
                            )}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-300">{model.requests.toLocaleString()}</td>
                        <td className="px-6 py-4 text-teal-400">¥ {model.revenue.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <button className="text-teal-400 hover:text-teal-300 mr-3">编辑</button>
                          <button className="text-red-400 hover:text-red-300">删除</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div>
                      <p className="text-white font-medium">结算 #202402001</p>
                      <p className="text-sm text-gray-400">2026-02-01 · 银行卡 ****1234</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">¥ 4,890.50</p>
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
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">API Key</label>
                    <div className="flex">
                      <input
                        type="password"
                        value="sk-xxxxxxxxxxxxxxxx"
                        className="flex-1 px-4 py-3 rounded-l-lg bg-gray-900 border border-gray-700 text-white"
                        readOnly
                      />
                      <button className="px-4 py-3 bg-gray-700 border border-l-0 border-gray-700 rounded-r-lg text-gray-300 hover:text-white">
                        显示
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">结算账户</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">银行账户</label>
                    <input
                      type="text"
                      value="**** **** **** 1234"
                      className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">开户行</label>
                    <input
                      type="text"
                      value="中国工商银行"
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

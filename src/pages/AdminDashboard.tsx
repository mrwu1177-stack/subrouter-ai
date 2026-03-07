import { useState } from 'react';
import { 
  LayoutDashboard, Users, Server, Cpu, DollarSign, Settings, 
  Search, Filter, MoreVertical, Edit2, Trash2, Plus, CheckCircle, 
  XCircle, Eye, Key, TrendingUp, CreditCard, BarChart3,
  ChevronLeft, ChevronRight, Menu, X, LogOut, User
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Mock data
const mockUsers = [
  { id: 1, username: 'user001', email: 'user001@example.com', balance: 234.50, totalSpent: 1234.50, status: 'active', createdAt: '2026-01-15', lastLogin: '2026-03-07' },
  { id: 2, username: 'dev_test', email: 'dev@test.com', balance: 56.00, totalSpent: 567.80, status: 'active', createdAt: '2026-02-01', lastLogin: '2026-03-06' },
  { id: 3, username: 'ai_enthusiast', email: 'ai@example.com', balance: 0, totalSpent: 89.00, status: 'inactive', createdAt: '2026-02-20', lastLogin: '2026-02-25' },
];

const mockSuppliers = [
  { id: 1, username: 'supplier_openai', company: 'OpenAI代理', email: 'contact@openai-proxy.com', balance: 15234.50, totalEarned: 45234.50, commissionRate: 15, status: 'active', channels: 3, models: 8, createdAt: '2026-01-01' },
  { id: 2, username: 'supplier_claude', company: 'Anthropic中国', email: 'biz@anthropic-cn.com', balance: 8765.25, totalEarned: 28765.25, commissionRate: 15, status: 'active', channels: 2, models: 4, createdAt: '2026-01-10' },
  { id: 3, username: 'supplier_deepseek', company: 'DeepSeek', email: 'api@deepseek.com', balance: 2345.80, totalEarned: 12345.80, commissionRate: 12, status: 'pending', channels: 1, models: 2, createdAt: '2026-03-01' },
];

const mockModels = [
  { id: 1, name: 'GPT-4 Turbo', supplier: 'OpenAI代理', channel: 'OpenAI GPT-4', inputPrice: 0.03, outputPrice: 0.06, status: 'active', isPinned: true, calls: 456789, revenue: 15234.50 },
  { id: 2, name: 'Claude 3 Opus', supplier: 'Anthropic中国', channel: 'Claude 3 API', inputPrice: 0.15, outputPrice: 0.75, status: 'active', isPinned: true, calls: 234567, revenue: 8765.25 },
  { id: 3, name: 'MiniMax-M2.5', supplier: 'MiniMax官方', channel: 'MiniMax Channel', inputPrice: 0.008, outputPrice: 0.016, status: 'pending', isPinned: false, calls: 0, revenue: 0 },
];

const mockTransactions = [
  { id: 1, user: 'user001', type: '充值', amount: 100, method: '支付宝', status: 'success', createdAt: '2026-03-07 14:30:00' },
  { id: 2, user: 'dev_test', type: 'API调用', amount: -12.50, method: '-', status: 'success', createdAt: '2026-03-07 14:25:00' },
  { id: 3, user: 'user001', type: 'API调用', amount: -8.30, method: '-', status: 'success', createdAt: '2026-03-07 14:20:00' },
];

const mockWithdrawals = [
  { id: 1, supplier: 'OpenAI代理', amount: 5000, status: 'pending', createdAt: '2026-03-07' },
  { id: 2, supplier: 'Anthropic中国', amount: 3000, status: 'completed', createdAt: '2026-03-01', processedAt: '2026-03-02' },
];

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  // 统计数据
  const stats = {
    totalUsers: 1234,
    totalSuppliers: 15,
    totalModels: 28,
    todayRevenue: 3456.78,
    todayCalls: 56789,
    pendingWithdrawals: 3,
  };

  const navItems = [
    { id: 'overview', label: '数据概览', icon: LayoutDashboard },
    { id: 'users', label: '用户管理', icon: Users },
    { id: 'suppliers', label: '供应商管理', icon: Server },
    { id: 'models', label: '模型管理', icon: Cpu },
    { id: 'finance', label: '财务管理', icon: DollarSign },
    { id: 'settings', label: '系统设置', icon: Settings },
  ];

  const openModal = (type: string, item: any = null) => {
    setModalType(type);
    setSelectedItem(item);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* 左侧边栏 */}
      <aside className={`fixed left-0 top-0 bottom-0 bg-gray-800 border-r border-gray-700 transition-all duration-300 z-50 ${sidebarOpen ? 'w-64' : 'w-16'}`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-gray-700">
          {sidebarOpen ? (
            <div className="flex items-center">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="ml-2 text-lg font-bold text-white">Admin</span>
            </div>
          ) : (
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
          )}
        </div>

        {/* 导航 */}
        <nav className="p-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-3 py-3 rounded-lg transition ${
                activeTab === item.id 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
              title={!sidebarOpen ? item.label : ''}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* 底部 */}
        <div className="absolute bottom-0 left-0 right-0 p-2 border-t border-gray-700">
          <button
            onClick={logout}
            className="w-full flex items-center px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-red-400 transition"
            title={!sidebarOpen ? '退出' : ''}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">退出登录</span>}
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center py-2 text-gray-500 hover:text-white mt-2"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </aside>

      {/* 主内容 */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
        {/* 顶部栏 */}
        <header className="h-16 bg-gray-900/95 backdrop-blur border-b border-gray-800 flex items-center justify-between px-6">
          <h1 className="text-xl font-bold text-white">
            {navItems.find(n => n.id === activeTab)?.label}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-400">
              <User className="w-5 h-5 mr-2" />
              <span>平台管理员</span>
            </div>
          </div>
        </header>

        {/* 内容区 */}
        <div className="p-6">
          {/* 数据概览 */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 统计卡片 */}
              <div className="grid grid-cols-3 gap-6">
                <StatCard title="总用户数" value={stats.totalUsers.toString()} trend="+12%" icon={<Users className="w-6 h-6 text-blue-500" />} />
                <StatCard title="总供应商" value={stats.totalSuppliers.toString()} trend="+2" icon={<Server className="w-6 h-6 text-green-500" />} />
                <StatCard title="总模型数" value={stats.totalModels.toString()} trend="+5" icon={<Cpu className="w-6 h-6 text-purple-500" />} />
                <StatCard title="今日收入" value={`¥${stats.todayRevenue}`} trend="+8%" icon={<DollarSign className="w-6 h-6 text-yellow-500" />} />
                <StatCard title="今日调用" value={stats.todayCalls.toLocaleString()} trend="+15%" icon={<TrendingUp className="w-6 h-6 text-teal-500" />} />
                <StatCard title="待处理提现" value={stats.pendingWithdrawals.toString()} trend="需处理" icon={<CreditCard className="w-6 h-6 text-red-500" />} />
              </div>

              {/* 快速操作 */}
              <div className="grid grid-cols-3 gap-4">
                <button onClick={() => openModal('createSupplier')} className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500/50 transition text-left">
                  <Plus className="w-8 h-8 text-teal-500 mb-3" />
                  <p className="text-white font-medium">创建供应商</p>
                  <p className="text-sm text-gray-400">生成供应商账号</p>
                </button>
                <button onClick={() => setActiveTab('models')} className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500/50 transition text-left">
                  <CheckCircle className="w-8 h-8 text-yellow-500 mb-3" />
                  <p className="text-white font-medium">审核模型</p>
                  <p className="text-sm text-gray-400">{mockModels.filter(m => m.status === 'pending').length} 个待审核</p>
                </button>
                <button onClick={() => setActiveTab('finance')} className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-teal-500/50 transition text-left">
                  <BarChart3 className="w-8 h-8 text-blue-500 mb-3" />
                  <p className="text-white font-medium">财务报表</p>
                  <p className="text-sm text-gray-400">查看详细数据</p>
                </button>
              </div>
            </div>
          )}

          {/* 用户管理 */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="搜索用户..."
                      className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white w-64"
                    />
                  </div>
                  <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white">
                    <option>全部状态</option>
                    <option>正常</option>
                    <option>禁用</option>
                  </select>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-900">
                    <tr className="text-left text-sm text-gray-400">
                      <th className="px-6 py-4">用户</th>
                      <th className="px-6 py-4">余额</th>
                      <th className="px-6 py-4">总消费</th>
                      <th className="px-6 py-4">状态</th>
                      <th className="px-6 py-4">注册时间</th>
                      <th className="px-6 py-4">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-white font-medium">{user.username}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-teal-400">¥{user.balance}</td>
                        <td className="px-6 py-4 text-gray-300">¥{user.totalSpent}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            user.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {user.status === 'active' ? '正常' : '禁用'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">{user.createdAt}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button onClick={() => openModal('viewUser', user)} className="p-1 text-gray-400 hover:text-white">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-white">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-red-400">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 供应商管理 */}
          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="text" 
                      placeholder="搜索供应商..."
                      className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white w-64"
                    />
                  </div>
                  <button 
                    onClick={() => openModal('createSupplier')}
                    className="flex items-center px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    创建供应商
                  </button>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-900">
                    <tr className="text-left text-sm text-gray-400">
                      <th className="px-6 py-4">供应商</th>
                      <th className="px-6 py-4">分成比例</th>
                      <th className="px-6 py-4">余额</th>
                      <th className="px-6 py-4">总收入</th>
                      <th className="px-6 py-4">渠道/模型</th>
                      <th className="px-6 py-4">状态</th>
                      <th className="px-6 py-4">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {mockSuppliers.map((supplier) => (
                      <tr key={supplier.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-white font-medium">{supplier.company}</p>
                            <p className="text-sm text-gray-500">{supplier.username}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-teal-400">{supplier.commissionRate}%</span>
                        </td>
                        <td className="px-6 py-4 text-teal-400">¥{supplier.balance}</td>
                        <td className="px-6 py-4 text-gray-300">¥{supplier.totalEarned}</td>
                        <td className="px-6 py-4 text-gray-300">{supplier.channels} / {supplier.models}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            supplier.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {supplier.status === 'active' ? '正常' : '审核中'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button onClick={() => openModal('viewSupplier', supplier)} className="p-1 text-gray-400 hover:text-white">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button onClick={() => openModal('editCommission', supplier)} className="p-1 text-gray-400 hover:text-white">
                              <DollarSign className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-red-400">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 模型管理 */}
          {activeTab === 'models' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">模型列表</h2>
                <div className="flex items-center space-x-4">
                  <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white">
                    <option>全部状态</option>
                    <option>待审核</option>
                    <option>已通过</option>
                  </select>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-900">
                    <tr className="text-left text-sm text-gray-400">
                      <th className="px-6 py-4">模型</th>
                      <th className="px-6 py-4">供应商</th>
                      <th className="px-6 py-4">输入/输出价格</th>
                      <th className="px-6 py-4">调用/收入</th>
                      <th className="px-6 py-4">状态</th>
                      <th className="px-6 py-4">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {mockModels.map((model) => (
                      <tr key={model.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {model.isPinned && <span className="mr-2 text-yellow-500">★</span>}
                            <span className="text-white font-medium">{model.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-400">{model.supplier}</td>
                        <td className="px-6 py-4">
                          <span className="text-teal-400">¥{model.inputPrice}</span>
                          <span className="text-gray-500 mx-1">/</span>
                          <span className="text-teal-400">¥{model.outputPrice}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-300">{model.calls.toLocaleString()}</p>
                          <p className="text-teal-400 text-sm">¥{model.revenue}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            model.status === 'active' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {model.status === 'active' ? '已通过' : '待审核'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            {model.status === 'pending' && (
                              <>
                                <button className="p-1 text-green-400 hover:text-green-300">
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button className="p-1 text-red-400 hover:text-red-300">
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            <button className="p-1 text-gray-400 hover:text-yellow-400">
                              <span className="text-sm">置顶</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 财务管理 */}
          {activeTab === 'finance' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">交易记录</h3>
                  <div className="space-y-3">
                    {mockTransactions.map((tx) => (
                      <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                        <div>
                          <p className="text-white">{tx.user}</p>
                          <p className="text-sm text-gray-400">{tx.type} · {tx.createdAt}</p>
                        </div>
                        <span className={tx.amount > 0 ? 'text-green-400' : 'text-gray-300'}>
                          {tx.amount > 0 ? '+' : ''}¥{Math.abs(tx.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">提现申请</h3>
                  <div className="space-y-3">
                    {mockWithdrawals.map((w) => (
                      <div key={w.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                        <div>
                          <p className="text-white">{w.supplier}</p>
                          <p className="text-sm text-gray-400">{w.createdAt}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-teal-400">¥{w.amount}</span>
                          {w.status === 'pending' ? (
                            <button className="px-3 py-1 bg-teal-500 text-white rounded text-sm">处理</button>
                          ) : (
                            <span className="text-green-400 text-sm">已完成</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 系统设置 */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">全局设置</h3>
                <div className="space-y-4 max-w-2xl">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">默认供应商分成比例</label>
                    <div className="flex items-center">
                      <input 
                        type="number" 
                        defaultValue={15}
                        className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                      />
                      <span className="ml-2 text-gray-400">%</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">平台抽成比例，剩余部分归供应商</p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">最低提现金额</label>
                    <div className="flex items-center">
                      <span className="mr-2 text-gray-400">¥</span>
                      <input 
                        type="number" 
                        defaultValue={100}
                        className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-gray-800 rounded-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">
                {modalType === 'createSupplier' && '创建供应商'}
                {modalType === 'viewUser' && '用户详情'}
                {modalType === 'viewSupplier' && '供应商详情'}
                {modalType === 'editCommission' && '调整分成比例'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            {modalType === 'createSupplier' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">公司名称</label>
                  <input type="text" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">登录账号</label>
                  <input type="text" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">联系邮箱</label>
                  <input type="email" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">初始密码</label>
                  <input type="text" defaultValue="AiquilWeb@123" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" readOnly />
                </div>
                <button className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  创建账号
                </button>
              </div>
            )}

            {modalType === 'editCommission' && selectedItem && (
              <div className="space-y-4">
                <p className="text-gray-400">供应商: <span className="text-white">{selectedItem.company}</span></p>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">平台分成比例</label>
                  <div className="flex items-center">
                    <input 
                      type="number" 
                      defaultValue={selectedItem.commissionRate}
                      className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                    />
                    <span className="ml-2 text-gray-400">%</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">供应商获得: {100 - selectedItem.commissionRate}%</p>
                </div>
                <button className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                  保存修改
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, trend, icon }: { title: string, value: string, trend: string, icon: React.ReactNode }) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        {icon}
        <span className="text-xs text-green-400">{trend}</span>
      </div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
    </div>
  );
}

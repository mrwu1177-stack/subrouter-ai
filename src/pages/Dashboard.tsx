import React from 'react';
import { 
  Activity, 
  CreditCard, 
  Users, 
  Server, 
  TrendingUp,
  TrendingDown,
  AlertCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const stats = [
  { name: '总请求数', value: '1,234,567', change: '+12.5%', trend: 'up', icon: Activity },
  { name: '可用额度', value: '¥ 8,234.50', change: '-5.2%', trend: 'down', icon: CreditCard },
  { name: '活跃用户', value: '156', change: '+8.1%', trend: 'up', icon: Users },
  { name: '在线渠道', value: '23/25', change: '+2', trend: 'up', icon: Server },
];

const usageData = [
  { date: '周一', requests: 4500, tokens: 3200 },
  { date: '周二', requests: 5200, tokens: 4100 },
  { date: '周三', requests: 4800, tokens: 3800 },
  { date: '周四', requests: 6100, tokens: 4500 },
  { date: '周五', requests: 5800, tokens: 4200 },
  { date: '周六', requests: 7200, tokens: 5600 },
  { date: '周日', requests: 6800, tokens: 5100 },
];

const modelData = [
  { name: 'GPT-4', value: 35, color: '#3b82f6' },
  { name: 'GPT-3.5', value: 25, color: '#10b981' },
  { name: 'Claude', value: 20, color: '#8b5cf6' },
  { name: 'Gemini', value: 15, color: '#f59e0b' },
  { name: '其他', value: 5, color: '#6b7280' },
];

const announcements = [
  { id: 1, title: '系统升级维护通知', date: '2026-03-06', type: 'info' },
  { id: 2, title: '新增 Claude 3.7 Sonnet 支持', date: '2026-03-05', type: 'success' },
  { id: 3, title: '充值优惠活动开始', date: '2026-03-04', type: 'warning' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">仪表盘</h1>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          最后更新: {new Date().toLocaleString('zh-CN')}
        </span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                <div className={`flex items-center mt-2 text-sm ${
                  stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {stat.change}
                </div>
              </div>
              <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <stat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">使用趋势</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} name="请求数" />
                <Line type="monotone" dataKey="tokens" stroke="#10b981" strokeWidth={2} name="Token数" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">模型分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {modelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {modelData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcements & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">系统公告</h3>
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <AlertCircle className={`w-5 h-5 mt-0.5 ${
                  announcement.type === 'info' ? 'text-blue-500' :
                  announcement.type === 'success' ? 'text-green-500' : 'text-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{announcement.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{announcement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">快速操作</h3>
          <div className="grid grid-cols-2 gap-4">
            <a href="/tokens" className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
              <Server className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">创建令牌</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">生成新的 API Key</p>
            </a>
            <a href="/channels" className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
              <Server className="w-6 h-6 text-green-600 dark:text-green-400 mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">添加渠道</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">配置新的 API 渠道</p>
            </a>
            <a href="/topup" className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors">
              <CreditCard className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">立即充值</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">充值账户余额</p>
            </a>
            <a href="/settings" className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
              <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white">系统设置</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">配置系统参数</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

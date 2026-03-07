import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  Key, 
  CreditCard, 
  BarChart3, 
  Copy, 
  Check,
  RefreshCw,
  LogOut,
  ArrowLeft
} from 'lucide-react';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const apiKey = 'sk-aiquil-xxxxxxxxxxxxxxxx';

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const usageData = [
    { date: '2026-03-01', requests: 1200, tokens: 45000, cost: 0.45 },
    { date: '2026-03-02', requests: 980, tokens: 38000, cost: 0.38 },
    { date: '2026-03-03', requests: 1500, tokens: 52000, cost: 0.52 },
    { date: '2026-03-04', requests: 1100, tokens: 41000, cost: 0.41 },
    { date: '2026-03-05', requests: 1350, tokens: 48000, cost: 0.48 },
    { date: '2026-03-06', requests: 1600, tokens: 55000, cost: 0.55 },
    { date: '2026-03-07', requests: 890, tokens: 32000, cost: 0.32 },
  ];

  const totalCost = usageData.reduce((acc, day) => acc + day.cost, 0);
  const totalRequests = usageData.reduce((acc, day) => acc + day.requests, 0);
  const totalTokens = usageData.reduce((acc, day) => acc + day.tokens, 0);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center text-gray-300 hover:text-white transition">
                <ArrowLeft className="w-5 h-5 mr-2" />
                返回首页
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">user@example.com</span>
              <button className="p-2 text-gray-400 hover:text-white">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="账户余额" value="¥ 234.50" icon={<CreditCard className="w-6 h-6 text-teal-500" />} />
          <StatCard title="今日请求" value="890" icon={<BarChart3 className="w-6 h-6 text-blue-500" />} />
          <StatCard title="今日Token" value="32K" icon={<RefreshCw className="w-6 h-6 text-green-500" />} />
          <StatCard title="本周消费" value={`¥ ${totalCost.toFixed(2)}`} icon={<CreditCard className="w-6 h-6 text-purple-500" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center">
                  <div className="w-16 h-16 rounded-full bg-teal-500/20 flex items-center justify-center">
                    <User className="w-8 h-8 text-teal-500" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-white">用户名</h3>
                    <p className="text-gray-400 text-sm">普通用户</p>
                  </div>
                </div>
              </div>
              <nav className="p-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                    activeTab === 'overview' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <BarChart3 className="w-5 h-5 mr-3" />
                  使用概况
                </button>
                <button
                  onClick={() => setActiveTab('apikey')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                    activeTab === 'apikey' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <Key className="w-5 h-5 mr-3" />
                  API 密钥
                </button>
                <button
                  onClick={() => setActiveTab('billing')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition ${
                    activeTab === 'billing' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mr-3" />
                  账单明细
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">使用统计</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-gray-400">
                          <th className="pb-3">日期</th>
                          <th className="pb-3">请求数</th>
                          <th className="pb-3">Token数</th>
                          <th className="pb-3">费用</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {usageData.map((day) => (
                          <tr key={day.date} className="border-t border-gray-700">
                            <td className="py-3 text-gray-300">{day.date}</td>
                            <td className="py-3 text-gray-300">{day.requests}</td>
                            <td className="py-3 text-gray-300">{day.tokens.toLocaleString()}</td>
                            <td className="py-3 text-teal-400">¥ {day.cost.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-gray-600 font-semibold">
                          <td className="py-3 text-white">本周总计</td>
                          <td className="py-3 text-white">{totalRequests}</td>
                          <td className="py-3 text-white">{totalTokens.toLocaleString()}</td>
                          <td className="py-3 text-teal-400">¥ {totalCost.toFixed(2)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'apikey' && (
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">API 密钥</h3>
                <div className="bg-gray-900 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <code className="text-sm text-gray-300 font-mono">{apiKey}</code>
                    <button
                      onClick={copyApiKey}
                      className="p-2 text-gray-400 hover:text-white transition"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-gray-400">
                  <p>• 请妥善保管您的 API 密钥，不要分享给他人</p>
                  <p>• 如需重置密钥，请联系客服</p>
                  <p>• API 基础地址: <code className="bg-gray-700 px-2 py-1 rounded">https://api.aiquilweb.com/v1</code></p>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">账单明细</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div>
                      <p className="text-white font-medium">账户充值</p>
                      <p className="text-sm text-gray-400">2026-03-01 14:30</p>
                    </div>
                    <span className="text-green-400 font-medium">+ ¥ 100.00</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
                    <div>
                      <p className="text-white font-medium">API 调用消费</p>
                      <p className="text-sm text-gray-400">2026-03-01 - 2026-03-07</p>
                    </div>
                    <span className="text-red-400 font-medium">- ¥ 3.11</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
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

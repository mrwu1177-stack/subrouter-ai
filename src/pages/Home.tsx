import { useState, useEffect } from 'react';
import { 
  Zap, Key, User, BarChart3, FileText, X, Menu, 
  ChevronRight, Copy, Check, Play, Globe, Shield,
  Server, CreditCard, LogOut, Settings, History
} from 'lucide-react';
import LoginModal from '../components/LoginModal';
import BusinessModal from '../components/BusinessModal';
import { useAuth } from '../contexts/AuthContext';

// Mock data
const models = [
  { id: 'gpt-4', name: 'GPT-4 Turbo', provider: 'OpenAI', price: '¥0.03/1K', status: 'active', desc: '最强大的GPT模型，适合复杂任务' },
  { id: 'claude-3', name: 'Claude 3 Opus', provider: 'Anthropic', price: '¥0.15/1K', status: 'active', desc: '出色的推理和创作能力' },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', price: '¥0.005/1K', status: 'active', desc: 'Google最新多模态模型' },
  { id: 'deepseek', name: 'DeepSeek Chat', provider: 'DeepSeek', price: '¥0.001/1K', status: 'active', desc: '高性价比中文模型' },
];

const apiExample = `curl https://api.aiquilweb.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`;

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [testPrompt, setTestPrompt] = useState('');
  const [testResult, setTestResult] = useState('');
  const [selectedModel, setSelectedModel] = useState(models[0].id);
  const [apiKey, setApiKey] = useState('sk-...');

  // 复制API代码
  const copyCode = () => {
    navigator.clipboard.writeText(apiExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 测试API
  const testAPI = () => {
    if (!testPrompt) return;
    setTestResult('正在生成回复...');
    setTimeout(() => {
      setTestResult(`这是对 "${testPrompt}" 的模拟回复。\n\n在实际环境中，这里会调用真实的AI API返回结果。`);
    }, 1500);
  };

  // 生成新API Key
  const generateApiKey = () => {
    const newKey = 'sk-aiquil-' + Math.random().toString(36).substring(2, 15);
    setApiKey(newKey);
  };

  // 用户中心侧边栏内容
  const UserSidebar = () => (
    <div className="fixed inset-y-0 right-0 w-96 bg-gray-900 border-l border-gray-800 transform transition-transform duration-300 z-50 overflow-y-auto"
         style={{ transform: sidebarOpen ? 'translateX(0)' : 'translateX(100%)' }}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">个人中心</h2>
          <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 用户信息 */}
        <div className="flex items-center mb-6 p-4 bg-gray-800 rounded-xl">
          <div className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
          <div className="ml-3">
            <p className="text-white font-medium">{user?.username || '游客'}</p>
            <p className="text-sm text-gray-400">{user?.email || '未登录'}</p>
          </div>
        </div>

        {/* 余额 */}
        <div className="mb-6 p-4 bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-xl border border-teal-500/30">
          <p className="text-gray-400 text-sm">账户余额</p>
          <p className="text-3xl font-bold text-white">¥ 234.50</p>
          <button className="mt-2 text-sm text-teal-400 hover:underline">立即充值</button>
        </div>

        {/* API Key */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-400">API Key</p>
            <button onClick={generateApiKey} className="text-xs text-teal-400 hover:underline">重新生成</button>
          </div>
          <div className="flex items-center bg-gray-800 rounded-lg p-2">
            <code className="text-xs text-gray-300 flex-1 truncate">{apiKey}</code>
            <button 
              onClick={() => { navigator.clipboard.writeText(apiKey); alert('已复制'); }}
              className="p-1 text-gray-400 hover:text-white"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">请妥善保管，不要泄露给他人</p>
        </div>

        {/* 使用统计 */}
        <div className="mb-6">
          <h3 className="text-white font-medium mb-3">本月使用</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-800 rounded-lg text-center">
              <p className="text-2xl font-bold text-white">12.5K</p>
              <p className="text-xs text-gray-400">请求数</p>
            </div>
            <div className="p-3 bg-gray-800 rounded-lg text-center">
              <p className="text-2xl font-bold text-white">450K</p>
              <p className="text-xs text-gray-400">Token数</p>
            </div>
          </div>
        </div>

        {/* 最近使用 */}
        <div className="mb-6">
          <h3 className="text-white font-medium mb-3">最近调用</h3>
          <div className="space-y-2">
            {['GPT-4 Turbo', 'Claude 3', 'Gemini Pro'].map((model, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-gray-800 rounded-lg">
                <span className="text-sm text-gray-300">{model}</span>
                <span className="text-xs text-gray-500">{i + 1}小时前</span>
              </div>
            ))}
          </div>
        </div>

        {/* 菜单 */}
        <div className="space-y-2">
          <button className="w-full flex items-center p-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">
            <History className="w-5 h-5 mr-3" />
            使用记录
          </button>
          <button className="w-full flex items-center p-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">
            <CreditCard className="w-5 h-5 mr-3" />
            充值记录
          </button>
          <button className="w-full flex items-center p-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">
            <Settings className="w-5 h-5 mr-3" />
            账户设置
          </button>
          <button 
            onClick={logout}
            className="w-full flex items-center p-3 text-red-400 hover:bg-gray-800 rounded-lg transition"
          >
            <LogOut className="w-5 h-5 mr-3" />
            退出登录
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Zap className="w-8 h-8 text-teal-500" />
              <span className="ml-2 text-xl font-bold text-white">AiquilWeb</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => setActiveSection('models')} className="text-gray-300 hover:text-white transition">模型</button>
              <button onClick={() => setActiveSection('api')} className="text-gray-300 hover:text-white transition">API</button>
              <button onClick={() => setActiveSection('pricing')} className="text-gray-300 hover:text-white transition">价格</button>
              <button onClick={() => setBusinessModalOpen(true)} className="text-gray-300 hover:text-white transition">商务合作</button>
              
              {isAuthenticated ? (
                <button 
                  onClick={() => setSidebarOpen(true)}
                  className="flex items-center text-gray-300 hover:text-white transition"
                >
                  <User className="w-5 h-5 mr-1" />
                  个人中心
                </button>
              ) : (
                <button 
                  onClick={() => setLoginModalOpen(true)}
                  className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition"
                >
                  登录 / 注册
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {activeSection === 'hero' && (
        <section className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                一站式 AI API 平台
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                统一接入 GPT-4、Claude、Gemini 等 20+ 主流 AI 模型，一个 API Key 搞定所有
              </p>
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setActiveSection('api')}
                  className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-xl font-medium transition"
                >
                  立即试用
                </button>
                <button 
                  onClick={() => setActiveSection('models')}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl font-medium transition border border-gray-700"
                >
                  查看模型
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <StatCard number="20+" label="AI模型" />
              <StatCard number="99.9%" label="可用性" />
              <StatCard number="50ms" label="平均延迟" />
              <StatCard number="24/7" label="技术支持" />
            </div>
          </div>
        </section>
      )}

      {/* Models Section */}
      {activeSection === 'models' && (
        <section className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">可用模型</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {models.map((model) => (
                <div key={model.id} className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-teal-500/50 transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{model.name}</h3>
                      <p className="text-sm text-gray-400">{model.provider}</p>
                    </div>
                    <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">
                      {model.status === 'active' ? '可用' : '维护'}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-4">{model.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-teal-400 font-medium">{model.price}</span>
                    <button 
                      onClick={() => { setSelectedModel(model.id); setActiveSection('api'); }}
                      className="text-sm text-gray-300 hover:text-white underline"
                    >
                      测试调用
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* API Test Section */}
      {activeSection === 'api' && (
        <section className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8">API 调用测试</h2>
            
            {/* API Key提示 */}
            {!isAuthenticated && (
              <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <p className="text-yellow-400">
                  请先 <button onClick={() => setLoginModalOpen(true)} className="underline">登录</button> 获取 API Key 进行测试
                </p>
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-8">
              {/* 测试区域 */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">在线测试</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">选择模型</label>
                    <select 
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                    >
                      {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">输入内容</label>
                    <textarea
                      value={testPrompt}
                      onChange={(e) => setTestPrompt(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white resize-none"
                      placeholder="输入你想问的问题..."
                    />
                  </div>
                  <button 
                    onClick={testAPI}
                    disabled={!testPrompt}
                    className="w-full py-2 bg-teal-500 hover:bg-teal-600 disabled:bg-gray-700 text-white rounded-lg transition flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    发送请求
                  </button>
                </div>
              </div>

              {/* 结果区域 */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">返回结果</h3>
                <div className="bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto">
                  {testResult ? (
                    <pre className="text-sm text-gray-300 whitespace-pre-wrap">{testResult}</pre>
                  ) : (
                    <p className="text-gray-500">等待调用...</p>
                  )}
                </div>
              </div>
            </div>

            {/* 代码示例 */}
            <div className="mt-8 bg-gray-800 rounded-xl border border-gray-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">代码示例</h3>
                <button onClick={copyCode} className="text-gray-400 hover:text-white flex items-center">
                  {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                  {copied ? '已复制' : '复制'}
                </button>
              </div>
              <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-gray-300">{apiExample}</code>
              </pre>
            </div>
          </div>
        </section>
      )}

      {/* Pricing Section */}
      {activeSection === 'pricing' && (
        <section className="pt-24 pb-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">灵活的定价</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <PricingCard 
                name="免费体验"
                price="¥0"
                features={['1,000 次调用/月', '基础模型支持', '社区支持']}
              />
              <PricingCard 
                name="标准版"
                price="¥49"
                period="/月"
                features={['100,000 次调用', '全模型支持', '优先技术支持', '详细统计']}
                popular
              />
              <PricingCard 
                name="专业版"
                price="¥199"
                period="/月"
                features={['无限调用', '全模型支持', '7×24 支持', '自定义域名']}
              />
            </div>
          </div>
        </section>
      )}

      {/* Footer - 供应商入口 */}
      <footer className="bg-gray-800 border-t border-gray-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-teal-500" />
                <span className="ml-2 text-lg font-bold text-white">AiquilWeb</span>
              </div>
              <p className="text-gray-400 text-sm">
                一站式 AI API 管理与分发平台
              </p>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">快速链接</h4>
              <div className="space-y-2">
                <button onClick={() => setActiveSection('models')} className="block text-gray-400 hover:text-white text-sm">模型列表</button>
                <button onClick={() => setActiveSection('api')} className="block text-gray-400 hover:text-white text-sm">API 文档</button>
                <button onClick={() => setActiveSection('pricing')} className="block text-gray-400 hover:text-white text-sm">价格方案</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4">供应商入口</h4>
              <p className="text-gray-400 text-sm mb-4">拥有 AI 模型资源？成为我们的合作伙伴</p>
              <a 
                href="/supplier"
                className="inline-flex items-center text-teal-400 hover:text-teal-300 text-sm"
              >
                进入供应商中心
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
            © 2026 AiquilWeb. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onSwitchToRegister={() => {
          setLoginModalOpen(false);
          // 可以切换到注册弹窗
        }}
      />
      <BusinessModal 
        isOpen={businessModalOpen} 
        onClose={() => setBusinessModalOpen(false)}
      />
      
      {/* User Sidebar */}
      {isAuthenticated && <UserSidebar />}
      
      {/* Overlay for sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6 text-center">
      <div className="text-3xl font-bold text-teal-500 mb-1">{number}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  );
}

function PricingCard({ 
  name, price, period = '', features, popular = false 
}: { 
  name: string, price: string, period?: string, features: string[], popular?: boolean 
}) {
  return (
    <div className={`p-8 rounded-2xl border ${popular ? 'bg-teal-500/10 border-teal-500' : 'bg-gray-800 border-gray-700'}`}>
      {popular && (
        <span className="inline-block px-3 py-1 bg-teal-500 text-white text-sm rounded-full mb-4">
          最受欢迎
        </span>
      )}
      <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
      <div className="flex items-baseline mb-6">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-gray-400 ml-1">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center text-gray-300 text-sm">
            <Check className="w-4 h-4 text-teal-500 mr-2" />
            {feature}
          </li>
        ))}
      </ul>
      <button className={`w-full py-3 rounded-lg font-medium transition ${
        popular ? 'bg-teal-500 hover:bg-teal-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
      }`}>
        选择方案
      </button>
    </div>
  );
}

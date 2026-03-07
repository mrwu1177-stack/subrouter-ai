import { useState } from 'react';
import { 
  Zap, Cpu, Play, FileText, DollarSign, User, Key, BarChart3,
  ChevronRight, Copy, Check, LogOut, Globe, Shield, ZapIcon,
  Menu, X, MessageSquare, Layers, Sparkles
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const models = [
  { id: 'gpt-4', name: 'GPT-4 Turbo', provider: 'OpenAI', price: '¥0.03', outputPrice: '¥0.06', tags: ['旗舰'] },
  { id: 'claude-3', name: 'Claude 3 Opus', provider: 'Anthropic', price: '¥0.15', outputPrice: '¥0.75', tags: ['最强推理'] },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', price: '¥0.005', outputPrice: '¥0.015', tags: ['高性价比'] },
  { id: 'deepseek', name: 'DeepSeek V3', provider: 'DeepSeek', price: '¥0.001', outputPrice: '¥0.002', tags: ['国产', '低价'] },
  { id: 'llama', name: 'Llama 3 70B', provider: 'Meta', price: '¥0.008', outputPrice: '¥0.016', tags: ['开源'] },
  { id: 'qwen', name: 'Qwen 2.5', provider: '阿里', price: '¥0.002', outputPrice: '¥0.006', tags: ['中文优化'] },
];

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '首页', icon: Zap },
    { id: 'models', label: '模型广场', icon: Cpu },
    { id: 'playground', label: '在线体验', icon: Play },
    { id: 'docs', label: '开发文档', icon: FileText },
    { id: 'pricing', label: '价格', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d12] text-white flex">
      {/* 左侧固定导航 */}
      <aside className="w-64 bg-[#111118] border-r border-gray-800 flex-shrink-0 hidden lg:flex flex-col fixed h-full">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-800">
          <div className="w-9 h-9 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="ml-3 text-lg font-bold">AiquilWeb</span>
        </div>

        {/* 主导航 */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="ml-3">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* 底部 */}
        <div className="p-4 border-t border-gray-800">
          {isAuthenticated ? (
            <div className="space-y-1">
              <button className="w-full flex items-center px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800">
                <User className="w-5 h-5" />
                <span className="ml-3">{user?.username}</span>
              </button>
              <button className="w-full flex items-center px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800">
                <Key className="w-5 h-5" />
                <span className="ml-3">API Keys</span>
              </button>
              <button 
                onClick={logout}
                className="w-full flex items-center px-4 py-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-gray-800"
              >
                <LogOut className="w-5 h-5" />
                <span className="ml-3">退出</span>
              </button>
            </div>
          ) : (
            <button className="w-full py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-medium transition">
              登录 / 注册
            </button>
          )}
        </div>
      </aside>

      {/* 移动端菜单 */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-[#111118] border-r border-gray-800">
            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
              <span className="text-lg font-bold">AiquilWeb</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-teal-500/10 text-teal-400' 
                      : 'text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="ml-3">{item.label}</span>
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* 主内容区 */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* 顶部栏 */}
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 lg:px-8 sticky top-0 bg-[#0d0d12]/95 backdrop-blur z-30">
          <div className="flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 mr-2"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="text-gray-400">{navItems.find(n => n.id === activeTab)?.label}</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="/supplier" className="text-gray-400 hover:text-white text-sm hidden sm:block">
              供应商入驻
            </a>
            {isAuthenticated && (
              <span className="text-teal-400 font-medium">¥234.50</span>
            )}
          </div>
        </header>

        {/* 内容 */}
        <div className="p-6 lg:p-10">
          {/* 首页 */}
          {activeTab === 'home' && (
            <div className="max-w-5xl mx-auto">
              {/* Hero Section */}
              <div className="text-center py-16 lg:py-24">
                <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                    大模型 API 平台
                  </span>
                </h1>
                <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                  一行代码接入 GPT-4、Claude、Gemini 等主流大模型，简单、稳定、高性价比
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => setActiveTab('playground')}
                    className="px-8 py-3.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-medium transition flex items-center"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    在线体验
                  </button>
                  <button 
                    onClick={() => setActiveTab('docs')}
                    className="px-8 py-3.5 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium transition"
                  >
                    查看文档
                  </button>
                </div>
              </div>

              {/* 特性卡片 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="bg-[#111118] border border-gray-800 rounded-2xl p-6 hover:border-teal-500/30 transition">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-teal-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">统一接口</h3>
                  <p className="text-gray-400 text-sm">OpenAI 兼容格式，一行代码切换任意模型</p>
                </div>
                <div className="bg-[#111118] border border-gray-800 rounded-2xl p-6 hover:border-blue-500/30 transition">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">稳定可靠</h3>
                  <p className="text-gray-400 text-sm">99.9% SLA 保障，智能故障转移</p>
                </div>
                <div className="bg-[#111118] border border-gray-800 rounded-2xl p-6 hover:border-purple-500/30 transition">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">高性价比</h3>
                  <p className="text-gray-400 text-sm">比官方低 30% 的价格，同样的服务</p>
                </div>
              </div>

              {/* 支持的模型 */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">支持的模型</h2>
                  <button 
                    onClick={() => setActiveTab('models')}
                    className="text-teal-400 hover:text-teal-300 flex items-center text-sm"
                  >
                    查看全部 <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {models.slice(0, 6).map((model) => (
                    <div 
                      key={model.id}
                      onClick={() => { setActiveTab('playground'); }}
                      className="bg-[#111118] border border-gray-800 rounded-xl p-5 hover:border-gray-700 cursor-pointer transition group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-white group-hover:text-teal-400 transition">{model.name}</h4>
                          <p className="text-sm text-gray-500">{model.provider}</p>
                        </div>
                        {model.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">输入 {model.price}</span>
                        <span className="text-gray-500">输出 {model.outputPrice}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 模型广场 */}
          {activeTab === 'models' && (
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">模型广场</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {models.map((model) => (
                  <div key={model.id} className="bg-[#111118] border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-white">{model.name}</h4>
                        <p className="text-sm text-gray-500">{model.provider}</p>
                      </div>
                      <div className="flex gap-1">
                        {model.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">输入价格</span>
                        <span className="text-teal-400">{model.price} / 1K tokens</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">输出价格</span>
                        <span className="text-teal-400">{model.outputPrice} / 1K tokens</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveTab('playground')}
                      className="w-full mt-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm transition"
                    >
                      立即体验
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 在线体验 */}
          {activeTab === 'playground' && (
            <div className="max-w-3xl mx-auto">
              <div className="bg-[#111118] border border-gray-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-gray-800 flex items-center space-x-4">
                  <span className="text-gray-400 text-sm">模型</span>
                  <select className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white">
                    {models.map(m => <option key={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div className="p-4">
                  <textarea
                    rows={5}
                    placeholder="输入你的问题..."
                    className="w-full bg-transparent text-white placeholder-gray-600 resize-none outline-none"
                  />
                </div>
                <div className="px-4 pb-4 flex justify-end">
                  <button className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition flex items-center">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    发送
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 开发文档 */}
          {activeTab === 'docs' && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">开发文档</h2>
              <div className="space-y-6">
                <div className="bg-[#111118] border border-gray-800 rounded-xl p-6">
                  <h3 className="text-lg font-medium mb-4">API 基础信息</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-gray-800">
                      <span className="text-gray-400">Base URL</span>
                      <code className="text-teal-400">https://api.aiquilweb.com/v1</code>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-400">Authentication</span>
                      <code className="text-teal-400">Bearer Token</code>
                    </div>
                  </div>
                </div>
                
                <div className="bg-[#111118] border border-gray-800 rounded-xl p-6">
                  <h3 className="text-lg font-medium mb-4">快速开始</h3>
                  <pre className="bg-[#0a0a0f] rounded-lg p-4 overflow-x-auto text-sm text-gray-400">
{`curl https://api.aiquilweb.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {/* 价格 */}
          {activeTab === 'pricing' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-3">简单透明的定价</h2>
                <p className="text-gray-400">按量付费，无最低消费，随时可退</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: '免费体验', price: '¥0', desc: '新用户试用', features: ['1,000 tokens', '基础模型', '社区支持'] },
                  { name: '标准版', price: '¥49/月', desc: '个人开发者', features: ['100万 tokens/月', '全模型支持', '邮件支持'], popular: true },
                  { name: '专业版', price: '¥199/月', desc: '企业团队', features: ['无限 tokens', '全模型支持', '7×24 支持', 'SLA 保障'] },
                ].map((plan, i) => (
                  <div key={i} className={`bg-[#111118] border rounded-2xl p-6 ${plan.popular ? 'border-teal-500/50' : 'border-gray-800'}`}>
                    {plan.popular && <span className="px-3 py-1 bg-teal-500 text-white text-xs rounded-full">推荐</span>}
                    <h3 className="text-xl font-bold mt-4">{plan.name}</h3>
                    <p className="text-gray-500 text-sm mb-4">{plan.desc}</p>
                    <div className="text-3xl font-bold mb-6">{plan.price}</div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center text-gray-400 text-sm">
                          <Check className="w-4 h-4 text-teal-400 mr-2" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-2.5 rounded-xl font-medium transition ${
                      plan.popular ? 'bg-teal-500 hover:bg-teal-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-white'
                    }`}>
                      选择方案
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

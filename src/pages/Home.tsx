import { useState } from 'react';
import { 
  Zap, Cpu, Play, FileText, DollarSign, User, Menu, X, 
  ChevronRight, Copy, Check, Key, BarChart3, CreditCard,
  Settings, LogOut, Globe, Shield, Server, Sparkles
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const models = [
  { id: 'gpt-4', name: 'GPT-4 Turbo', provider: 'OpenAI', price: '¥0.03', outputPrice: '¥0.06', tags: ['旗舰', '多模态'] },
  { id: 'claude-3', name: 'Claude 3 Opus', provider: 'Anthropic', price: '¥0.15', outputPrice: '¥0.75', tags: ['最强推理'] },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', price: '¥0.005', outputPrice: '¥0.015', tags: ['高性价比'] },
  { id: 'deepseek', name: 'DeepSeek V3', provider: 'DeepSeek', price: '¥0.001', outputPrice: '¥0.002', tags: ['国产', '低价'] },
  { id: 'llama', name: 'Llama 3 70B', provider: 'Meta', price: '¥0.008', outputPrice: '¥0.016', tags: ['开源'] },
  { id: 'qwen', name: 'Qwen 2.5', provider: '阿里', price: '¥0.002', outputPrice: '¥0.006', tags: ['中文优化'] },
];

const codeExample = `curl https://api.aiquilweb.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`;

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('models');
  const [copied, setCopied] = useState(false);
  const [testPrompt, setTestPrompt] = useState('');
  const [testResult, setTestResult] = useState('');
  const [selectedModel, setSelectedModel] = useState(models[0].id);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const testAPI = () => {
    if (!testPrompt) return;
    setTestResult('生成中...');
    setTimeout(() => {
      setTestResult(`✅ 调用成功\n\n模型: ${models.find(m => m.id === selectedModel)?.name}\n输入: ${testPrompt}\n\n回复: 这是一个模拟回复。实际环境会返回真实的AI生成内容。\n\n消耗: 156 tokens | ¥0.0047`);
    }, 800);
  };

  const navItems = [
    { id: 'models', label: '模型广场', icon: Cpu },
    { id: 'playground', label: '在线体验', icon: Play },
    { id: 'docs', label: '开发文档', icon: FileText },
    { id: 'pricing', label: '价格方案', icon: DollarSign },
  ];

  const userMenuItems = [
    { id: 'profile', label: '账户中心', icon: User },
    { id: 'apikey', label: 'API密钥', icon: Key },
    { id: 'usage', label: '用量统计', icon: BarChart3 },
    { id: 'billing', label: '充值消费', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* 移动端菜单按钮 */}
      <button 
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-40 p-2 bg-gray-800/80 rounded-lg lg:hidden"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* 左侧边栏 - 可弹出 */}
      <aside className={`fixed left-0 top-0 bottom-0 w-64 bg-[#111118] border-r border-gray-800 transform transition-transform duration-300 z-50 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:w-20 lg:hover:w-64 group`}>
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-gray-800">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="ml-3 text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent opacity-0 lg:group-hover:opacity-100 transition-opacity whitespace-nowrap">
            AiquilWeb
          </span>
        </div>

        {/* 主导航 */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center px-3 py-3 rounded-xl transition-all ${
                activeSection === item.id 
                  ? 'bg-gradient-to-r from-teal-500/20 to-blue-500/20 text-teal-400 border border-teal-500/30' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="ml-3 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        <div className="mx-4 my-4 border-t border-gray-800" />

        {/* 用户菜单 */}
        {isAuthenticated && (
          <nav className="px-3 space-y-1">
            {userMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-3 py-3 rounded-xl transition-all ${
                  activeSection === item.id 
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="ml-3 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        )}

        {/* 底部 */}
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-800">
          <a
            href="/supplier"
            className="w-full flex items-center px-3 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            <Server className="w-5 h-5 flex-shrink-0" />
            <span className="ml-3 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity">
              供应商
            </span>
          </a>
          
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="w-full flex items-center px-3 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-red-400 transition mt-1"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span className="ml-3 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity">
                退出
              </span>
            </button>
          ) : (
            <button
              onClick={() => setActiveSection('login')}
              className="w-full flex items-center px-3 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:opacity-90 transition mt-1"
            >
              <Key className="w-5 h-5 flex-shrink-0" />
              <span className="ml-3 whitespace-nowrap opacity-0 lg:group-hover:opacity-100 transition-opacity">
                登录
              </span>
            </button>
          )}
        </div>

        {/* 关闭按钮（移动端） */}
        <button 
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 p-2 lg:hidden"
        >
          <X className="w-6 h-6" />
        </button>
      </aside>

      {/* 遮罩层（移动端） */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 主内容 */}
      <main className="lg:ml-20">
        {/* 顶部栏 */}
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-[#0a0a0f]/95 backdrop-blur sticky top-0 z-30">
          <h1 className="text-lg font-medium text-gray-300">
            {navItems.find(n => n.id === activeSection)?.label || '账户中心'}
          </h1>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-400">余额</span>
                <span className="text-teal-400 font-medium">¥234.50</span>
                <button className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-lg text-sm hover:opacity-90 transition">
                  充值
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setActiveSection('login')}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm transition"
              >
                登录
              </button>
            )}
          </div>
        </header>

        {/* 内容区 */}
        <div className="p-6">
          {/* 模型广场 */}
          {activeSection === 'models' && (
            <div className="space-y-6">
              {/* Hero */}
              <div className="text-center py-12">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">
                  一站式 AI 模型 API
                </h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  统一接入 GPT-4、Claude、Gemini 等主流大模型，一行代码，无限可能
                </p>
              </div>

              {/* 模型卡片网格 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {models.map((model) => (
                  <div 
                    key={model.id} 
                    onClick={() => { setSelectedModel(model.id); setActiveSection('playground'); }}
                    className="group bg-[#111118] border border-gray-800 rounded-2xl p-5 hover:border-teal-500/50 hover:bg-[#161620] transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-teal-400 transition">{model.name}</h3>
                        <p className="text-sm text-gray-500">{model.provider}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-teal-400 transition" />
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {model.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-800">
                      <div>
                        <span className="text-xs text-gray-500">输入</span>
                        <p className="text-teal-400 font-medium">{model.price}<span className="text-xs text-gray-500">/1K</span></p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500">输出</span>
                        <p className="text-teal-400 font-medium">{model.outputPrice}<span className="text-xs text-gray-500">/1K</span></p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 平台特性 */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-6 h-6 text-teal-400" />
                  </div>
                  <h4 className="text-white font-medium mb-2">统一接口</h4>
                  <p className="text-sm text-gray-500">OpenAI 兼容格式，零成本迁移</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-blue-400" />
                  </div>
                  <h4 className="text-white font-medium mb-2">高可用</h4>
                  <p className="text-sm text-gray-500">99.9% SLA 保障，自动故障转移</p>
                </div>
                <div className="text-center p-6">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <h4 className="text-white font-medium mb-2">智能路由</h4>
                  <p className="text-sm text-gray-500">自动选择最优渠道，降低延迟</p>
                </div>
              </div>
            </div>
          )}

          {/* 在线体验 */}
          {activeSection === 'playground' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#111118] border border-gray-800 rounded-2xl overflow-hidden">
                {/* 模型选择 */}
                <div className="p-4 border-b border-gray-800 flex items-center space-x-4">
                  <span className="text-gray-400 text-sm">模型</span>
                  <select 
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm focus:border-teal-500 outline-none"
                  >
                    {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>

                {/* 输入区 */}
                <div className="p-4">
                  <textarea
                    value={testPrompt}
                    onChange={(e) => setTestPrompt(e.target.value)}
                    placeholder="输入你的问题，例如：解释一下量子计算..."
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-xl text-white placeholder-gray-600 resize-none focus:border-teal-500 outline-none transition"
                  />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-500">
                      当前模型: {models.find(m => m.id === selectedModel)?.name}
                    </span>
                    <button 
                      onClick={testAPI}
                      disabled={!testPrompt}
                      className="px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-500 hover:opacity-90 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition flex items-center"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      发送
                    </button>
                  </div>
                </div>

                {/* 输出区 */}
                {testResult && (
                  <div className="border-t border-gray-800 p-4 bg-[#0d0d12]">
                    <pre className="text-gray-300 whitespace-pre-wrap text-sm">{testResult}</pre>
                  </div>
                )}
              </div>

              {/* 快速开始 */}
              <div className="mt-8 bg-[#111118] border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">快速接入</h3>
                  <button onClick={copyCode} className="text-gray-400 hover:text-white flex items-center text-sm">
                    {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                    {copied ? '已复制' : '复制'}
                  </button>
                </div>
                <pre className="bg-[#0d0d12] rounded-xl p-4 overflow-x-auto">
                  <code className="text-sm text-gray-400">{codeExample}</code>
                </pre>
              </div>
            </div>
          )}

          {/* 价格方案 */}
          {activeSection === 'pricing' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">灵活的定价</h2>
                <p className="text-gray-400">按量付费，透明定价，无隐藏费用</p>
              </div>
              
              <div className="grid grid-cols-3 gap-6">
                {[
                  { name: '免费体验', price: '¥0', desc: '新用户试用', features: ['1,000 tokens', '基础模型', '社区支持'] },
                  { name: '标准版', price: '¥49', period: '/月', desc: '个人开发者', features: ['100万 tokens/月', '全模型支持', '优先技术支持', '详细统计'], popular: true },
                  { name: '专业版', price: '¥199', period: '/月', desc: '企业团队', features: ['无限 tokens', '全模型支持', '7×24 支持', '自定义域名', 'SLA 保障'] },
                ].map((plan, i) => (
                  <div key={i} className={`relative bg-[#111118] border rounded-2xl p-6 ${plan.popular ? 'border-teal-500/50' : 'border-gray-800'}`}>
                    {plan.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-xs rounded-full">
                        最受欢迎
                      </span>
                    )}
                    <h3 className="text-lg font-medium text-white">{plan.name}</h3>
                    <p className="text-gray-500 text-sm mb-4">{plan.desc}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-gray-500">{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center text-gray-400 text-sm">
                          <Check className="w-4 h-4 text-teal-400 mr-2" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-2.5 rounded-lg font-medium transition ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:opacity-90' 
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}>
                      选择方案
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 开发文档 */}
          {activeSection === 'docs' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="bg-[#111118] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-white mb-4">API 基础信息</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#0d0d12] rounded-lg">
                    <span className="text-gray-400 text-sm">Base URL</span>
                    <code className="text-teal-400 text-sm">https://api.aiquilweb.com/v1</code>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#0d0d12] rounded-lg">
                    <span className="text-gray-400 text-sm">认证方式</span>
                    <code className="text-teal-400 text-sm">Bearer Token</code>
                  </div>
                </div>
              </div>

              <div className="bg-[#111118] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-medium text-white mb-4">代码示例</h3>
                <div className="bg-[#0d0d12] rounded-xl p-4">
                  <pre className="text-sm text-gray-400 overflow-x-auto">{codeExample}</pre>
                </div>
              </div>
            </div>
          )}

          {/* 登录 */}
          {activeSection === 'login' && (
            <div className="max-w-md mx-auto mt-12">
              <div className="bg-[#111118] border border-gray-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white text-center mb-6">欢迎回来</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">邮箱 / 用户名</label>
                    <input type="text" className="w-full px-4 py-3 bg-[#0d0d12] border border-gray-800 rounded-xl text-white focus:border-teal-500 outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">密码</label>
                    <input type="password" className="w-full px-4 py-3 bg-[#0d0d12] border border-gray-800 rounded-xl text-white focus:border-teal-500 outline-none transition" />
                  </div>
                  <button type="button" className="w-full py-3 bg-gradient-to-r from-teal-500 to-blue-500 hover:opacity-90 text-white rounded-xl font-medium transition">
                    登录
                  </button>
                </form>
                <p className="mt-6 text-center text-gray-500 text-sm">
                  还没有账户？ <a href="/register" className="text-teal-400 hover:underline">立即注册</a>
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

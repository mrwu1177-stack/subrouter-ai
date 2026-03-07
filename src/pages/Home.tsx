import { useState, useEffect } from 'react';
import { 
  Zap, Home as HomeIcon, Cpu, DollarSign, FileText, User, Settings, LogOut,
  ChevronRight, Copy, Check, Play, Globe, Shield, Server,
  Menu, X, Key, BarChart3, History, CreditCard
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// 模型数据
const models = [
  { id: 'gpt-4', name: 'GPT-4 Turbo', provider: 'OpenAI', price: '¥0.03/1K', inputPrice: '¥0.03', outputPrice: '¥0.06', status: 'active', desc: '最强大的GPT模型' },
  { id: 'claude-3', name: 'Claude 3 Opus', provider: 'Anthropic', price: '¥0.15/1K', inputPrice: '¥0.15', outputPrice: '¥0.75', status: 'active', desc: '出色的推理能力' },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', price: '¥0.005/1K', inputPrice: '¥0.005', outputPrice: '¥0.015', status: 'active', desc: 'Google最新模型' },
  { id: 'deepseek', name: 'DeepSeek Chat', provider: 'DeepSeek', price: '¥0.001/1K', inputPrice: '¥0.001', outputPrice: '¥0.002', status: 'active', desc: '高性价比中文模型' },
  { id: 'gpt-3.5', name: 'GPT-3.5 Turbo', provider: 'OpenAI', price: '¥0.003/1K', inputPrice: '¥0.003', outputPrice: '¥0.004', status: 'active', desc: '快速且经济' },
  { id: 'claude-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic', price: '¥0.03/1K', inputPrice: '¥0.03', outputPrice: '¥0.15', status: 'active', desc: '平衡性能与成本' },
];

// API示例代码
const codeExamples = {
  curl: `curl https://api.aiquilweb.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
  js: `const response = await fetch('https://api.aiquilweb.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: 'gpt-4',
    messages: [{role: 'user', content: 'Hello!'}]
  })
});
const data = await response.json();`,
  python: `import requests

response = requests.post(
    'https://api.aiquilweb.com/v1/chat/completions',
    headers={
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    json={
        'model': 'gpt-4',
        'messages': [{'role': 'user', 'content': 'Hello!'}]
    }
)
data = response.json()`
};

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [testPrompt, setTestPrompt] = useState('');
  const [testResult, setTestResult] = useState('');
  const [selectedModel, setSelectedModel] = useState(models[0].id);
  const [codeLang, setCodeLang] = useState<'curl' | 'js' | 'python'>('curl');
  const [showLoginModal, setShowLoginModal] = useState(false);

  // 复制代码
  const copyCode = () => {
    navigator.clipboard.writeText(codeExamples[codeLang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 测试API
  const testAPI = () => {
    if (!testPrompt) return;
    setTestResult('正在生成回复...');
    setTimeout(() => {
      setTestResult(`✅ 调用成功！\n\n模型: ${models.find(m => m.id === selectedModel)?.name}\n输入: "${testPrompt}"\n\n回复: 这是一个模拟回复。在实际环境中，这里会返回真实的AI生成内容。\n\nToken消耗: 156 tokens\n费用: ¥${(Math.random() * 0.1).toFixed(4)}`);
    }, 1000);
  };

  // 导航项
  const navItems = [
    { id: 'home', label: '首页概览', icon: HomeIcon },
    { id: 'models', label: '模型价格', icon: Cpu },
    { id: 'test', label: '在线测试', icon: Play },
    { id: 'api', label: 'API文档', icon: FileText },
    { id: 'pricing', label: '套餐价格', icon: DollarSign },
  ];

  // 用户菜单（登录后显示）
  const userNavItems = [
    { id: 'profile', label: '个人中心', icon: User },
    { id: 'usage', label: '使用记录', icon: BarChart3 },
    { id: 'recharge', label: '充值', icon: CreditCard },
    { id: 'settings', label: '设置', icon: Settings },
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
              <span className="ml-2 text-xl font-bold text-white">AiquilWeb</span>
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

        {/* 用户菜单（登录后） */}
        {isAuthenticated && (
          <nav className="px-2 space-y-1">
            {userNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-3 py-3 rounded-lg transition ${
                  activeTab === item.id 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
                title={!sidebarOpen ? item.label : ''}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="ml-3">{item.label}</span>}
              </button>
            ))}
          </nav>
        )}

        {/* 底部操作 */}
        <div className="absolute bottom-0 left-0 right-0 p-2 border-t border-gray-700">
          {/* 供应商入口 */}
          <a
            href="/supplier"
            className="w-full flex items-center px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition mb-1"
            title={!sidebarOpen ? '供应商入口' : ''}
          >
            <Server className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3">供应商入口</span>}
          </a>

          {/* 登录/登出 */}
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="w-full flex items-center px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-red-400 transition"
              title={!sidebarOpen ? '退出' : ''}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">退出</span>}
            </button>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="w-full flex items-center px-3 py-3 rounded-lg bg-teal-500 text-white hover:bg-teal-600 transition"
              title={!sidebarOpen ? '登录' : ''}
            >
              <Key className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3">登录 / 注册</span>}
            </button>
          )}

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
            {navItems.find(n => n.id === activeTab)?.label || '个人中心'}
          </h1>
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center text-gray-300">
                <User className="w-5 h-5 mr-2" />
                <span>{user?.username}</span>
                <span className="mx-2 text-gray-600">|</span>
                <span className="text-teal-400">¥234.50</span>
              </div>
            ) : (
              <button 
                onClick={() => setShowLoginModal(true)}
                className="text-gray-300 hover:text-white"
              >
                登录
              </button>
            )}
          </div>
        </header>

        {/* 内容区 */}
        <div className="p-6 h-[calc(100vh-64px)] overflow-y-auto">
          {/* 首页概览 */}
          {activeTab === 'home' && (
            <div className="space-y-6">
              {/* 欢迎横幅 */}
              <div className="bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-2xl p-8 border border-teal-500/30">
                <h2 className="text-3xl font-bold text-white mb-4">一站式 AI API 平台</h2>
                <p className="text-gray-400 mb-6 max-w-2xl">
                  统一接入 GPT-4、Claude、Gemini 等 20+ 主流 AI 模型，一个 API Key 搞定所有。智能负载均衡，成本优化，高可用服务。
                </p>
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setActiveTab('test')}
                    className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium transition"
                  >
                    立即试用
                  </button>
                  <button 
                    onClick={() => setActiveTab('models')}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition"
                  >
                    查看模型
                  </button>
                </div>
              </div>

              {/* 快捷统计 */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <p className="text-gray-400 text-sm">可用模型</p>
                  <p className="text-3xl font-bold text-white mt-1">20+</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <p className="text-gray-400 text-sm">服务可用性</p>
                  <p className="text-3xl font-bold text-teal-400 mt-1">99.9%</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <p className="text-gray-400 text-sm">平均延迟</p>
                  <p className="text-3xl font-bold text-white mt-1">50ms</p>
                </div>
                <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                  <p className="text-gray-400 text-sm">活跃用户</p>
                  <p className="text-3xl font-bold text-white mt-1">1000+</p>
                </div>
              </div>

              {/* 快速开始 */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">快速开始</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center mb-3">
                      <Key className="w-5 h-5 text-teal-400" />
                    </div>
                    <p className="text-white font-medium mb-1">1. 获取 API Key</p>
                    <p className="text-sm text-gray-400">注册账户并登录</p>
                  </div>
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                      <FileText className="w-5 h-5 text-blue-400" />
                    </div>
                    <p className="text-white font-medium mb-1">2. 选择模型</p>
                    <p className="text-sm text-gray-400">查看模型价格</p>
                  </div>
                  <div className="p-4 bg-gray-900 rounded-lg">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-3">
                      <Play className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-white font-medium mb-1">3. 开始调用</p>
                    <p className="text-sm text-gray-400">使用标准API接口</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 模型价格 */}
          {activeTab === 'models' && (
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-700">
                <h3 className="text-lg font-semibold text-white">模型价格表</h3>
                <p className="text-gray-400 text-sm mt-1">所有价格按每 1K tokens 计算</p>
              </div>
              <table className="w-full">
                <thead className="bg-gray-900">
                  <tr className="text-left text-sm text-gray-400">
                    <th className="px-6 py-4">模型</th>
                    <th className="px-6 py-4">提供商</th>
                    <th className="px-6 py-4">输入价格</th>
                    <th className="px-6 py-4">输出价格</th>
                    <th className="px-6 py-4">状态</th>
                    <th className="px-6 py-4">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {models.map((model) => (
                    <tr key={model.id} className="hover:bg-gray-750">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-medium">{model.name}</p>
                          <p className="text-sm text-gray-500">{model.desc}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{model.provider}</td>
                      <td className="px-6 py-4 text-teal-400">{model.inputPrice}/1K</td>
                      <td className="px-6 py-4 text-teal-400">{model.outputPrice}/1K</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded-full text-xs">
                          可用
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => { setSelectedModel(model.id); setActiveTab('test'); }}
                          className="text-teal-400 hover:text-teal-300 text-sm"
                        >
                          测试
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 在线测试 */}
          {activeTab === 'test' && (
            <div className="grid grid-cols-2 gap-6 h-full">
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
                      rows={6}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white resize-none"
                      placeholder="输入你想问的问题..."
                    />
                  </div>
                  <button 
                    onClick={testAPI}
                    disabled={!testPrompt}
                    className="w-full py-2 bg-teal-500 hover:bg-teal-600 disabled:bg-gray-700 text-white rounded-lg transition"
                  >
                    <Play className="w-4 h-4 inline mr-2" />
                    发送请求
                  </button>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">返回结果</h3>
                <div className="bg-gray-900 rounded-lg p-4 h-[calc(100%-2rem)] overflow-y-auto">
                  {testResult ? (
                    <pre className="text-sm text-gray-300 whitespace-pre-wrap">{testResult}</pre>
                  ) : (
                    <p className="text-gray-500">等待调用...</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* API文档 */}
          {activeTab === 'api' && (
            <div className="space-y-6">
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">API 基础信息</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                    <span className="text-gray-400">Base URL</span>
                    <code className="text-teal-400">https://api.aiquilweb.com/v1</code>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                    <span className="text-gray-400">认证方式</span>
                    <code className="text-teal-400">Bearer Token</code>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">代码示例</h3>
                  <div className="flex space-x-2">
                    {(['curl', 'js', 'python'] as const).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setCodeLang(lang)}
                        className={`px-3 py-1 rounded text-sm transition ${
                          codeLang === lang 
                            ? 'bg-teal-500 text-white' 
                            : 'bg-gray-700 text-gray-400 hover:text-white'
                        }`}
                      >
                        {lang === 'curl' ? 'cURL' : lang === 'js' ? 'JavaScript' : 'Python'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm text-gray-300">{codeExamples[codeLang]}</code>
                  </pre>
                  <button 
                    onClick={copyCode}
                    className="absolute top-4 right-4 p-2 bg-gray-800 rounded text-gray-400 hover:text-white"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 套餐价格 */}
          {activeTab === 'pricing' && (
            <div className="grid grid-cols-3 gap-6">
              {[
                { name: '免费版', price: '¥0', features: ['1,000 次/月', '基础模型', '社区支持'] },
                { name: '标准版', price: '¥49/月', features: ['10万 次/月', '全模型', '优先支持', '详细统计'], popular: true },
                { name: '专业版', price: '¥199/月', features: ['无限次', '全模型', '7×24支持', '自定义域名'] },
              ].map((plan) => (
                <div key={plan.name} className={`rounded-xl p-6 border ${plan.popular ? 'bg-teal-500/10 border-teal-500' : 'bg-gray-800 border-gray-700'}`}>
                  {plan.popular && <span className="px-2 py-1 bg-teal-500 text-white text-xs rounded-full">推荐</span>}
                  <h3 className="text-xl font-semibold text-white mt-2">{plan.name}</h3>
                  <p className="text-3xl font-bold text-white my-4">{plan.price}</p>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center text-gray-300 text-sm">
                        <Check className="w-4 h-4 text-teal-500 mr-2" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                    选择
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 个人中心 */}
          {activeTab === 'profile' && (
            <div className="grid grid-cols-3 gap-6">
              {/* 用户信息 */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">账户信息</h3>
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-medium">{user?.username || '用户'}</p>
                    <p className="text-gray-400 text-sm">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* API Key */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">API Key</h3>
                <div className="flex items-center space-x-2 mb-3">
                  <code className="flex-1 p-2 bg-gray-900 rounded text-sm text-gray-300 truncate">
                    sk-aiquil-xxxxxx
                  </code>
                  <button className="p-2 text-gray-400 hover:text-white">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <button className="text-sm text-teal-400 hover:underline">重新生成</button>
              </div>

              {/* 余额 */}
              <div className="bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-xl border border-teal-500/30 p-6">
                <h3 className="text-lg font-semibold text-white mb-2">账户余额</h3>
                <p className="text-4xl font-bold text-white">¥ 234.50</p>
                <button className="mt-4 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm transition">
                  立即充值
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 登录弹窗 */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-gray-800 rounded-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">登录</h2>
              <button onClick={() => setShowLoginModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">用户名/邮箱</label>
                <input type="text" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">密码</label>
                <input type="password" className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white" />
              </div>
              <button type="submit" className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                登录
              </button>
            </form>
            <p className="mt-4 text-center text-gray-400 text-sm">
              还没有账户？ <a href="/register" className="text-teal-400 hover:underline">立即注册</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

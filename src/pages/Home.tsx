import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Zap, Cpu, BookOpen, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const models = [
    { name: 'GPT-4 Turbo', provider: 'OpenAI', desc: '最强大的 GPT 模型', price: '¥0.03/1K tokens' },
    { name: 'Claude 3 Opus', provider: 'Anthropic', desc: '出色的推理能力', price: '¥0.15/1K tokens' },
    { name: 'Gemini Pro', provider: 'Google', desc: 'Google 最新模型', price: '¥0.005/1K tokens' },
    { name: 'DeepSeek Chat', provider: 'DeepSeek', desc: '高性价比中文模型', price: '¥0.001/1K tokens' },
    { name: 'GPT-3.5 Turbo', provider: 'OpenAI', desc: '快速且经济', price: '¥0.003/1K tokens' },
    { name: 'Claude 3 Sonnet', provider: 'Anthropic', desc: '平衡性能与成本', price: '¥0.03/1K tokens' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 text-white">
      {/* Navigation - 用户旅程逻辑 */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <NavLink to="/" className="flex items-center">
              <Zap className="w-8 h-8 text-teal-500" />
              <span className="ml-2 text-xl font-bold">AiquilWeb</span>
            </NavLink>
            
            {/* 用户旅程导航 */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* 1. 价格促销 */}
              <a href="#pricing" className="text-gray-300 hover:text-white transition text-sm">
                价格促销
              </a>
              
              {/* 2. 模型展示 */}
              <a href="#models" className="text-gray-300 hover:text-white transition text-sm">
                模型展示
              </a>
              
              {/* 3. 文档 */}
              <NavLink to="/docs" className="text-gray-300 hover:text-white transition text-sm">
                文档
              </NavLink>
              
              {/* 4. 登录 */}
              <NavLink to="/login" className="text-gray-300 hover:text-white transition text-sm">
                登录
              </NavLink>
              
              {/* 5. 开始使用(注册) */}
              <NavLink to="/register" className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition text-sm">
                开始使用
              </NavLink>
              
              {/* 6. 商务合作(供应商) */}
              <NavLink to="/supplier/register" className="text-teal-400 hover:text-teal-300 transition text-sm border border-teal-500/30 px-3 py-1.5 rounded-lg">
                商务合作
              </NavLink>
            </div>
            
            <button 
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-gray-800 border-t border-gray-700">
            <div className="px-4 py-3 space-y-2">
              <a href="#pricing" className="block py-2 text-gray-300">价格促销</a>
              <a href="#models" className="block py-2 text-gray-300">模型展示</a>
              <NavLink to="/docs" className="block py-2 text-gray-300">文档</NavLink>
              <NavLink to="/login" className="block py-2 text-gray-300">登录</NavLink>
              <NavLink to="/register" className="block py-2 text-teal-400">开始使用</NavLink>
              <NavLink to="/supplier/register" className="block py-2 text-teal-400">商务合作</NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm mb-8">
            <Zap className="w-4 h-4 mr-2" />
            一站式 AI API 服务平台
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            统一接入全球顶尖 AI 模型
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            一个 API 密钥，即可调用 OpenAI、Claude、Gemini 等 20+ 主流 AI 模型。
            <br />
            智能路由、成本优化、稳定可靠。
          </p>
          
          {/* 用户旅程 CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <NavLink 
              to="/register"
              className="flex items-center bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl text-lg font-medium transition"
            >
              免费开始使用
              <ArrowRight className="w-5 h-5 ml-2" />
            </NavLink>
            <NavLink 
              to="/supplier/register"
              className="flex items-center bg-transparent hover:bg-gray-800 text-teal-400 border border-teal-500 px-8 py-4 rounded-xl text-lg font-medium transition"
            >
              成为供应商
            </NavLink>
          </div>
        </div>
      </section>

      {/* 模型展示 Section */}
      <section id="models" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Cpu className="w-12 h-12 text-teal-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">支持的 AI 模型</h2>
            <p className="text-gray-400">一个平台，无限可能</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <div key={model.name} className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-teal-500/50 transition">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{model.name}</h3>
                  <span className="text-xs bg-teal-500/10 text-teal-400 px-2 py-1 rounded">{model.provider}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{model.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-teal-400 font-medium">{model.price}</span>
                  <NavLink to="/docs" className="text-sm text-gray-400 hover:text-white">
                    查看文档 →
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 价格促销 Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">价格促销</h2>
            <p className="text-gray-400">灵活的定价方案，满足不同需求</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* 免费版 */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8">
              <h3 className="text-xl font-semibold mb-2">免费体验</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-bold">¥0</span>
                <span className="text-gray-400 ml-2">/永久</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-400">
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 1,000 次 API 调用</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 3 个基础模型</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 社区支持</li>
              </ul>
              <NavLink to="/register" className="block w-full py-3 text-center bg-gray-700 hover:bg-gray-600 rounded-lg transition">
                免费注册
              </NavLink>
            </div>

            {/* 标准版 - 推荐 */}
            <div className="bg-gradient-to-b from-teal-500/20 to-gray-800 rounded-xl border border-teal-500 p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-teal-500 text-white text-sm rounded-full">
                最受欢迎
              </div>
              <h3 className="text-xl font-semibold mb-2">标准版</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-bold text-teal-400">¥49</span>
                <span className="text-gray-400 ml-2">/月</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-400">
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 100,000 次 API 调用</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 全部 20+ 模型</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 优先技术支持</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 详细用量统计</li>
              </ul>
              <NavLink to="/register" className="block w-full py-3 text-center bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition">
                立即订阅
              </NavLink>
            </div>

            {/* 企业版 */}
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8">
              <h3 className="text-xl font-semibold mb-2">企业版</h3>
              <div className="flex items-baseline mb-4">
                <span className="text-4xl font-bold">¥199</span>
                <span className="text-gray-400 ml-2">/月</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-400">
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 无限 API 调用</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 全部模型 + 定制</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> 7×24 技术支持</li>
                <li className="flex items-center"><span className="text-teal-500 mr-2">✓</span> SLA 保障</li>
              </ul>
              <NavLink to="/register" className="block w-full py-3 text-center bg-gray-700 hover:bg-gray-600 rounded-lg transition">
                联系销售
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* 用户旅程指引 */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-500/10 to-blue-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">开始使用只需 3 步</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">1</div>
                  <div>
                    <h3 className="font-semibold text-white">注册账户</h3>
                    <p className="text-gray-400 text-sm">一分钟完成注册，立即获得 API 密钥</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">2</div>
                  <div>
                    <h3 className="font-semibold text-white">选择模型</h3>
                    <p className="text-gray-400 text-sm">从 20+ 优质模型中选择适合您的</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">3</div>
                  <div>
                    <h3 className="font-semibold text-white">开始调用</h3>
                    <p className="text-gray-400 text-sm">使用标准 OpenAI 格式调用 API</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <NavLink to="/register" className="inline-flex items-center bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg transition">
                  立即注册
                  <ArrowRight className="w-5 h-5 ml-2" />
                </NavLink>
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <pre className="text-sm text-gray-300 overflow-x-auto">
                <code>{`// JavaScript 示例
const response = await fetch(
  'https://api.aiquilweb.com/v1/chat/completions', 
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_API_KEY'
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'user', content: 'Hello!' }
      ]
    })
  }
);

const data = await response.json();
console.log(data.choices[0].message.content);`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 商务合作 CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Users className="w-16 h-16 text-teal-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">成为 AI 模型供应商</h2>
          <p className="text-gray-400 text-lg mb-8">
            加入我们的供应商网络，将您的 AI 模型分发给数千名开发者。<br />
            我们提供完整的结算、统计和技术支持服务。
          </p>
          <NavLink 
            to="/supplier/register"
            className="inline-flex items-center bg-transparent hover:bg-gray-800 text-teal-400 border-2 border-teal-500 px-8 py-4 rounded-xl text-lg font-medium transition"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            申请成为供应商
          </NavLink>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-teal-500" />
                <span className="ml-2 text-lg font-bold">AiquilWeb</span>
              </div>
              <p className="text-gray-400 text-sm">
                一站式 AI API 服务平台，让 AI 调用更简单。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">产品</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#models" className="hover:text-white">模型展示</a></li>
                <li><a href="#pricing" className="hover:text-white">价格促销</a></li>
                <li><NavLink to="/docs" className="hover:text-white">API 文档</NavLink></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">用户</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><NavLink to="/register" className="hover:text-white">开始使用</NavLink></li>
                <li><NavLink to="/login" className="hover:text-white">登录</NavLink></li>
                <li><NavLink to="/profile" className="hover:text-white">个人中心</NavLink></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">合作</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><NavLink to="/supplier/register" className="hover:text-white">商务合作</NavLink></li>
                <li><NavLink to="/supplier/dashboard" className="hover:text-white">供应商后台</NavLink></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © 2026 AiquilWeb. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

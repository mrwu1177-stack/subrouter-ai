import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Zap, Shield, Globe, ChevronRight, Building2 } from 'lucide-react';
import LoginModal from '../components/LoginModal';
import BusinessModal from '../components/BusinessModal';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [businessModalOpen, setBusinessModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Zap className="w-8 h-8 text-teal-500" />
              <span className="ml-2 text-xl font-bold">AiquilWeb</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">功能</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition">定价</a>
              <a href="/docs" className="text-gray-300 hover:text-white transition">文档</a>
              <button 
                onClick={() => setBusinessModalOpen(true)}
                className="text-gray-300 hover:text-white transition flex items-center"
              >
                <Building2 className="w-4 h-4 mr-1" />
                商务合作
              </button>
              <button 
                onClick={() => setLoginModalOpen(true)}
                className="text-gray-300 hover:text-white transition"
              >
                登录
              </button>
              <button 
                onClick={() => setLoginModalOpen(true)}
                className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition"
              >
                开始使用
              </button>
            </div>
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-gray-700">
            <div className="px-4 py-3 space-y-2">
              <a href="#features" className="block py-2 text-gray-300">功能</a>
              <a href="#pricing" className="block py-2 text-gray-300">定价</a>
              <button 
                onClick={() => { setBusinessModalOpen(true); setMobileMenuOpen(false); }}
                className="block py-2 text-gray-300 w-full text-left"
              >
                商务合作
              </button>
              <button 
                onClick={() => { setLoginModalOpen(true); setMobileMenuOpen(false); }}
                className="block py-2 text-gray-300 w-full text-left"
              >
                登录
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm mb-8">
            <Zap className="w-4 h-4 mr-2" />
            AI 模型聚合与 API 网关
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            一站式 AI 模型<br />管理与分发平台
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            统一管理 OpenAI、Claude、Gemini 等多个 AI 模型供应商，通过统一的 API 接口轻松调用，
            实现智能负载均衡和成本优化。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setLoginModalOpen(true)}
              className="flex items-center bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl text-lg font-medium transition"
            >
              免费开始使用
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
            <button 
              onClick={() => setBusinessModalOpen(true)}
              className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-xl text-lg font-medium transition border border-gray-700"
            >
              <Building2 className="w-5 h-5 mr-2" />
              商务合作
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">强大的功能特性</h2>
            <p className="text-gray-400 text-lg">为您的 AI 应用提供完整的基础设施支持</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-teal-500" />}
              title="多供应商聚合"
              description="支持 OpenAI、Anthropic、Google、DeepSeek 等 20+ 主流 AI 模型供应商"
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-teal-500" />}
              title="智能负载均衡"
              description="自动选择最优渠道，支持故障转移和智能重试，确保服务高可用"
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-teal-500" />}
              title="统一 API 接口"
              description="标准化的 OpenAI 兼容接口，一键切换不同模型供应商"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="20+" label="支持的供应商" />
            <StatCard number="1000+" label="活跃用户" />
            <StatCard number="99.9%" label="服务可用性" />
            <StatCard number="24/7" label="技术支持" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">灵活的定价方案</h2>
            <p className="text-gray-400 text-lg">按需付费，透明定价</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <PricingCard 
              name="免费版"
              price="¥0"
              description="适合个人体验"
              features={["1,000 次 API 调用/月", "3 个渠道", "基础模型支持", "社区支持"]}
              onClick={() => setLoginModalOpen(true)}
            />
            <PricingCard 
              name="标准版"
              price="¥49"
              period="/月"
              description="适合小型团队"
              features={["100,000 次 API 调用", "无限渠道", "全模型支持", "优先技术支持", "详细用量统计"]}
              popular
              onClick={() => setLoginModalOpen(true)}
            />
            <PricingCard 
              name="专业版"
              price="¥199"
              period="/月"
              description="适合企业用户"
              features={["无限 API 调用", "无限渠道", "全模型支持", "7×24 技术支持", "自定义域名", "SLA 保障"]}
              onClick={() => setLoginModalOpen(true)}
            />
          </div>
        </div>
      </section>

      {/* Business Cooperation CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-teal-500/10 to-blue-500/10 border-y border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <Building2 className="w-16 h-16 text-teal-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">成为供应商合作伙伴</h2>
          <p className="text-gray-400 text-lg mb-8">
            拥有 AI 模型资源？加入我们的供应商网络，触达更多用户，实现技术变现。
          </p>
          <button 
            onClick={() => setBusinessModalOpen(true)}
            className="inline-flex items-center bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl text-lg font-medium transition"
          >
            <Building2 className="w-5 h-5 mr-2" />
            立即申请合作
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-teal-500/20 to-blue-500/20 rounded-2xl p-12 border border-teal-500/20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">准备好开始了吗？</h2>
          <p className="text-gray-400 text-lg mb-8">立即注册，免费体验所有功能</p>
          <button 
            onClick={() => setLoginModalOpen(true)}
            className="inline-flex items-center bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl text-lg font-medium transition"
          >
            免费注册
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <Zap className="w-6 h-6 text-teal-500" />
              <span className="ml-2 text-lg font-bold">AiquilWeb</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2026 AiquilWeb. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onSwitchToRegister={() => {
          setLoginModalOpen(false);
          window.location.href = '/register';
        }}
      />
      <BusinessModal 
        isOpen={businessModalOpen} 
        onClose={() => setBusinessModalOpen(false)}
      />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 bg-gray-800/50 rounded-2xl border border-gray-700 hover:border-teal-500/50 transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-teal-500 mb-2">{number}</div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}

function PricingCard({ 
  name, price, period = '', description, features, popular = false, onClick 
}: { 
  name: string, price: string, period?: string, description: string, features: string[], popular?: boolean, onClick: () => void 
}) {
  return (
    <div className={`p-8 rounded-2xl border ${popular ? 'bg-teal-500/10 border-teal-500' : 'bg-gray-800/50 border-gray-700'}`}>
      {popular && (
        <div className="inline-block px-3 py-1 bg-teal-500 text-white text-sm rounded-full mb-4">
          最受欢迎
        </div>
      )}
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <div className="flex items-baseline mb-2">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-gray-400 ml-1">{period}</span>
      </div>
      <p className="text-sm text-gray-400 mb-6">{description}</p>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center text-gray-300">
            <svg className="w-5 h-5 text-teal-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <button 
        onClick={onClick}
        className={`block w-full text-center py-3 rounded-lg font-medium transition ${
          popular 
            ? 'bg-teal-500 hover:bg-teal-600 text-white' 
            : 'bg-gray-700 hover:bg-gray-600 text-white'
        }`}
      >
        选择方案
      </button>
    </div>
  );
}

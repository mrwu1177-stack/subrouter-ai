import { useState } from 'react';
import { CreditCard, Wallet, Check, ArrowRight, Bitcoin, Globe, Sparkles } from 'lucide-react';

const packages = [
  { id: 1, name: '基础版', price: 10, tokens: 100000, popular: false },
  { id: 2, name: '标准版', price: 50, tokens: 600000, popular: true },
  { id: 3, name: '专业版', price: 100, tokens: 1500000, popular: false },
  { id: 4, name: '企业版', price: 500, tokens: 10000000, popular: false },
];

const paymentMethods = [
  { id: 'alipay', name: '支付宝', icon: '💳', color: 'blue', description: '即时到账' },
  { id: 'wechat', name: '微信支付', icon: '💬', color: 'green', description: '即时到账' },
  { id: 'yipay', name: '翼支付', icon: '📱', color: 'orange', description: '中国电信' },
  { id: 'stripe', name: 'Stripe', icon: '💳', color: 'purple', description: '国际信用卡' },
  { id: 'crypto', name: '加密货币', icon: '₿', color: 'yellow', description: 'BTC/ETH/USDT' },
];

const cryptoOptions = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', rate: 0.00015 },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', rate: 0.0025 },
  { id: 'usdt', name: 'USDT (ERC20)', symbol: 'USDT', rate: 1 },
];

const history = [
  { id: 1, amount: 50, tokens: 600000, method: '支付宝', status: 'success', date: '2026-03-06 14:30:00' },
  { id: 2, amount: 100, tokens: 1500000, method: 'USDT', status: 'success', date: '2026-02-28 09:15:00' },
  { id: 3, amount: 200, tokens: 3000000, method: 'Stripe', status: 'success', date: '2026-02-15 16:45:00' },
];

export default function TopUp() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [activeTab, setActiveTab] = useState<'packages' | 'custom'>('packages');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [selectedCrypto, setSelectedCrypto] = useState<string>('usdt');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success'>('pending');

  const getPaymentAmount = () => {
    if (activeTab === 'packages') {
      return packages.find(p => p.id === selectedPackage)?.price || 0;
    }
    return parseInt(customAmount) || 0;
  };

  const getCryptoAmount = () => {
    const amount = getPaymentAmount();
    const rate = cryptoOptions.find(c => c.id === selectedCrypto)?.rate || 1;
    return amount * rate;
  };

  const handlePay = () => {
    setShowPaymentModal(true);
    setPaymentStatus('processing');
    // Mock payment processing
    setTimeout(() => {
      setPaymentStatus('success');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">充值中心</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Sparkles className="w-4 h-4" />
          <span>支持多种支付方式</span>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm">当前余额</p>
            <p className="text-4xl font-bold mt-1">¥ 8234.50</p>
            <p className="text-white/70 text-sm mt-2">约等于 8,234,500 tokens</p>
          </div>
          <div className="p-4 bg-white/10 rounded-xl">
            <Wallet className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b dark:border-gray-700">
        <button
          onClick={() => setActiveTab('packages')}
          className={`pb-3 text-sm font-medium transition-colors ${
            activeTab === 'packages'
              ? 'text-teal-600 border-b-2 border-teal-600'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          套餐充值
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`pb-3 text-sm font-medium transition-colors ${
            activeTab === 'custom'
              ? 'text-teal-600 border-b-2 border-teal-600'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          自定义金额
        </button>
      </div>

      {/* Packages */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg.id)}
              className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                selectedPackage === pkg.id
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-teal-300 dark:hover:border-teal-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                  最受欢迎
                </div>
              )}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{pkg.name}</h3>
                <p className="text-3xl font-bold text-teal-600 dark:text-teal-400 mt-2">
                  ¥{pkg.price}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {(pkg.tokens / 10000).toFixed(0)}万 tokens
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                  约 ¥{(pkg.price / pkg.tokens * 10000).toFixed(2)}/万tokens
                </p>
                {selectedPackage === pkg.id && (
                  <div className="mt-4">
                    <span className="inline-flex items-center text-teal-600 dark:text-teal-400">
                      <Check className="w-4 h-4 mr-1" /> 已选择
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Custom Amount */}
      {activeTab === 'custom' && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            充值金额 (元)
          </label>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">¥</span>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
                placeholder="输入金额"
                min={1}
              />
            </div>
            {customAmount && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                ≈ {(parseInt(customAmount) * 10000).toLocaleString()} tokens
              </p>
            )}
          </div>
        </div>
      )}

      {/* Payment Methods */}
      {(selectedPackage || customAmount) && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">选择支付方式</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`flex items-center p-4 border-2 rounded-lg transition-all ${
                  selectedMethod === method.id
                    ? `border-${method.color}-500 bg-${method.color}-50 dark:bg-${method.color}-900/20`
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="text-2xl mr-3">{method.icon}</span>
                <div className="text-left">
                  <p className="font-medium text-gray-900 dark:text-white">{method.name}</p>
                  <p className="text-xs text-gray-500">{method.description}</p>
                </div>
                {selectedMethod === method.id && (
                  <Check className={`w-5 h-5 ml-auto text-${method.color}-500`} />
                )}
              </button>
            ))}
          </div>

          {/* Crypto Options */}
          {selectedMethod === 'crypto' && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">选择加密货币</p>
              <div className="flex space-x-3">
                {cryptoOptions.map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => setSelectedCrypto(crypto.id)}
                    className={`px-4 py-2 rounded-lg border transition ${
                      selectedCrypto === crypto.id
                        ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <p className="font-medium text-gray-900 dark:text-white">{crypto.symbol}</p>
                    <p className="text-xs text-gray-500">
                      {getCryptoAmount().toFixed(6)} {crypto.symbol}
                    </p>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-gray-500">
                <Bitcoin className="w-3 h-3 inline mr-1" />
                加密货币支付需要 1-3 个网络确认
              </p>
            </div>
          )}

          {/* Stripe Info */}
          {selectedMethod === 'stripe' && (
            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <Globe className="w-4 h-4 inline mr-1" />
                支持 Visa、MasterCard、Amex 等国际信用卡
              </p>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">应付金额</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ¥{getPaymentAmount()}
              </p>
              {selectedMethod === 'crypto' && (
                <p className="text-sm text-yellow-600 dark:text-yellow-400">
                  ≈ {getCryptoAmount().toFixed(6)} {selectedCrypto.toUpperCase()}
                </p>
              )}
            </div>
            <button 
              onClick={handlePay}
              disabled={!selectedMethod}
              className="inline-flex items-center px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
            >
              立即支付
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full">
            {paymentStatus === 'processing' && (
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-teal-500/30 border-t-teal-500 rounded-full animate-spin mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">处理中...</h3>
                <p className="text-gray-500 mt-2">正在连接支付网关</p>
              </div>
            )}
            {paymentStatus === 'success' && (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">支付成功</h3>
                <p className="text-gray-500 mt-2">您的账户已充值</p>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="mt-4 px-6 py-2 bg-teal-600 text-white rounded-lg"
                >
                  确定
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recharge History */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">充值记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">金额</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Tokens</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">支付方式</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">时间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {history.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">¥{record.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{record.tokens.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{record.method}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                      成功
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{record.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

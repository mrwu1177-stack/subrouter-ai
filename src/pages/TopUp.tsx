import { useState } from 'react';
import { CreditCard, Wallet, Check, ArrowRight } from 'lucide-react';

const packages = [
  { id: 1, name: '基础版', price: 10, tokens: 100000, popular: false },
  { id: 2, name: '标准版', price: 50, tokens: 600000, popular: true },
  { id: 3, name: '专业版', price: 100, tokens: 1500000, popular: false },
  { id: 4, name: '企业版', price: 500, tokens: 10000000, popular: false },
];

const history = [
  { id: 1, amount: 50, tokens: 600000, method: '支付宝', status: 'success', date: '2026-03-06 14:30:00' },
  { id: 2, amount: 10, tokens: 100000, method: '微信', status: 'success', date: '2026-02-28 09:15:00' },
  { id: 3, amount: 100, tokens: 1500000, method: '支付宝', status: 'success', date: '2026-02-15 16:45:00' },
];

export default function TopUp() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [activeTab, setActiveTab] = useState<'packages' | 'custom'>('packages');

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">充值中心</h1>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-100 text-sm">当前余额</p>
            <p className="text-4xl font-bold mt-1">¥ 8234.50</p>
            <p className="text-primary-200 text-sm mt-2">约等于 8,234,500 tokens</p>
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
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
          }`}
        >
          套餐充值
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`pb-3 text-sm font-medium transition-colors ${
            activeTab === 'custom'
              ? 'text-primary-600 border-b-2 border-primary-600'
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
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                  最受欢迎
                </div>
              )}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{pkg.name}</h3>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400 mt-2">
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
                    <span className="inline-flex items-center text-primary-600 dark:text-primary-400">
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button className="flex items-center justify-center p-4 border-2 border-green-500 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors">
              <span className="text-green-600 font-medium">支付宝</span>
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
              <span className="text-gray-700 dark:text-gray-300 font-medium">微信支付</span>
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-colors">
              <CreditCard className="w-5 h-5 mr-2 text-gray-500" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">银行卡</span>
            </button>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">应付金额</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ¥{activeTab === 'packages' 
                  ? packages.find(p => p.id === selectedPackage)?.price || 0
                  : customAmount || 0
                }
              </p>
            </div>
            <button className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">
              立即支付
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">金额</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tokens</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">支付方式</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">时间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {history.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    ¥{record.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.tokens.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.method}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                      成功
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

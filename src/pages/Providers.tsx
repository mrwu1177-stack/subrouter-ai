import { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Edit2, 
  Trash2, 
  TrendingUp, 
  DollarSign, 
  Zap,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Settings2
} from 'lucide-react';

interface Provider {
  id: string;
  name: string;
  type: string;
  logo?: string;
  baseUrl: string;
  status: 'active' | 'inactive';
  channels: number;
  totalRequests: number;
  models: ProviderModel[];
  config: ProviderConfig;
}

interface ProviderModel {
  id: string;
  name: string;
  ratio: number;
  completionRatio: number;
  status: 'active' | 'inactive';
}

interface ProviderConfig {
  apiVersion?: string;
  organization?: string;
  region?: string;
  customHeaders?: Record<string, string>;
}

const mockProviders: Provider[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    type: 'openai',
    baseUrl: 'https://api.openai.com',
    status: 'active',
    channels: 3,
    totalRequests: 1256789,
    models: [
      { id: 'gpt-4', name: 'GPT-4', ratio: 15, completionRatio: 30, status: 'active' },
      { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', ratio: 10, completionRatio: 20, status: 'active' },
      { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', ratio: 0.5, completionRatio: 1.5, status: 'active' },
      { id: 'gpt-4o', name: 'GPT-4o', ratio: 2.5, completionRatio: 5, status: 'active' },
      { id: 'gpt-4o-mini', name: 'GPT-4o Mini', ratio: 0.075, completionRatio: 0.3, status: 'active' },
    ],
    config: { apiVersion: 'v1' }
  },
  {
    id: 'azure',
    name: 'Azure OpenAI',
    type: 'azure',
    baseUrl: 'https://{resource}.openai.azure.com',
    status: 'active',
    channels: 2,
    totalRequests: 456789,
    models: [
      { id: 'gpt-4', name: 'GPT-4', ratio: 15, completionRatio: 30, status: 'active' },
      { id: 'gpt-35-turbo', name: 'GPT-3.5 Turbo', ratio: 0.5, completionRatio: 1.5, status: 'active' },
    ],
    config: { apiVersion: '2024-02-01', region: 'east-us' }
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    type: 'anthropic',
    baseUrl: 'https://api.anthropic.com',
    status: 'active',
    channels: 2,
    totalRequests: 234567,
    models: [
      { id: 'claude-3-opus', name: 'Claude 3 Opus', ratio: 15, completionRatio: 45, status: 'active' },
      { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', ratio: 3, completionRatio: 9, status: 'active' },
      { id: 'claude-3-haiku', name: 'Claude 3 Haiku', ratio: 0.25, completionRatio: 0.75, status: 'active' },
    ],
    config: { apiVersion: '2023-06-01' }
  },
  {
    id: 'google',
    name: 'Google Gemini',
    type: 'google',
    baseUrl: 'https://generativelanguage.googleapis.com',
    status: 'active',
    channels: 1,
    totalRequests: 123456,
    models: [
      { id: 'gemini-pro', name: 'Gemini Pro', ratio: 0.5, completionRatio: 1.5, status: 'active' },
      { id: 'gemini-ultra', name: 'Gemini Ultra', ratio: 10, completionRatio: 30, status: 'active' },
    ],
    config: { apiVersion: 'v1' }
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    type: 'deepseek',
    baseUrl: 'https://api.deepseek.com',
    status: 'active',
    channels: 2,
    totalRequests: 345678,
    models: [
      { id: 'deepseek-chat', name: 'DeepSeek Chat', ratio: 0.1, completionRatio: 0.3, status: 'active' },
      { id: 'deepseek-coder', name: 'DeepSeek Coder', ratio: 0.1, completionRatio: 0.3, status: 'active' },
    ],
    config: {}
  },
  {
    id: 'moonshot',
    name: 'Moonshot',
    type: 'moonshot',
    baseUrl: 'https://api.moonshot.cn',
    status: 'active',
    channels: 1,
    totalRequests: 89123,
    models: [
      { id: 'moonshot-v1-8k', name: 'Moonshot v1 8K', ratio: 0.6, completionRatio: 1.8, status: 'active' },
      { id: 'moonshot-v1-32k', name: 'Moonshot v1 32K', ratio: 1.2, completionRatio: 3.6, status: 'active' },
    ],
    config: {}
  },
];

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
};

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>(mockProviders);
  const [expandedProvider, setExpandedProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProvider, setEditingProvider] = useState<Provider | null>(null);

  const filteredProviders = providers.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.models.some(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleToggleExpand = (id: string) => {
    setExpandedProvider(expandedProvider === id ? null : id);
  };

  const handleToggleStatus = (id: string) => {
    setProviders(providers.map(p =>
      p.id === id ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } : p
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">供应商管理</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            管理 AI 服务供应商、模型倍率和价格配置
          </p>
        </div>
        <button
          onClick={() => { setEditingProvider(null); setShowModal(true); }}
          className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          添加供应商
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">供应商总数</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{providers.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Zap className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">活跃供应商</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">
                {providers.filter(p => p.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">总请求数</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {formatNumber(providers.reduce((acc, p) => acc + p.totalRequests, 0))}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <DollarSign className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">模型总数</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {providers.reduce((acc, p) => acc + p.models.length, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索供应商或模型..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
      </div>

      {/* Providers List */}
      <div className="space-y-4">
        {filteredProviders.map((provider) => (
          <div key={provider.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
            {/* Provider Header */}
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg">
                  {provider.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{provider.name}</h3>
                    <span className={`ml-3 px-2 py-0.5 text-xs font-medium rounded-full ${
                      provider.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                    }`}>
                      {provider.status === 'active' ? '已启用' : '已禁用'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    {provider.baseUrl} · {provider.channels} 个渠道 · {formatNumber(provider.totalRequests)} 请求
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleToggleExpand(provider.id)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {expandedProvider === provider.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => handleToggleStatus(provider.id)}
                  className={`p-2 ${provider.status === 'active' ? 'text-green-600' : 'text-gray-400'}`}
                >
                  <Zap className="w-5 h-5" />
                </button>
                <button
                  onClick={() => { setEditingProvider(provider); setShowModal(true); }}
                  className="p-2 text-blue-600 hover:text-blue-700"
                >
                  <Settings2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Expanded Models */}
            {expandedProvider === provider.id && (
              <div className="border-t dark:border-gray-700 px-6 py-4">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">模型倍率配置</h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs text-gray-500 dark:text-gray-400">
                        <th className="pb-2 font-medium">模型名称</th>
                        <th className="pb-2 font-medium">输入倍率</th>
                        <th className="pb-2 font-medium">输出倍率</th>
                        <th className="pb-2 font-medium">状态</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {provider.models.map((model) => (
                        <tr key={model.id} className="border-t dark:border-gray-700">
                          <td className="py-3 text-gray-900 dark:text-white font-medium">{model.name}</td>
                          <td className="py-3 text-gray-600 dark:text-gray-400">
                            <div className="flex items-center">
                              <input
                                type="number"
                                value={model.ratio}
                                step="0.1"
                                className="w-20 px-2 py-1 text-right rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                              <span className="ml-1 text-gray-400">×</span>
                            </div>
                          </td>
                          <td className="py-3 text-gray-600 dark:text-gray-400">
                            <div className="flex items-center">
                              <input
                                type="number"
                                value={model.completionRatio}
                                step="0.1"
                                className="w-20 px-2 py-1 text-right rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                              <span className="ml-1 text-gray-400">×</span>
                            </div>
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                              model.status === 'active'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                            }`}>
                              {model.status === 'active' ? '启用' : '禁用'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 flex justify-end">
                  <button className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg">
                    保存倍率配置
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

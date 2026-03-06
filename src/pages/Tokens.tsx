import { useState } from 'react';
import { Plus, Copy, Trash2, Eye, EyeOff, Search } from 'lucide-react';

interface Token {
  id: number;
  name: string;
  key: string;
  models: string[];
  quota: number;
  usedQuota: number;
  createdAt: string;
  expiresAt: string | null;
  status: 'active' | 'expired' | 'disabled';
}

const mockTokens: Token[] = [
  { id: 1, name: '开发测试', key: 'sk-abc123...xyz', models: ['gpt-4', 'gpt-3.5-turbo'], quota: 100000, usedQuota: 23456, createdAt: '2026-03-01', expiresAt: '2026-06-01', status: 'active' },
  { id: 2, name: '生产环境', key: 'sk-def456...uvw', models: ['gpt-4', 'claude-3-opus'], quota: 500000, usedQuota: 156789, createdAt: '2026-02-15', expiresAt: null, status: 'active' },
  { id: 3, name: '内部测试', key: 'sk-ghi789...rst', models: ['gpt-3.5-turbo'], quota: 50000, usedQuota: 49999, createdAt: '2026-01-20', expiresAt: '2026-02-20', status: 'expired' },
];

export default function Tokens() {
  const [tokens, setTokens] = useState<Token[]>(mockTokens);
  const [searchQuery, setSearchQuery] = useState('');
  const [showKey, setShowKey] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板');
  };

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这个令牌吗？')) {
      setTokens(tokens.filter(t => t.id !== id));
    }
  };

  const formatQuota = (quota: number) => {
    if (quota >= 1000000) return `${(quota / 1000000).toFixed(2)}M`;
    if (quota >= 1000) return `${(quota / 1000).toFixed(1)}K`;
    return quota.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">令牌管理</h1>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          创建令牌
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 dark:text-gray-400">令牌总数</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{tokens.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 dark:text-gray-400">活跃令牌</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {tokens.filter(t => t.status === 'active').length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <p className="text-sm text-gray-500 dark:text-gray-400">总消耗额度</p>
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {formatQuota(tokens.reduce((acc, t) => acc + t.usedQuota, 0))}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索令牌名称..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
        />
      </div>

      {/* Tokens Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">名称</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Key</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">模型</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">额度</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">创建时间</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">状态</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredTokens.map((token) => (
                <tr key={token.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{token.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <code className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-600 dark:text-gray-400">
                        {showKey === token.id ? token.key : token.key.slice(0, 12) + '...'}
                      </code>
                      <button
                        onClick={() => setShowKey(showKey === token.id ? null : token.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        {showKey === token.id ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => copyToClipboard(token.key)}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {token.models.map((model) => (
                        <span key={model} className="px-2 py-0.5 text-xs bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded">
                          {model}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {formatQuota(token.usedQuota)} / {formatQuota(token.quota)}
                    </div>
                    <div className="w-24 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1">
                      <div 
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${Math.min((token.usedQuota / token.quota) * 100, 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {token.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      token.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : token.status === 'expired'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                    }`}>
                      {token.status === 'active' ? '正常' : token.status === 'expired' ? '已过期' : '已禁用'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleDelete(token.id)}
                      className="p-1 text-red-600 hover:text-red-700"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">创建新令牌</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">名称</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="输入令牌名称"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">额度限制</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="输入额度限制"
                  defaultValue={100000}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">可用模型</label>
                <div className="space-y-2">
                  {['gpt-4', 'gpt-3.5-turbo', 'claude-3-opus', 'claude-3-sonnet'].map((model) => (
                    <label key={model} className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" defaultChecked />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{model}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setTokens([...tokens, {
                    id: Date.now(),
                    name: '新令牌',
                    key: 'sk-' + Math.random().toString(36).substring(2, 15),
                    models: ['gpt-4'],
                    quota: 100000,
                    usedQuota: 0,
                    createdAt: new Date().toISOString().split('T')[0],
                    expiresAt: null,
                    status: 'active'
                  }]);
                  setShowModal(false);
                }}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
              >
                创建
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

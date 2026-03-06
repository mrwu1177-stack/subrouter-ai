import { useState } from 'react';
import { Plus, Edit2, Trash2, Power, PowerOff, Search } from 'lucide-react';

interface Channel {
  id: number;
  name: string;
  type: string;
  models: string[];
  status: 'active' | 'inactive';
  priority: number;
  weight: number;
  responseTime: string;
  successRate: string;
}

const mockChannels: Channel[] = [
  { id: 1, name: 'OpenAI 官方', type: 'openai', models: ['gpt-4', 'gpt-3.5-turbo'], status: 'active', priority: 1, weight: 100, responseTime: '234ms', successRate: '99.5%' },
  { id: 2, name: 'Azure OpenAI', type: 'azure', models: ['gpt-4', 'gpt-4-turbo'], status: 'active', priority: 2, weight: 80, responseTime: '312ms', successRate: '98.9%' },
  { id: 3, name: 'Claude API', type: 'anthropic', models: ['claude-3-opus', 'claude-3-sonnet'], status: 'active', priority: 3, weight: 60, responseTime: '456ms', successRate: '97.2%' },
  { id: 4, name: 'Gemini Pro', type: 'google', models: ['gemini-pro', 'gemini-ultra'], status: 'inactive', priority: 4, weight: 50, responseTime: '-', successRate: '-' },
  { id: 5, name: 'DeepSeek', type: 'deepseek', models: ['deepseek-chat', 'deepseek-coder'], status: 'active', priority: 5, weight: 40, responseTime: '189ms', successRate: '99.1%' },
];

const channelTypes = [
  { value: 'openai', label: 'OpenAI' },
  { value: 'azure', label: 'Azure OpenAI' },
  { value: 'anthropic', label: 'Anthropic' },
  { value: 'google', label: 'Google Gemini' },
  { value: 'deepseek', label: 'DeepSeek' },
  { value: 'moonshot', label: 'Moonshot' },
  { value: 'qwen', label: '通义千问' },
  { value: 'baichuan', label: '百川' },
];

export default function Channels() {
  const [channels, setChannels] = useState<Channel[]>(mockChannels);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);

  const filteredChannels = channels.filter(channel =>
    channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    channel.models.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleToggleStatus = (id: number) => {
    setChannels(channels.map(ch =>
      ch.id === id ? { ...ch, status: ch.status === 'active' ? 'inactive' : 'active' } : ch
    ));
  };

  const handleDelete = (id: number) => {
    if (confirm('确定要删除这个渠道吗？')) {
      setChannels(channels.filter(ch => ch.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">渠道管理</h1>
        <button
          onClick={() => { setEditingChannel(null); setShowModal(true); }}
          className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          添加渠道
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索渠道名称或模型..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
      </div>

      {/* Channels Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">渠道名称</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">类型</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">模型</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">状态</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">权重</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">响应时间</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">成功率</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredChannels.map((channel) => (
                <tr key={channel.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{channel.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                      {channel.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {channel.models.map((model) => (
                        <span key={model} className="px-2 py-0.5 text-xs bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded">
                          {model}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      channel.status === 'active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
                    }`}>
                      {channel.status === 'active' ? '已启用' : '已禁用'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{channel.weight}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{channel.responseTime}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{channel.successRate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => handleToggleStatus(channel.id)}
                        className={`p-1 rounded ${channel.status === 'active' ? 'text-green-600 hover:text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
                        title={channel.status === 'active' ? '禁用' : '启用'}
                      >
                        {channel.status === 'active' ? <Power className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => { setEditingChannel(channel); setShowModal(true); }}
                        className="p-1 text-blue-600 hover:text-blue-700"
                        title="编辑"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(channel.id)}
                        className="p-1 text-red-600 hover:text-red-700"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <ChannelModal
          channel={editingChannel}
          onClose={() => setShowModal(false)}
          onSave={(channel) => {
            if (editingChannel) {
              setChannels(channels.map(ch => ch.id === channel.id ? channel : ch));
            } else {
              setChannels([...channels, { ...channel, id: Date.now() }]);
            }
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
}

function ChannelModal({ channel, onClose, onSave }: { channel: Channel | null; onClose: () => void; onSave: (channel: Channel) => void }) {
  const [formData, setFormData] = useState<Partial<Channel>>(channel || {
    name: '',
    type: 'openai',
    models: [],
    status: 'active',
    priority: 1,
    weight: 100,
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          {channel ? '编辑渠道' : '添加渠道'}
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">渠道名称</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="输入渠道名称"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">渠道类型</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              {channelTypes.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">权重</label>
            <input
              type="number"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              min={1}
              max={100}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">API Key</label>
            <input
              type="password"
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="输入 API Key"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            取消
          </button>
          <button
            onClick={() => onSave(formData as Channel)}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}

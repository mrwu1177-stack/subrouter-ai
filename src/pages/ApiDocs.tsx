import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Copy, 
  Check, 
  Terminal,
  Book,
  ArrowLeft,
  Key
} from 'lucide-react';

export default function ApiDocs() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('quickstart');

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const curlExample = `curl https://api.aiquilweb.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`;

  const jsExample = `const response = await fetch('https://api.aiquilweb.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    model: 'gpt-4',
    messages: [{ role: 'user', content: 'Hello!' }]
  })
});

const data = await response.json();
console.log(data.choices[0].message.content);`;

  const pythonExample = `import requests

response = requests.post(
    'https://api.aiquilweb.com/v1/chat/completions',
    headers={
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_KEY'
    },
    json={
        'model': 'gpt-4',
        'messages': [{'role': 'user', 'content': 'Hello!'}]
    }
)

data = response.json()
print(data['choices'][0]['message']['content'])`;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center text-gray-300 hover:text-white transition">
                <ArrowLeft className="w-5 h-5 mr-2" />
                返回首页
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-300 hover:text-white">登录</Link>
              <Link to="/register" className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition">
                注册
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab('quickstart')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition text-left ${
                  activeTab === 'quickstart' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                <Terminal className="w-5 h-5 mr-3" />
                快速开始
              </button>
              <button
                onClick={() => setActiveTab('auth')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition text-left ${
                  activeTab === 'auth' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                <Key className="w-5 h-5 mr-3" />
                认证
              </button>
              <button
                onClick={() => setActiveTab('models')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition text-left ${
                  activeTab === 'models' ? 'bg-teal-500/10 text-teal-400' : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                <Book className="w-5 h-5 mr-3" />
                模型列表
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {activeTab === 'quickstart' && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-4">快速开始</h1>
                  <p className="text-gray-400 text-lg">
                    通过简单的几步，即可开始使用 AiquilWeb API 访问多个 AI 模型。
                  </p>
                </div>

                {/* Step 1 */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-3">1</div>
                    <h2 className="text-xl font-semibold text-white">获取 API Key</h2>
                  </div>
                  <p className="text-gray-400 mb-4">
                    注册账户并登录后，在<a href="/profile" className="text-teal-400 hover:underline">个人中心</a>获取您的 API Key。
                  </p>
                  <div className="bg-gray-900 rounded-lg p-4">
                    <code className="text-sm text-gray-300">sk-aiquil-xxxxxxxxxxxxxxxx</code>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-3">2</div>
                    <h2 className="text-xl font-semibold text-white">发送请求</h2>
                  </div>
                  <p className="text-gray-400 mb-4">
                    使用标准的 OpenAI 兼容格式发送请求。
                  </p>

                  {/* Code Examples */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">cURL</span>
                        <button
                          onClick={() => copyCode(curlExample)}
                          className="text-gray-400 hover:text-white"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <code className="text-sm text-gray-300">{curlExample}</code>
                      </pre>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">JavaScript</span>
                      </div>
                      <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <code className="text-sm text-gray-300">{jsExample}</code>
                      </pre>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Python</span>
                      </div>
                      <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <code className="text-sm text-gray-300">{pythonExample}</code>
                      </pre>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold mr-3">3</div>
                    <h2 className="text-xl font-semibold text-white">查看响应</h2>
                  </div>
                  <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm text-gray-300">{`{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "gpt-4",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "Hello! How can I assist you today?"
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 9,
    "completion_tokens": 12,
    "total_tokens": 21
  }
}`}</code>
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'auth' && (
              <div className="space-y-8">
                <h1 className="text-3xl font-bold text-white">认证</h1>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">API Key 认证</h2>
                  <p className="text-gray-400 mb-4">
                    所有 API 请求都需要在 HTTP Header 中携带您的 API Key。
                  </p>
                  <div className="bg-gray-900 rounded-lg p-4">
                    <code className="text-sm text-gray-300">Authorization: Bearer YOUR_API_KEY</code>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'models' && (
              <div className="space-y-8">
                <h1 className="text-3xl font-bold text-white">支持的模型</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'GPT-4', provider: 'OpenAI', description: '最强大的 GPT 模型' },
                    { name: 'GPT-3.5 Turbo', provider: 'OpenAI', description: '快速且经济' },
                    { name: 'Claude 3 Opus', provider: 'Anthropic', description: '出色的推理能力' },
                    { name: 'Claude 3 Sonnet', provider: 'Anthropic', description: '平衡性能与成本' },
                    { name: 'Gemini Pro', provider: 'Google', description: 'Google 最新模型' },
                    { name: 'DeepSeek Coder', provider: 'DeepSeek', description: '代码生成专家' },
                  ].map((model) => (
                    <div key={model.name} className="bg-gray-800 rounded-xl border border-gray-700 p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">{model.name}</h3>
                        <span className="text-xs bg-teal-500/10 text-teal-400 px-2 py-1 rounded">{model.provider}</span>
                      </div>
                      <p className="text-gray-400 text-sm">{model.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

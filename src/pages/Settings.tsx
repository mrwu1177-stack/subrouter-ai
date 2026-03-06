import { useState } from 'react';
import { Save, Bell, Shield, Database, Globe, Mail } from 'lucide-react';

const settingSections = [
  {
    id: 'general',
    name: '通用设置',
    icon: Globe,
    settings: [
      { id: 'site_name', name: '站点名称', type: 'text', value: 'SubRouter AI', description: '网站的显示名称' },
      { id: 'site_description', name: '站点描述', type: 'text', value: 'AI API 管理与分发系统', description: '网站的描述信息' },
    ]
  },
  {
    id: 'security',
    name: '安全设置',
    icon: Shield,
    settings: [
      { id: 'registration', name: '开放注册', type: 'toggle', value: true, description: '是否允许新用户注册' },
      { id: 'email_verify', name: '邮箱验证', type: 'toggle', value: true, description: '注册时是否需要邮箱验证' },
      { id: 'login_attempts', name: '登录尝试次数', type: 'number', value: 5, description: '失败登录尝试次数限制' },
    ]
  },
  {
    id: 'pricing',
    name: '计费设置',
    icon: Database,
    settings: [
      { id: 'default_quota', name: '默认额度', type: 'number', value: 10000, description: '新用户默认额度' },
      { id: 'token_ratio', name: 'Token 倍率', type: 'number', value: 1, description: '计费 Token 倍率' },
    ]
  },
  {
    id: 'notification',
    name: '通知设置',
    icon: Bell,
    settings: [
      { id: 'low_quota_alert', name: '低额度提醒', type: 'toggle', value: true, description: '额度不足时发送提醒' },
      { id: 'alert_threshold', name: '提醒阈值', type: 'number', value: 1000, description: '低于此额度时发送提醒' },
    ]
  },
  {
    id: 'email',
    name: '邮件设置',
    icon: Mail,
    settings: [
      { id: 'smtp_host', name: 'SMTP 服务器', type: 'text', value: 'smtp.example.com', description: 'SMTP 服务器地址' },
      { id: 'smtp_port', name: 'SMTP 端口', type: 'number', value: 587, description: 'SMTP 服务器端口' },
    ]
  },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState('general');
  const [settings, setSettings] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    settingSections.forEach(section => {
      section.settings.forEach(setting => {
        initial[setting.id] = setting.value;
      });
    });
    return initial;
  });

  const handleChange = (id: string, value: any) => {
    setSettings({ ...settings, [id]: value });
  };

  const currentSection = settingSections.find(s => s.id === activeSection);

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">系统设置</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
            <nav className="space-y-1 p-2">
              {settingSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  <section.icon className="w-5 h-5 mr-3" />
                  {section.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            {currentSection && (
              <>
                <div className="flex items-center mb-6">
                  <currentSection.icon className="w-6 h-6 text-primary-600 dark:text-primary-400 mr-3" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{currentSection.name}</h2>
                </div>

                <div className="space-y-6">
                  {currentSection.settings.map((setting) => (
                    <div key={setting.id} className="flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b dark:border-gray-700 last:border-0">
                      <div className="mb-2 sm:mb-0">
                        <label className="text-sm font-medium text-gray-900 dark:text-white">{setting.name}</label>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{setting.description}</p>
                      </div>
                      
                      <div className="sm:w-64">
                        {setting.type === 'toggle' && (
                          <button
                            onClick={() => handleChange(setting.id, !settings[setting.id])}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              settings[setting.id] ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings[setting.id] ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        )}
                        
                        {setting.type === 'text' && (
                          <input
                            type="text"
                            value={settings[setting.id]}
                            onChange={(e) => handleChange(setting.id, e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                          />
                        )}
                        
                        {setting.type === 'number' && (
                          <input
                            type="number"
                            value={settings[setting.id]}
                            onChange={(e) => handleChange(setting.id, parseInt(e.target.value))}
                            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <button className="inline-flex items-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors">
                    <Save className="w-4 h-4 mr-2" />
                    保存设置
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

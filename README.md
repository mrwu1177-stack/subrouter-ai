# SubRouter AI - AI API 管理面板

一个现代化的 AI API 管理前端，类似 subrouter.ai 的功能，基于 new-api 的设计理念。

## 功能特性

- **首页/登录页** - 现代化的登录界面，支持多种登录方式
- **仪表盘** - 数据统计、图表展示、公告通知
- **渠道管理** - 添加/编辑/删除 API 渠道，支持多种模型
- **令牌管理** - 创建和管理 API Key
- **用户管理** - 用户列表、权限管理
- **充值/计费** - 在线充值、套餐购买
- **设置页面** - 系统配置

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router
- Framer Motion
- Recharts
- Radix UI

## 本地开发

### 前置要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

## Railway 部署

### 方法一：使用 Railway CLI

1. 安装 Railway CLI

```bash
npm install -g @railway/cli
```

2. 登录 Railway

```bash
railway login
```

3. 初始化项目

```bash
railway init
```

4. 部署

```bash
railway up
```

### 方法二：通过 GitHub 自动部署

1. 将代码推送到 GitHub 仓库

2. 在 Railway 控制台创建新项目

3. 选择 "Deploy from GitHub repo"

4. 选择你的仓库

5. Railway 会自动检测配置并部署

### 方法三：使用 Dockerfile

Railway 会自动检测 Dockerfile 并使用它来构建和部署应用。

## 项目结构

```
subrouter-app/
├── src/
│   ├── components/          # 组件
│   │   ├── ui/             # UI 组件
│   │   ├── layout.tsx      # 布局组件
│   │   ├── sidebar.tsx     # 侧边栏
│   │   ├── header.tsx      # 顶部导航
│   │   ├── theme-provider.tsx  # 主题提供者
│   │   └── mode-toggle.tsx # 主题切换
│   ├── pages/              # 页面
│   │   ├── login.tsx       # 登录页
│   │   ├── dashboard.tsx   # 仪表盘
│   │   ├── channels.tsx    # 渠道管理
│   │   ├── tokens.tsx      # 令牌管理
│   │   ├── users.tsx       # 用户管理
│   │   ├── billing.tsx     # 充值计费
│   │   └── settings.tsx    # 设置
│   ├── lib/                # 工具函数
│   │   └── utils.ts        # 工具函数
│   ├── App.tsx             # 主应用
│   ├── main.tsx            # 入口文件
│   └── index.css           # 全局样式
├── Dockerfile              # Docker 配置
├── railway.json            # Railway 配置
├── vite.config.ts          # Vite 配置
├── tailwind.config.js      # Tailwind 配置
└── package.json            # 项目依赖
```

## 环境变量

| 变量名 | 描述 | 默认值 |
|--------|------|--------|
| `PORT` | 应用端口 | 3000 |
| `NODE_ENV` | 运行环境 | development |

## 默认登录

- 邮箱：任意邮箱
- 密码：任意密码

系统使用本地存储模拟登录状态。

## 自定义主题

系统支持三种主题模式：
- 浅色模式
- 深色模式
- 跟随系统

点击右上角的主题切换按钮进行切换。

## API 集成

当前版本使用 Mock 数据。要连接到真实的后端 API：

1. 修改 `src/pages/*` 中的数据获取逻辑
2. 将静态数据替换为 API 调用
3. 配置 API 基础 URL

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！

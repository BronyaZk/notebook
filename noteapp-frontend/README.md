# 笔记应用前端

这是一个基于Vue.js的笔记管理应用前端，具有用户登录、笔记管理等功能。

## 功能特性

- 🔐 用户登录认证
- 📝 添加新笔记
- ✏️ 编辑现有笔记
- 🗑️ 删除笔记
- 🔍 搜索笔记
- 📱 响应式设计
- 🎨 现代化UI界面

## 技术栈

- Vue.js 2.x
- Vue Router
- ES6+
- CSS3 (Grid, Flexbox)
- 响应式设计

## 项目结构

```
src/
├── components/          # 可复用组件
│   └── NoteCard.vue    # 笔记卡片组件
├── services/           # API服务
│   ├── authService.js  # 认证服务
│   ├── noteService.js  # 笔记服务
│   ├── httpClient.js   # HTTP客户端
│   └── index.js        # 服务导出
├── views/              # 页面组件
│   ├── Login.vue       # 登录页面
│   └── Home.vue        # 笔记管理主页
├── router/             # 路由配置
│   └── index.js        # 路由定义
└── main.js             # 应用入口
```

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run serve
```

3. 构建生产版本：
```bash
npm run build
```

## 使用说明

### 登录
- 使用提供的测试账号登录：
  - 用户名：liyans，密码：123456
  - 用户名：liuj，密码：123456

### 笔记管理
- **添加笔记**：在顶部表单中输入标题和内容，点击"添加笔记"
- **编辑笔记**：点击笔记卡片上的编辑按钮(✏️)
- **删除笔记**：点击笔记卡片上的删除按钮(🗑️)
- **搜索笔记**：使用搜索框快速查找笔记

### 功能特点
- 自动保存用户登录状态
- 实时搜索笔记内容
- 响应式设计，支持移动端
- 优雅的加载状态和错误处理

## API接口

应用需要以下后端API接口：

- `POST /api/auth/login` - 用户登录
- `GET /api/notes` - 获取笔记列表
- `POST /api/notes` - 创建新笔记
- `PUT /api/notes/:id` - 更新笔记
- `DELETE /api/notes/:id` - 删除笔记

## 开发说明

### 添加新功能
1. 在`src/services/`中添加新的服务文件
2. 在`src/views/`中创建新的页面组件
3. 在`src/router/index.js`中添加路由配置

### 样式定制
- 使用CSS变量定义主题色彩
- 支持响应式断点：768px, 480px
- 使用CSS Grid和Flexbox布局

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 许可证

MIT License

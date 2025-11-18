# qulianding

聊天机器人工具助手后端服务

## 功能说明

这是一个 Node.js 后端服务，用于接收聊天机器人的请求，执行工具函数，并通过 webhook 返回结果。

## 项目结构

```
qulianding/
├── server.js              # 主服务文件
├── tools/                 # 工具函数目录
│   ├── executor.js       # 工具执行器（解析和执行命令）
│   ├── sum.js            # 求和工具
│   └── calculate.js      # 计算工具
├── utils/                 # 工具函数目录
│   └── webhook.js        # Webhook 调用模块
├── package.json          # 项目配置
└── .env                  # 环境变量配置（需要创建）
```

## 安装

```bash
npm install
```

## 配置

1. 复制环境变量示例文件（如果存在）：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，配置以下变量：
```
WEBHOOK_URL=your_webhook_url_here
PORT=3000
```

## 运行

### 开发模式（使用 nodemon，自动重启）
```bash
npm run dev
```

### 生产模式
```bash
npm start
```

服务默认运行在 `http://localhost:3000`

## API 接口

### POST /api/webhook

接收聊天机器人的请求。

**请求参数：**
```json
{
  "msgtype": "text",
  "text": { "content": "@工具小助手 求和 1,2,3" },
  "mentioned_list": ["工具小助手的机器人名字"],
  "senderId": "发送者ID",
  "conversationId": "群聊ID"
}
```

**响应：**
```json
{
  "success": true,
  "message": "工具执行成功",
  "result": "计算结果: 1 + 2 + 3 = 6"
}
```

### GET /health

健康检查接口。

**响应：**
```json
{
  "status": "ok",
  "message": "服务运行正常"
}
```

## 支持的工具

### 1. 求和工具

计算多个数字的和。

**格式：**
- `求和 1,2,3`
- `sum 1,2,3`

**示例：**
```
@工具小助手 求和 1,2,3,4,5
```

**结果：**
```
计算结果: 1 + 2 + 3 + 4 + 5 = 15
```

### 2. 计算工具

计算数学表达式。

**格式：**
- `计算 1+2*3`
- `calculate 1+2*3`

**示例：**
```
@工具小助手 计算 10+20*2
```

**结果：**
```
计算结果: 10+20*2 = 50
```

### 3. 工时计算工具

根据出勤天数计算工时。计算公式：出勤天数 × 4.26

**格式：**
- `工时 20`
- `workhours 20`
- `计算工时 20`

**示例：**
```
@工具小助手 工时 20
```

**结果：**
```
工时计算: 出勤天数 20 天 × 4.26 = 85.2 小时
```

## 工作流程

1. 聊天机器人发送请求到 `/api/webhook` 接口
2. 服务解析请求中的文本内容，提取工具命令
3. 执行对应的工具函数
4. 通过 webhook 将结果发送回聊天机器人
5. 返回执行结果给调用方

## 扩展工具

要添加新的工具函数：

1. 在 `tools/` 目录下创建新的工具文件（如 `tools/myTool.js`）
2. 在 `tools/executor.js` 中添加对应的解析和执行逻辑
3. 更新帮助信息

## 注意事项

- 确保 `.env` 文件中配置了正确的 `WEBHOOK_URL`
- 计算工具使用了 `Function` 构造函数，在生产环境中建议使用更安全的表达式解析库
- 服务会自动处理 @提及，提取实际命令内容

## 开发

使用 nodemon 进行开发，代码修改后自动重启：

```bash
npm run dev
```

## 部署到 Vercel

项目已配置好 Vercel 部署，可以直接部署：

### 方法一：通过 Vercel CLI

1. 安装 Vercel CLI：
```bash
npm i -g vercel
```

2. 在项目目录下登录并部署：
```bash
vercel
```

3. 配置环境变量：
```bash
vercel env add WEBHOOK_URL
```

### 方法二：通过 Vercel 网站

1. 将代码推送到 GitHub/GitLab/Bitbucket
2. 在 [Vercel](https://vercel.com) 导入项目
3. 在项目设置中添加环境变量：
   - `WEBHOOK_URL`: 你的 webhook 链接
4. 点击部署

### 注意事项

- Vercel 会自动检测 `vercel.json` 配置文件
- 环境变量需要在 Vercel 项目设置中配置，不能使用 `.env` 文件
- 部署后，接口地址为：`https://your-project.vercel.app/api/webhook`

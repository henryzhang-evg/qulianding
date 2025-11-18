const express = require('express');
const dotenv = require('dotenv');
const { parseAndExecuteTool } = require('./tools/executor');
const { sendWebhook } = require('./utils/webhook');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());

// 健康检查接口
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '服务运行正常' });
});

// 主接口：接收聊天机器人的请求
app.post('/api/webhook', async (req, res) => {
  try {
    const { msgtype, text, mentioned_list, senderId, conversationId } = req.body;

    // 验证必要参数
    if (!text || !text.content) {
      return res.status(400).json({ 
        error: '缺少必要参数: text.content' 
      });
    }

    // 提取文本内容
    const content = text.content.trim();
    
    // 移除 @ 提及，提取实际命令
    let command = content;
    if (mentioned_list && mentioned_list.length > 0) {
      // 移除所有 @提及 和机器人名字
      mentioned_list.forEach(name => {
        command = command.replace(new RegExp(`@${name}`, 'gi'), '').trim();
        command = command.replace(new RegExp(name, 'gi'), '').trim();
      });
    }

    console.log(`收到请求 - 发送者: ${senderId}, 群聊: ${conversationId}, 命令: ${command}`);

    // 执行工具函数
    const result = await parseAndExecuteTool(command);

    // 调用 webhook 发送结果
    if (process.env.WEBHOOK_URL) {
      await sendWebhook({
        msgtype: 'text',
        text: {
          content: result
        },
        conversationId: conversationId
      });
    } else {
      console.warn('警告: WEBHOOK_URL 未配置，结果将不会发送');
    }

    // 返回成功响应
    res.json({
      success: true,
      message: '工具执行成功',
      result: result
    });

  } catch (error) {
    console.error('处理请求时出错:', error);
    
    // 发送错误消息到 webhook
    if (process.env.WEBHOOK_URL && req.body.conversationId) {
      try {
        await sendWebhook({
          msgtype: 'text',
          text: {
            content: `执行失败: ${error.message}`
          },
          conversationId: req.body.conversationId
        });
      } catch (webhookError) {
        console.error('发送错误消息到 webhook 失败:', webhookError);
      }
    }

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 导出 Express 应用（Vercel 需要）
module.exports = app;

// 本地开发时启动服务器（Vercel 部署时不会执行）
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`健康检查: http://localhost:${PORT}/health`);
    console.log(`主接口: http://localhost:${PORT}/api/webhook`);
    if (!process.env.WEBHOOK_URL) {
      console.warn('⚠️  警告: 请在 .env 文件中配置 WEBHOOK_URL');
    }
  });
}


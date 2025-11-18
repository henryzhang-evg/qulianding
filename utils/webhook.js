const axios = require('axios');

/**
 * 发送消息到 webhook
 * @param {Object} message - 消息对象
 * @param {string} message.msgtype - 消息类型
 * @param {Object} message.text - 文本内容
 * @param {string} message.conversationId - 群聊ID
 * @returns {Promise<void>}
 */
async function sendWebhook(message) {
  const webhookUrl = process.env.WEBHOOK_URL;

  if (!webhookUrl) {
    throw new Error('WEBHOOK_URL 未配置');
  }

  try {
    const response = await axios.post(webhookUrl, message, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10秒超时
    });

    console.log('Webhook 发送成功:', response.status);
    return response.data;
  } catch (error) {
    if (error.response) {
      // 服务器返回了错误状态码
      throw new Error(`Webhook 请求失败: ${error.response.status} - ${error.response.statusText}`);
    } else if (error.request) {
      // 请求已发出但没有收到响应
      throw new Error('Webhook 请求超时或网络错误');
    } else {
      // 其他错误
      throw new Error(`Webhook 请求失败: ${error.message}`);
    }
  }
}

module.exports = {
  sendWebhook
};


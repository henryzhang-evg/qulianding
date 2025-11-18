帮我我用node实现后端服务，提供一个接口 我的聊天机器人会调用这个接口，接口内执行一些工具函数，并生成执行结果，再调用webhook，发送消息结果给我

### 这是请求参数
```
{
  "msgtype": "text",
  "text": { "content": "@工具小助手 求和 1,2,3" },
  "mentioned_list": ["工具小助手的机器人名字"], // 被艾特的对象
  "senderId": "发送者ID",
  "conversationId": "群聊ID"
}
```

### webhook链接
webhook链接我自己配置
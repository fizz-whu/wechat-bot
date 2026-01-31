# 微信聊天机器人

一个使用 Wechaty 构建的简单微信机器人，可以发送和接收消息。

## 环境要求

- Node.js >= 16 ✅ (你的版本: v25.5.0)
- npm >= 7 ✅ (你的版本: 11.8.0)

## 安装

依赖已安装完成。

## 使用方法

### 1. 基础版本 (bot.js)

监听所有消息：

```bash
node bot.js
```

功能：
- 扫码登录微信
- 实时接收和显示所有消息
- 显示发送者、内容、时间

### 2. 发送消息版本 (send-message.js)

自动发送消息：

```bash
node send-message.js
```

功能：
- 扫码登录微信
- 登录后自动发送消息给指定联系人
- 支持群组消息
- 支持自动回复（收到"ping"自动回复"pong"）

### 自定义发送消息

编辑 `send-message.js`，修改这些行：

```javascript
const contactName = '请输入联系人名称'  // 改成你要发送给的好友/群组名称
const messageText = '这是一条测试消息，来自微信机器人'  // 改成你要发送的消息
```

## 常用功能

### 查找联系人
```javascript
const contact = await bot.Contact.find({ name: '联系人名称' })
```

### 查找群组
```javascript
const room = await bot.Room.find({ topic: '群组名称' })
```

### 发送文字消息
```javascript
await contact.say('你好！')
await room.say('大家好！')
```

### 发送图片/文件
```javascript
import { FileBox } from 'wechaty'
const fileBox = FileBox.fromFile('/path/to/image.jpg')
await contact.say(fileBox)
```

### @群成员
```javascript
const contact = await bot.Contact.find({ name: '成员名称' })
await room.say('你好', contact)  // 会 @该成员
```

## 协议说明

当前使用 **Web 协议** (`wechaty-puppet-wechat4u`)：
- ✅ 免费使用
- ⚠️ 有调用限制
- ⚠️ 可能被微信限制或封号

如需更稳定的协议，可以申请 iPad 协议 token。

## 注意事项

1. **首次使用需要扫码登录**
2. **不要频繁发送消息**，避免被微信封号
3. **Web 协议不稳定**，建议用于学习和测试
4. **生产环境建议**：使用云VPS + iPad协议

## 故障排查

### 扫码后登录失败
- 尝试重新运行程序
- 检查网络连接
- 可能是微信限制了该IP

### 收不到消息
- 确认已登录
- 检查微信是否在后台运行

### npm 安装慢
- 使用国内镜像源：
```bash
npm config set registry https://registry.npmmirror.com
```

## 更多文档

- [Wechaty 官方文档](https://wechaty.js.org/)
- [Wechaty GitHub](https://github.com/wechaty/wechaty)
- [API 参考](https://wechaty.github.io/wechaty/)

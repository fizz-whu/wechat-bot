import { WechatyBuilder } from 'wechaty'

// 发送消息给指定联系人
async function sendMessageToContact(bot, contactName, messageText) {
  try {
    const contact = await bot.Contact.find({ name: contactName })

    if (!contact) {
      console.log(`❌ 未找到联系人: ${contactName}`)
      return false
    }

    await contact.say(messageText)
    console.log(`✅ 消息已发送给 ${contactName}: ${messageText}`)
    return true
  } catch (error) {
    console.error('发送消息失败:', error)
    return false
  }
}

// 发送消息到指定群组
async function sendMessageToRoom(bot, roomTopic, messageText) {
  try {
    const room = await bot.Room.find({ topic: roomTopic })

    if (!room) {
      console.log(`❌ 未找到群组: ${roomTopic}`)
      return false
    }

    await room.say(messageText)
    console.log(`✅ 消息已发送到群组 ${roomTopic}: ${messageText}`)
    return true
  } catch (error) {
    console.error('发送消息失败:', error)
    return false
  }
}

// 主函数
async function main() {
  const bot = WechatyBuilder.build({
    name: 'my-wechat-sender',
    puppet: 'wechaty-puppet-wechat4u',
  })

  bot
    .on('scan', (qrcode, status) => {
      console.log('========================================')
      console.log('请使用微信扫描二维码登录:')
      console.log(`状态: ${status}`)
      console.log(`二维码链接: https://wechaty.js.org/qrcode/${encodeURIComponent(qrcode)}`)
      console.log('========================================')
    })
    .on('login', async user => {
      console.log(`\n✅ 登录成功! 用户: ${user.name()}`)
      console.log('========================================')

      // 等待3秒后尝试发送消息
      await new Promise(resolve => setTimeout(resolve, 3000))

      // 示例：发送消息给联系人
      // 修改这里的联系人名称和消息内容
      const contactName = '请输入联系人名称'
      const messageText = '这是一条测试消息，来自微信机器人'

      await sendMessageToContact(bot, contactName, messageText)

      console.log('\n提示: 你可以修改代码中的联系人名称和消息内容')
      console.log('========================================')
    })
    .on('logout', user => {
      console.log(`❌ 用户 ${user.name()} 已登出`)
    })
    .on('message', async message => {
      console.log(`\n📩 收到消息:`)
      console.log(`   来自: ${message.from()?.name() || '未知'}`)
      console.log(`   内容: ${message.text()}`)
      console.log(`   时间: ${message.date()}`)

      // 如果消息包含"ping"，自动回复"pong"
      if (message.text().toLowerCase() === 'ping') {
        await message.say('pong 🏓')
        console.log('   已自动回复: pong 🏓')
      }
    })
    .on('error', error => {
      console.error('发生错误:', error)
    })

  await bot.start()
  console.log('机器人已启动，等待扫码登录...')
}

main().catch(console.error)

import { WechatyBuilder } from 'wechaty'

const wechaty = WechatyBuilder.build({
  name: 'my-wechat-bot',
  puppet: 'wechaty-puppet-wechat4u', // 使用免费的Web协议
})

wechaty
  .on('scan', (qrcode, status) => {
    console.log('========================================')
    console.log('请使用微信扫描二维码登录:')
    console.log(`状态: ${status}`)
    console.log(`二维码链接: https://wechaty.js.org/qrcode/${encodeURIComponent(qrcode)}`)
    console.log('========================================')
  })
  .on('login', user => {
    console.log(`✅ 登录成功! 用户: ${user.name()}`)
    console.log('现在可以向好友或群组发送消息了')
  })
  .on('logout', user => {
    console.log(`❌ 用户 ${user.name()} 已登出`)
  })
  .on('message', async message => {
    console.log(`\n📩 收到消息:`)
    console.log(`   来自: ${message.from()?.name() || '未知'}`)
    console.log(`   内容: ${message.text()}`)
    console.log(`   时间: ${message.date()}`)
  })
  .on('error', error => {
    console.error('发生错误:', error)
  })

// 启动机器人
wechaty.start()
  .then(() => console.log('机器人已启动，等待扫码登录...'))
  .catch(error => console.error('启动失败:', error))

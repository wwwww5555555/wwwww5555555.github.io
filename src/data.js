// ★ 唯一维护点：改这里就能增删改工具与个人资料
// 链接只放官网 / GitHub，不放下载直链

export const SITE_DATA = {
  profile: {
    name: 'IUR0AHX',
    tagline: '', // 用户没有 tagline，留空则显示默认副标题
    email: '3309767885@qq.com',
    github: 'https://github.com/wwwww5555555',
    avatar: null, // null = 显示文字首字母；可填图片路径
  },
  categories: [
    {
      id: 'plugins',
      name: '插件 / AI Agent Skills',
      icon: '◈',
      desc: '好用的插件，以及给 Claude Code / Cursor 用的技能包',
      tools: [
        {
          name: 'Claude Code',
          url: 'https://www.anthropic.com/claude-code',
          desc: 'Anthropic 官方的 AI 编程助手命令行工具',
          tags: ['AI', '开发工具'],
        },
        {
          name: 'anthropics/skills',
          url: 'https://github.com/anthropics/skills',
          desc: 'Anthropic 官方维护的 Agent Skills 示例仓库',
          tags: ['AI', 'Skills', 'GitHub'],
        },
        {
          name: 'React Bits',
          url: 'https://reactbits.dev',
          desc: '可复制进项目的 React 动效组件与背景库',
          tags: ['前端', 'AI', '组件'],
        },
        {
          name: 'awesome-claude-code',
          url: 'https://github.com/hesreallyhim/awesome-claude-code',
          desc: 'Claude Code 相关资源的Awesome 合集',
          tags: ['AI', 'GitHub'],
        },
      ],
    },
    {
      id: 'apps',
      name: '手机 / 电脑小软件',
      icon: '▣',
      desc: '日常在用的桌面端与移动端小工具',
      tools: [
        {
          name: '7-Zip',
          url: 'https://www.7-zip.org',
          desc: '开源免费的高压缩比解压缩工具',
          tags: ['桌面', '效率'],
        },
        {
          name: 'VLC media player',
          url: 'https://www.videolan.org/vlc/',
          desc: '开源跨平台媒体播放器，几乎通吃所有格式',
          tags: ['桌面', '影音'],
        },
        {
          name: 'Bitwarden',
          url: 'https://bitwarden.com',
          desc: '开源密码管理器，多端同步',
          tags: ['桌面', '手机', '安全'],
        },
      ],
    },
  ],
}

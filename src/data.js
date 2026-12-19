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
      desc: '好用的插件，以及给 Claude Code / Cursor 用的 AI Agent Skills',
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
          desc: 'Claude Code 相关资源的 Awesome 合集',
          tags: ['AI', 'GitHub'],
        },
        {
          name: 'Orca',
          url: 'https://github.com/stablyai/orca',
          desc: '开源多 Agent 桌面工作台，用 Git worktree 让多个 AI 并行开发',
          tags: ['AI', '开源', '效率'],
        },
        {
          name: 'grill',
          url: 'https://github.com/nagi-studio/skills',
          desc: '分轮追问你的计划直到重要未知暴露，给想法做压力测试',
          tags: ['Skills', '思考'],
        },
        {
          name: 'prove-it',
          url: 'https://github.com/nagi-studio/skills',
          desc: '让 agent 拿证据交差，而不是只说一句「做好了」',
          tags: ['Skills', '质量'],
        },
        {
          name: 'architect',
          url: 'https://github.com/nagi-studio/skills',
          desc: '技术选型：比较两三套方案并推荐一套，用于框架/数据库/部署决策',
          tags: ['Skills', '架构'],
        },
        {
          name: 'de-slop',
          url: 'https://github.com/nagi-studio/skills',
          desc: '给界面去 AI 味：截图对照清单逐条查、做减法',
          tags: ['Skills', '设计'],
        },
        {
          name: 'fy-code-animation',
          url: 'https://gitee.com/Akillll-DuoHe/fy-code-animation',
          desc: '把中文文案做成有表达、有统一审美、前后连贯的代码动画',
          tags: ['Skills', '动画', '视频'],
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

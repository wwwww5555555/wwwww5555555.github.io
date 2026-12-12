# IUR0AHX 工具箱

静态工具导航站。React + Vite 构建，产出纯静态文件。

**当前线上地址：https://wwwww5555555.github.io/**（GitHub Pages，GitHub Actions 自动部署）

> 注：原计划的 Debian 13 + Nginx + 樱花 FRP 自有服务器方案见文末「备选：自有服务器部署」，目前未启用。

## 本地开发

```bash
npm install
npm run dev      # 本地预览 http://localhost:5173
npm run build    # 产出 dist/ 目录
npm run preview  # 预览构建结果
```

## 改内容（唯一维护点：`src/data.js`）

- **改个人资料**：编辑 `profile`（名字、邮箱、GitHub）。没有 tagline 就保持 `tagline: ''`。
- **加工具**：在对应 `categories[].tools` 数组里加一条：
  ```js
  { name: '工具名', url: 'https://官网或GitHub', desc: '一句话说明', tags: ['标签'] }
  ```
- **加分类**：复制一个 category 对象，给一个新的 `id`。
- **链接规则**：只放官网 / GitHub，**不放下载直链**（不分发文件）。
- 改完提交推送即可，线上自动更新（见下）。

## 部署：GitHub Pages（当前生效）

仓库：`github.com/wwwww5555555/wwwww5555555.github.io`

**日常更新流程（改内容后）：**
```bash
git add -A
git commit -m "更新工具清单"
git push
```
push 到 `main` 后，`.github/workflows/deploy.yml` 会自动 `npm ci` → `npm run build` → 发布 `dist/`。
约 30 秒后刷新 https://wwwww5555555.github.io/ 即可看到更新。不需要本地 `npm run build`，也不需要手动传文件。

**工作流说明：**
- 构建产物不入库（`.gitignore` 排除了 `dist/` 和 `node_modules/`），只提交源码
- Pages 的 Source 已设为 **GitHub Actions**（仓库 Settings → Pages 可核对）
- 若某次部署失败，在 Actions 页看日志；也可在 Actions 页手动 `Run workflow` 重发

**换设备继续维护：**
```bash
git clone https://github.com/wwwww5555555/wwwww5555555.github.io.git
cd wwwww5555555.github.io
npm install    # 然后改 src/data.js → commit → push
```

## 备选：部署到 Debian 13 服务器（目前未启用）

1. 安装 Nginx：
   ```bash
   sudo apt update && sudo apt install -y nginx
   ```
2. 把 `dist/` 内容放到站点目录：
   ```bash
   sudo rsync -av --delete dist/ /var/www/personal-site/
   ```
3. Nginx 站点配置（`/etc/nginx/sites-available/personal-site`）：
   ```nginx
   server {
       listen 127.0.0.1:8080;
       root /var/www/personal-site;
       index index.html;
       location / { try_files $uri $uri/ /index.html; }
       gzip on;
       gzip_types text/css application/javascript text/html;
       location ~* \.(js|css|svg)$ { expires 7d; }
   }
   ```
   ```bash
   sudo ln -s /etc/nginx/sites-available/personal-site /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
4. 装 frpc（Debian 13 支持）：`uname -m` → x86_64 选 amd64 / aarch64 选 arm64，
   从樱花官网 natfrp.com「软件下载」复制链接：
   ```bash
   sudo mkdir -p /usr/local/bin && cd /usr/local/bin
   sudo curl -Lo frpc <官网复制的下载链接>
   sudo chmod 755 frpc && frpc -v
   ```
   用樱花定制版 frpc，别用 GitHub 原版。
5. 樱花 FRP 控制台：实名 → 创建 HTTP 隧道（local_port=8080）→ 申请 `nyat.app` 子域 → 实测能否 HTTPS 访问。
   - 不能 HTTPS：先用 http，或 Nginx 配 Let's Encrypt（需买域名），或升级樱花 VIP。
6. frpc 开机自启（运维练习点）：写 systemd unit 后 `systemctl enable --now frpc`。

## 以后更新工具

改 `src/data.js` → `npm run build` → `rsync dist/ 到服务器` → 浏览器强刷（Ctrl+F5）。

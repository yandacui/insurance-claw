# Insurance Claw 外网部署指南

## 方案一：Vercel 部署（推荐 ⭐）

### 为什么选择 Vercel？
- ✅ **完全免费**
- ✅ **自动 HTTPS**
- ✅ **全球 CDN 加速**
- ✅ **自动持续部署**
- ✅ **一键部署，3分钟上线**

### 部署步骤：

#### 1. 注册 Vercel 账号（如果还没有）
访问：https://vercel.com/signup
使用 GitHub、GitLab 或邮箱注册（推荐 GitHub）

#### 2. 通过命令行部署（最快）

在项目目录运行：
```bash
cd /Users/yolanda.cui/WorkSpace/广荣/保险/insurance-assistant
vercel
```

首次使用会提示登录，按照提示操作：
- 选择登录方式（推荐 GitHub）
- 浏览器会自动打开，授权登录
- 回到终端，按提示完成部署

**部署过程中的选项：**
- Set up and deploy? → **Yes**
- Which scope? → 选择你的账号
- Link to existing project? → **No**
- Project name? → **insurance-claw**（或任意名称）
- Directory? → **按回车**（使用当前目录）
- Override settings? → **No**

部署完成后，会显示：
```
✅ Deployment complete!
🔗 Preview: https://insurance-claw-xxxxx.vercel.app
```

#### 3. 通过网页部署（图形界面）

如果不想用命令行，也可以：

1. 访问 https://vercel.com/new
2. 导入 Git 仓库（需要先将代码推送到 GitHub）
3. 或者直接拖拽项目文件夹到网页
4. 点击 "Deploy" 按钮
5. 等待 1-2 分钟即可完成

### 访问你的应用
部署成功后，你会得到一个永久的外网地址：
```
https://insurance-claw-xxxxx.vercel.app
```

可以：
- 📱 用手机扫码访问
- 💻 分享给演示对象
- 🌍 任何地方都能访问

### 更新部署
修改代码后，再次运行 `vercel` 即可自动更新。

---

## 方案二：使用 ngrok（临时演示）

如果只是临时演示（几小时），可以用 ngrok：

### 步骤：
1. 确保开发服务器在运行：
   ```bash
   npm run dev
   ```

2. 新开一个终端，运行：
   ```bash
   ngrok http 3000
   ```

3. 复制显示的外网地址（如 `https://xxxx.ngrok.io`）

### 注意：
- ⚠️ 关闭终端后链接失效
- ⚠️ 免费版有访问次数限制
- ⚠️ URL 每次重启都会变化

---

## 方案三：部署到自己的服务器

如果你有云服务器（阿里云、腾讯云等）：

### 1. 构建生产版本
```bash
npm run build
```

### 2. 启动生产服务
```bash
npm start
```

### 3. 配置 Nginx 反向代理
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 推荐方案对比

| 方案 | 速度 | 稳定性 | 费用 | 适用场景 |
|------|------|--------|------|----------|
| **Vercel** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 免费 | **正式演示、长期使用** ✅ |
| ngrok | ⭐⭐⭐ | ⭐⭐⭐ | 免费 | 临时测试 |
| 自建服务器 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 付费 | 企业部署 |

## 演示建议

使用 **Vercel** 部署后：
1. 生成二维码（可用在线工具：https://qr.io）
2. 打印或展示二维码
3. 演示时让观众扫码访问
4. URL 永久有效，随时可以访问

---

**需要帮助？**
- Vercel 文档：https://vercel.com/docs
- Next.js 部署：https://nextjs.org/docs/deployment

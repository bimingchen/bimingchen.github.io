# 🌉 桥梁网免费域名部署指南

## 🚀 快速部署（推荐）

### 立即可用：GitHub Pages 免费域名

1. **运行自动部署脚本**
   ```bash
   ./deploy.sh
   ```

2. **手动创建 GitHub 仓库**
   - 访问：https://github.com/new
   - 仓库名称：`qiaoliangwang`
   - 选择：Public（公开）
   - 不要勾选初始化选项
   - 点击 "Create repository"

3. **推送代码**
   ```bash
   git remote add origin https://github.com/bimingchen/qiaoliangwang.git
   git branch -M main
   git push -u origin main
   ```

4. **启用 GitHub Pages**
   - 进入仓库：Settings → Pages
   - Source：选择 "Deploy from a branch"
   - Branch：选择 "main"
   - 文件夹："/ (root)"
   - 点击 Save

5. **访问网站**
   网址：https://bimingchen.github.io/qiaoliangwang

## 🌐 免费自定义域名方案

### 方案一：EU.org 免费域名（推荐）

1. **申请域名**
   - 访问：https://nic.eu.org
   - 注册账户并登录
   - 申请子域名：`qiaoliangwang.eu.org`
   - 填写用途描述："桥梁社区交流平台"

2. **配置 GitHub**
   - 仓库设置 → Pages → Custom domain
   - 输入：`qiaoliangwang.eu.org`
   - GitHub 会自动创建 CNAME 文件

3. **DNS 配置**
   域名批准后，添加记录：
   ```
   qiaoliangwang.eu.org -> bimingchen.github.io
   ```

### 方案二：其他免费域名服务

- **Freenom**：.tk/.ml/.ga 等（目前暂停注册）
- **DuckDNS**：动态DNS服务
- **No-IP**：免费子域名服务

## 📁 完整文件清单

```
桥梁网/
├── index.html          # 网站主页
├── styles.css          # 样式文件
├── script.js           # 交互逻辑
├── deploy.sh           # 自动部署脚本
├── create-repo.bat     # Windows 批处理脚本
├── README.md           # 项目说明
├── DEPLOY.md           # 部署指南
└── 主页.png            # 网站截图
```

## 🎯 网站功能特性

- 👤 用户注册登录系统
- 📝 动态发布功能
- 💬 社区互动交流
- 📧 私信功能
- 👥 成员列表
- ⚙️ 个人设置
- 📱 响应式设计
- 💾 本地数据存储

## 🔧 故障排除

### GitHub Pages 问题
- **部署失败**：检查仓库是否为 Public
- **404错误**：等待 2-5 分钟部署生效
- **样式丢失**：检查 CSS 文件路径

### 域名问题
- **域名未生效**：等待 DNS 传播（24-48小时）
- **CNAME错误**：检查域名解析配置
- **HTTPS证书**：GitHub 会自动配置

## 📞 最终访问地址

| 域名类型 | 访问地址 | 状态 |
|---------|----------|------|
| GitHub Pages | https://bimingchen.github.io/qiaoliangwang | 立即可用 |
| 自定义域名 | https://qiaoliangwang.eu.org | 申请中 |

---

🎉 **恭喜！您的桥梁网社区平台即将上线！**

📱 支持手机、电脑完美适配
🔒 数据本地存储，保护隐私
🚀 一键部署，无需服务器
# 乌托邦 VIP 邀请函生成器

静态邀请函生成网站，部署到 Cloudflare Pages。

## 部署到 Cloudflare Pages

1. 登录 GitHub，创建新仓库（如 `invitation-generator`）
2. 上传此文件夹所有文件
3. 登录 Cloudflare，进入 Pages
4. 点击 "Create a project" → "Connect to Git"
5. 选择刚创建的仓库
6. 点击 "Begin setup"
7. Build settings:
   - Framework preset: `None`
   - Build command: 留空
   - Build output directory: `/` (根目录)
8. 点击 "Save and Deploy"

完成！Cloudflare 会自动分配一个 `*.pages.dev` 域名，也可以绑定自定义域名。

## 文件说明

- `index.html` - 主页面
- `invitation_base.jpg` - 邀请函底图
- `MaShanZheng-Regular.ttf` - 书法字体

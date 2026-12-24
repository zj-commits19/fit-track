# 健身动作轨迹 App

用摄像头或训练视频识别人体关节，画出动作轨迹，自动计次。分析全部在手机上完成，视频不上传。

## 一、在电脑上试用
1. 安装 [Node.js](https://nodejs.org)（LTS 版）。
2. 在本文件夹打开终端，运行 `npm start`。
3. 浏览器打开 http://localhost:5173 。

## 二、打包安卓 APK（不用装 Android Studio）
1. 注册 GitHub，新建一个仓库，主分支名用 `main`。
2. 把本文件夹里的所有内容上传到仓库，包括 `.github` 文件夹（Mac 上按 Command+Shift+. 可显示隐藏文件夹）。
3. 打开仓库的 Actions 页，等“打包安卓 APK”变成绿色。
4. 点进去，在底部 Artifacts 下载 `fit-track-apk`，解压得到 `fit-track.apk`。
5. 传到安卓手机安装，首次需要允许“安装未知来源应用”。

这是测试包。每次云端打包的签名不同，装新版前要先卸载旧版，训练记录会一起清除。上架 Google Play 需要另外配置正式签名。

## 三、iPhone 使用
1. 仓库设为公开（免费账号的 GitHub Pages 需要），任何人都能看到代码和网页，但看不到你的视频和记录。
2. Settings › Pages › Source 选 GitHub Actions。
3. Actions 页手动运行“发布网页版（iPhone 用）”，完成后得到网址。
4. iPhone 用 Safari 打开网址，点 分享 › 添加到主屏幕。

## 四、Google Drive
**不用设置就能用：** 点“保存视频到 Google Drive”，手机会弹出分享菜单，选 Drive 即可。安卓 App 走的就是这条路。电脑浏览器会改为下载视频。

**网页版直接连接用户的 Drive（可选）：**
1. 在 [Google Cloud Console](https://console.cloud.google.com) 新建项目，启用 Google Drive API。
2. 设置 OAuth 同意屏幕，用户类型选 External，权限只加 `drive.file`。
3. 新建 OAuth 客户端 ID，类型选 Web application，在 Authorized JavaScript origins 加上 `http://localhost:5173` 和你的网页地址（例如 `https://用户名.github.io`，不带后面的路径）。
4. 把客户端 ID 填进 `www/config.js`。它可以公开；客户端密钥（secret）不要放进来，这里也用不到。
5. 测试状态下只有你加入名单的测试用户能登录，给所有人用要在 Google 那边改为正式发布。

`drive.file` 权限只能看到本软件自己存进去的文件，看不到用户 Drive 里的其他内容。安卓 App 内直接登录需要另加原生 Google 登录和固定签名，目前没有做。

## 语言
首次打开时选择华文或英文，之后点右上角可以切换。英文译文在 `www/index.html` 的 `EN` 里。

## 拍摄角度
- 侧面：看深度和杠铃前后轨迹，关节角度最准。
- 正面、背面：看左右高低差、身体偏移、膝盖内扣。关节角度靠模型估计深度，误差较大。
- 深蹲、硬拉、站姿推举、二头弯举、引体向上**必须拍两个方向**（先侧面，再正面或背面），两段都合格才出综合报告、才能保存。规则在 `EX` 的 `b` 里，去掉 `b` 就变回只拍一个方向。
- 卧推、俯卧撑只拍一个方向，默认自动判断角度，也可以手动选。

## 文件说明
| 位置 | 作用 |
|---|---|
| `www/index.html` | 界面和全部逻辑。动作与判定角度在 `EX` 里 |
| `www/pose/` | MediaPipe Pose 识别模型（Google，Apache 2.0） |
| `scripts/prepare-android.mjs` | 生成安卓工程，设置权限和图标 |
| `.github/workflows/` | 云端打包和发布 |

想加新动作：在 `EX` 里照着已有的一行加，`hi` 是算“伸直”的角度，`lo` 是算“弯到位”的角度，`goal` 是默认目标角度。

# Aides 的 YouTube 组件

[English](README.md)

## 概述 {#overview}

搜索 YouTube 视频，整理普通播放列表。添加课程前可核对频道、受众和重复项。本地版本仍需核准的服务凭据，尚未正式上架。

## 功能 {#features}

- **搜索 YouTube** 在主动提交后发送搜索词，每页最多十条。显示标题、频道、发布时间、视频 ID 和原站链接。可复制链接到浏览器。
- **YouTube 订阅**可查看订阅、自己的上传和所选订阅的上传。可选的**YouTube 近期上传**小组件展示一个已订阅频道的最近四条上传，点按返回订阅页。
- **YouTube 播放列表**可浏览 ID 以 PL 开头的普通列表。可以创建私密列表、预览并逐个添加视频、调整手动排序或移除一份条目。不提供观看历史和稍后观看。
- **规划 YouTube 播放列表**可根据用户自己的课程称呼安排顺序。Skill 不读取 YouTube 数据或代为修改。请勿把接口结果粘贴到对话。支持英文和简体中文。

## 开始使用 {#getting-started}

1. 在目标领域启用组件。使用 YouTube 功能即表示同意 [YouTube 服务条款](https://www.youtube.com/t/terms)。请阅读 [Google 隐私政策](https://policies.google.com/privacy)及下方数据说明。
2. **YouTube 公开搜索**需等主机核准官方组件和与频道 OAuth 共用的唯一 API 项目后才能使用。仅限获授权的运营方配置经审核且限定 YouTube Data API v3 的密钥。请勿自建个人项目、提供个人密钥或切换项目绕过限额。开放后绑定搜索连接，仅授予 search 权限，无需登录频道。
3. 查看私人资源时，在账户中用独立的 YouTube OAuth 客户端登录。选对频道，从 [YouTube 高级设置](https://www.youtube.com/account_advanced)复制以 UC 开头的 24 位频道 ID。仅绑定自己的一个频道，在各页面选择该 ID，先授权读取。缺核准客户端时等待开通。请勿在对话中输入令牌。
4. 添加小组件时，选择自己绑定的频道，并填入从订阅页复制的目标频道 ID。翻页时将下一页代码复制到对应输入框后刷新。切换频道或列表前清空上一次的代码。

## 示例 {#examples}

- 问“把选中的三节课加入复习列表”。先确定顺序和受众。新建私密列表，或按 ID 区分同名列表。展开列表行，输入从搜索页获得的视频 ID。预览标题、目标可见性和已有条目数。加号表示还有下一页。跳过不必要的重复项，逐次确认添加。
- 在“按 ID 打开播放列表”粘贴列表 ID 后按回车。每次变更后核对回执并刷新。位置从 0 开始，按播放列表条目 ID 区分同一视频。移除一项不会删除视频或其他副本。
- 若提交后断线，请先打开 YouTube 逐项对账。只对尚未完成的项目重新预览。遇到旧版本、失效视频、频道变更或拒绝写权时先复核，避免盲目重试。

## 使用条件 {#requirements}

两端均需 Aides 0.8.3 或更高版本、生态服务 v2、原生展示 4 及网络。私人功能需要有频道的 YouTube 账户。请求消耗[项目配额](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits)，耗尽时请等待重置。组件没有购买流程。正式接入所需的项目、应用身份、OAuth 验证、隐私审查及适用审计仍待核验。

## 权限 {#permissions}

- 公开检索仅使用受限密钥。独立的 Google OAuth 申请 `openid` 和 `youtube.readonly`，用于身份核验及所选频道读取。仅管理列表时追加 `youtube.force-ssl`。该权限在 Google 侧可进行更广泛的修改，宿主仅允许前述四种操作并逐次审批。不复用 Gmail 或 Drive 授权。
- 宿主向 YouTube 发送查询、所选 ID 和已批准的改动。公开列表会暴露选择，持有不公开列出列表链接的人也能分享。原有可见性不变。预览后仍可能发生并发修改，请在原站核验。
- 接口结果仅用于显示。不下载媒体、抓取字幕、交给模型、持久缓存、建立索引或后台同步。可在设置的账户中断开并撤销授权，删除小组件与绑定以清除选项，并检查 [Google 授权](https://security.google.com/settings/security/permissions)。公开检索需单独断开，密钥泄露时由管理员在 Google Cloud 撤销。
- 遵循 [YouTube 开发者政策](https://developers.google.com/youtube/terms/developer-policies)，撤权立即停用。应用内撤权或请求删除后应尽快清除相关数据，最迟七个自然日。获准的临时数据最迟三十日刷新或删除。移除组件不删除远端列表。升级或回退后复核资源和已关闭操作。

## 开发 {#development}

使用 Node.js 24.12 或更新版本，按[英文开发说明](README.md#development)执行检查、合成测试、打包和验包。设置 AIDES_TEST_YOUTUBE_ARCHIVE 为已核验归档路径，在隔离调试宿主运行 EcoN12 测试。两种语言均需预览正常、空、错误及拒绝状态。升级失败保留可用旧版。禁止用真实频道进行写入测试。

## 贡献 {#contributing}

遵循[贡献指南](CONTRIBUTING.md)和[开发约定](AGENTS.md)，附拒绝用例和双语示例。禁止提交凭据和真实频道资料。

## 许可 {#license}

组件采用 [MIT 许可](LICENSE)。YouTube 服务另受供应商条款约束。

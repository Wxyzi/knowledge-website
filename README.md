# Yiyan Knowledge Base · 译研开放学习手册

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Node.js ≥ 20.9](https://img.shields.io/badge/node-%E2%89%A5%2020.9-339933?logo=node.js&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)
![中英双语](https://img.shields.io/badge/content-%E4%B8%AD%E8%8B%B1%E5%8F%8C%E8%AF%AD-c8102e)

面向外语研究初学者的开源双语知识网站。包含 **26 篇中英双语笔记、50 个带白话解释与例子的术语、9 条学习路径、10 张方法卡和 8 道交互情境练习**，覆盖语言学、应用语言学、语料库、翻译、话语分析、统计、研究方法及 AI 基础。可选配置 Supabase 登录、评论回复、收藏和 AI 问答。

**本仓库收录的是专门为公开版原创的学习内容，不包含私密完整知识库、生产数据库、用户记录或生产密钥。** 课堂、翻译和数据例子均为教学示意，不是实际研究结果。文章引用资料可通过文末链接核查，第三方原文不随项目重新授权。

![译研知识库新版首页，展示分区检索、每日一词和情境练习](docs/screenshots/home-handbook.png)

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/navigation-phone.png" alt="手机端上滑打开全部栏目"></td>
    <td width="33%"><img src="docs/screenshots/terms-phone.png" alt="双语术语、白话解释与例子"></td>
    <td width="33%"><img src="docs/screenshots/practice-phone.png" alt="情境练习的选项、解析按钮和答题进度"></td>
  </tr>
</table>

## 使用新版模板

- 在首页切换笔记、术语、研究方法和学习路径的检索范围。每日一词可左右滑动，回看最近七天的词条。
- 在手机底栏上滑或点「更多」查看全部栏目，点当前标签回到页首。筛选面板可下拉取消。
- 阅读笔记时可打开章节目录并调整字号。有配套练习的笔记可以直接跳题，答完再回到原文。
- 修改 `app/handbook.css` 的主题变量即可调整主色、字体和留白。导航、资源列表、阅读与练习样式分别在 `app/handbook-nav.css`、`app/handbook-resources.css` 和 `app/handbook-reader.css`。首页山水图为本地原创矢量图 `public/handbook-hills.svg`。

## 一眼看懂

| 内容 | 数量 | 特点 |
| --- | --- | --- |
| 双语笔记 | 26 篇 | 中英对照，附小练习与可核查来源 |
| 术语 | 50 个 | 白话解释、例子、常见误区，支持中英文检索 |
| 入门方向 | 8 个 | 首页选择方向，每个方向三篇短笔记 |
| 学习路径 | 9 条 | 按学习目标串联笔记与入口 |
| 方法卡 | 10 张 | 一次观察、比较或记录的操作步骤 |
| 情境练习 | 8 道 | 不计时、不上传答案，附解析和关联笔记 |

覆盖方向：语言学、应用语言学、语料库、翻译技术、话语分析、统计、研究方法、AI 基础。

**不需要任何账号或密钥**，`npm ci && npm run demo` 即可在本机浏览全部公开内容；登录、评论、收藏与 AI 问答为可选功能，需要配置你自己的 Supabase。

## 可以怎样学习

- 首页选择一个学习方向，按三篇短笔记的顺序入门。
- 在术语页先读白话解释和例子，需要时展开专业定义；中英文都支持内容检索。
- 打开 `/practice` 做一个情境判断，查看解析并回到对应笔记。练习不计时，不上传答案，离开或刷新页面会重置。
- 用文章内的小练习和方法卡完成一次观察、比较或记录，再用来源与限制检查自己的结论。

## 本地试用

需要 Node.js 20.9 或更新的受支持版本，以及 npm。

```sh
npm ci
npm run demo
```

打开 http://127.0.0.1:3000 。端口占用时运行 `npm run demo -- --port 3042`。

无需注册或配置任何密钥，即可阅读全部公开笔记、切换语言、查术语、按路径学习和做练习。演示模式仅开放明确列入清单的阅读页面与练习；它不提供评论写入、真实登录、管理后台或 AI 请求。配置了 Supabase 的环境不会启用这个只读例外。

## 配置自己的实例

1. **创建一个全新的 Supabase 项目**，不要使用他人的生产项目。将 `.env.example` 复制为 `.env.local`，填写你自己的项目 URL 和 anon/publishable key。
2. 在新项目的 SQL Editor 中运行 `supabase/schema.sql`。SQL 包含表、权限和 RLS 策略，只应在你控制的数据库中审阅后运行。不要把 `service_role`/secret key 填入 `NEXT_PUBLIC_` 变量。
3. 在 Supabase Auth 中设置你自己的 Site URL、允许的回调地址、邮箱确认策略和 SMTP。先完成普通用户注册，再按 `/settings` 中的管理员 SQL 示例设置你自己的账号。管理员页面本身只允许管理员访问，首次提权可在 SQL Editor 直接运行下方语句。
4. 保持 `DEMO_MODE=false`，运行 `npm run dev`。部署前运行 `npm run security:check` 和 `npm run build`，在你的托管平台配置相同环境变量。

首次管理员设置（只在自己的 Supabase SQL Editor 执行，先替换邮箱）：

```sql
update public.profiles
set role = 'admin'
where id = (
  select id from auth.users where email = 'your-account@example.com'
);
```

SQL 执行者拥有数据库管理权限；普通用户不能通过网页修改自己的角色。检查目标账号已注册、邮箱唯一且语句只匹配预期用户。

## 可选功能与数据处理

- AI 问答当前使用 OpenCode 兼容接口；配置你自己的 `OPENCODE_API_KEY` 和账号有权使用的 `OPENCODE_CHAT_MODEL`。订阅、模型可用性和费用由服务商决定。密钥只用于服务端，缺省不发送 AI 请求。
- AI 使用关键词检索提供站内参考，不需要向量数据库。提问、相关片段和近期对话可能发送给 AI 服务商。默认数据库策略允许用户管理自己的记录，也允许管理员审阅；部署者应在使用前明确告知用户。
- 学习数据采集默认关闭。只有主动设置前后端两个开关为 `true` 才开启。启用前需确定目的、保留时间、访问权限、删除流程，并完善 `/privacy`。IP 哈希不等于匿名数据。
- 用户账号、评论、收藏与问答记录属于你自己的 Supabase 实例，不在 Git 中。**Git 备份不能代替数据库备份。**

## 内容结构

| 位置 | 用途 |
| --- | --- |
| `content/methods/sample-research-question.md` | 示例一：把研究兴趣转化为问题 |
| `content/corpus/sample-evidence-note.md` | 示例二：记录可追溯的证据 |
| `content/<领域>/open-*.md` | 24 篇新增原创双语入门笔记，含练习与来源 |
| `data/openLearning/catalog.js` | 八个入门方向、顺序及明确批准公开的文章清单 |
| `data/openLearning/{language,methods,translation}.js` | 新增双语术语、白话解释、例子与方法卡 |
| `data/knowledgeRelations.js` | 文章前置、后续与跨主题关联 |
| `data/learningPaths.js` | 九条学习路径与目标入口 |
| `data/terms.js`、`data/researchMethods.js` | 统一术语表与方法卡入口 |
| `data/practiceQuestions.js` | 八道双语情境题、选项、解析与关联文章 |
| `app/`、`components/`、`lib/` | Next.js 页面、界面组件与业务逻辑 |
| `supabase/` | 数据库结构和权限 SQL，不含用户数据 |
| `docs/screenshots/` | README 使用的页面截图（演示模式下截取） |

笔记采用 Markdown 与双语元数据，章节按知识本身安排，不强制固定模板。公开文章清单位于 `data/openLearning/catalog.js`，演示路由和发布检查共用这一清单；新增文章需要显式纳入清单，不能仅通过复制文件开放整个内容目录。

## 贡献内容

1. 选择一个小而清楚的问题，写自己的解释与教学例子；不要复制付费资料或私密知识库。
2. 为文章填写中英文元数据以及完整的 `<!-- zh -->`、`<!-- en -->` 内容区段，并给出可核查的来源。
3. 同步文章清单、学习顺序和相关术语。术语需同时包含中英文定义、白话解释、例子与常见误区。
4. 保证练习有明确答案或判断标准；虚构数字注明为教学示意，检查算式与结论边界。
5. 运行下列检查后提交改动；不要提交账号、密钥、真实学生记录或本地运行文件。

## 检查命令

```sh
npm run content:verify
npm run security:check
npm audit --registry=https://registry.npmjs.org
npm run build
```

`security:check` 是发布文件与常见密钥的静态检查，不是漏洞扫描器，也不能证明不存在漏洞。上线前仍应测试新数据库的多账号隔离、部署权限、邮件与限流。参阅 [SECURITY.md](SECURITY.md)。

技术栈：Next.js App Router、React、JavaScript、CSS、Markdown、PostgreSQL/Supabase。`package.json` 的 `private: true` 只用于阻止误发布到 npm，不影响 GitHub 代码公开。

## English summary

**Yiyan Knowledge Base** is an open, bilingual (Chinese–English) study handbook for beginners in language and translation research. It ships 26 original bilingual notes, 50 glossary terms with plain-language explanations and examples, 9 learning paths, 10 method cards, and 8 scenario-based practice questions, covering linguistics, applied linguistics, corpus methods, translation technology, discourse analysis, statistics, research methods, and AI basics.

- **Try it locally without any account or key:** `npm ci && npm run demo`, then open http://127.0.0.1:3000.
- **Run your own instance:** create a fresh Supabase project, apply `supabase/schema.sql`, and fill in `.env.local` from `.env.example` to enable sign-in, comments, favourites, and optional AI Q&A.
- **Contribute:** write original notes with complete `<!-- zh -->` / `<!-- en -->` sections and verifiable sources, register them in `data/openLearning/catalog.js`, and run `npm run content:verify` and `npm run security:check` before opening a pull request.

The responsive template includes a searchable bilingual catalogue, swipe navigation, a seven-day glossary, adjustable reading size and links between notes and exercises. Theme variables live in `app/handbook.css`.

Built with Next.js (App Router), React, Markdown, and PostgreSQL/Supabase. Examples in the notes are teaching illustrations, not research findings. The private full knowledge base is not part of this repository.

## 许可

本仓库原创代码、26 篇公开笔记及原创练习采用 [MIT](LICENSE)。链接引用的第三方资料、依赖与字体保留各自许可，见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。私密完整版不在此次开源许可范围内。项目名称不代表对衍生站点的认可或担保。

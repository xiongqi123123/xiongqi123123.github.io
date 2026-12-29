# 内容结构手册 (Content Structure Guide)

这份文档说明本站的内容模型: **内容放在哪、怎么加一篇论文 / 一个奖项、多语言怎么写**。
加内容 (论文 / 奖项 / 服务 / 页面 / 翻译) 不需要改任何 `src/` 下的代码;
唯一的例外是**新增一门语言**时要额外补一份界面文案, 见 3.1 节第 4 步。

---

## 1. 三条铁律 (违反其一, 内容就会静默丢失)

| # | 铁律 | 违反后果 |
|---|---|---|
| 1 | Markdown 里的资源引用一律写 **`/assets/...` 开头的绝对路径** | 相对路径在 `/awards/` 这类目录式 URL 下会被浏览器解析成 `/awards/xxx`, 构建期零报错, 线上 404。**例外**: `entry.toml` / `entry.bib` 里可以只写裸文件名 (如 `cover.webp`), 它会按"本条目文件夹"解析成 `/assets/<页面>/<条目>/cover.webp`, 并且同样受构建期校验 |
| 2 | BibTeX 的自定义字段名 **必须全小写** (`selected` / `preview` / `pdf` / `code` / `description` / `keywords`) | 写成 `Preview` / `PDF` / `Selected` 会被解析器完全忽略, 而且也不会出现在页面的 BibTeX 框里 (双重隐身) |
| 3 | 往条目文件夹里新丢了图片/PDF 之后, 要跑 **`npm run sync`** (或重启 dev server) | 开发中新加的资源不会自动出现在 `public/assets/` 下, 页面上就是裂图。改**文字** (toml/md/bib) 不用重启, dev 模式下不缓存内容, 刷新即生效 |

> 三条都有构建期兜底: `scripts/sync-assets.mjs` 会在 `npm run build` 之前校验命名、结构、`source` 指向、每一条资源引用 (绝对路径与裸文件名都查)、BibTeX 字段名大小写, 以及 localized value 的键是否都已登记, 出错直接让构建失败。**但只有用 `npm run build` / `npm run dev` 才会触发** —— 直接跑 `npx next build` 会绕过这道关卡。

---

## 2. 目录总览

`content/` 是内容的**唯一真源**, 里面所有东西 (包括图片和 PDF) 都要提交进 git。

```
content/
├── config.toml                       # 站点配置: 结构一份 + 各语言文案
│
├── site/                             # 站点级资源 (不属于任何条目)
│   ├── favicon.jpg
│   ├── avatar.webp
│   └── og.jpg            # 分享链接的预览图, 1200x630
│
├── about/                            # 路由 /
│   ├── _page.toml                    # 页面级 meta + profile + sections
│   ├── bio.en.md
│   ├── bio.zh.md
│   └── news.toml
│
├── publications/                     # 路由 /publications/
│   ├── _page.toml
│   └── xiong2026mind/          # ★ 文件夹名 == BibTeX citation key
│       ├── entry.bib
│       └── preview.webp
│
├── awards/                           # 路由 /awards/
│   ├── _page.toml
│   ├── 2026-motrixarena-s1/
│   │   ├── entry.toml
│   │   ├── cover.webp
│   │   └── certificate.pdf
│   ├── 2024-smart-car/{entry.toml, cover.webp}
│   ├── 2024-craic/{entry.toml, cover.webp}
│   ├── 2024-raicom/{entry.toml, cover.webp}
│   └── 2024-optoelectronic/{entry.toml, cover.webp}
│
└── cv/                               # 路由 /cv/ (暂时下线, 见 config.toml 的 [[navigation]])
    ├── _page.toml
    ├── cv.en.md
    └── cv.zh.md
```

**核心思想: 一个文件夹 = 一个条目。** 一篇论文 / 一个奖项的文本、封面图、证书 PDF 全部住在同一个文件夹里。加一篇论文 = 建一个文件夹, 不用再去三个地方翻。

### 资源是怎么到浏览器的

项目用了 `output: 'export'` + `images.unoptimized: true`, 浏览器只能取到 `public/` 下的文件。所以有一个 prebuild 钩子做镜像:

```
content/<相对路径>   --(scripts/sync-assets.mjs)-->   public/assets/<同样的相对路径>   -->   URL /assets/<同样的相对路径>
```

例: `content/awards/2024-craic/cover.webp` → 引用时写 `/assets/awards/2024-craic/cover.webp`。

`public/assets/` 是**生成物**, 已加入 `.gitignore`, 不要手工往里放文件 —— 下次 sync 会把不认识的文件当陈旧文件删掉。

相关命令:

```bash
npm run sync             # 手动同步一次
npm run sync -- --check  # 只校验, 不写盘 (CI / 提交前自查)
npm run dev              # predev 钩子会自动先 sync
npm run build            # prebuild 钩子会自动先 sync
```

---

## 3. 多语言: Localized Value

**多语言写在文件里, 不是写在目录名里。** 不存在 `content_zh/` 这种目录。任何一个文案字段都有三种写法:

```toml
# 形态 1: 纯字符串 => 所有语言共用 (日期、链接、机构名等)
date = "2024.08"

# 形态 2: 单行表 => 每种语言一份文案
title = { en = "Second Prize", zh = "二等奖" }

# 形态 3: 内容较长或是数组时, 用独立表, 更好读
[content]
en = "All-terrain locomotion control for quadruped robots."
zh = "四足机器人全地形控制任务。"
```

解析顺序: 当前语言 → `default_locale` → `locales` 里第一个存在的 key。

> ⚠️ **禁令**: `content/` 下的 TOML 里不要把 `en` / `zh` 当成普通数据键名 (比如别写一个叫 `en` 的普通字段), 否则会被误当成 localized value 解析掉。唯一的例外是 `content/config.toml` 里的 `[i18n]` 小节, 校验器与加载器都特判过它。
>
> ⚠️ **一张表里的语言 key 必须全部登记在 `[i18n] locales` 里**。混进一个没登记的 key (拼错的 `jp`、或"先加 key 后登记 locale") 会让整张表**不再被识别为 localized value**, 后果不是"少一门语言", 而是**所有语言同时丢掉这个字段** (`title` 会静默退化成文件夹名)。`npm run sync` 会拦下这种情况并指出是哪个文件的哪张表。

Markdown 走的是文件名后缀: `bio.zh.md` → `bio.en.md` → `bio.md`, 找到哪个用哪个。

### 新增一门语言 (例如日语 ja)

1. **先**在 `content/config.toml` 里登记 (顺序很重要: 没登记就去各文件加 key, 会触发上面那条禁令):
   ```toml
   [i18n]
   locales = ["zh", "en", "ja"]

   [i18n.labels]
   ja = "日本語"
   ```
2. 给需要翻译的 localized value **加一个 key** (`title = { en = "...", zh = "...", ja = "..." }`)。
3. 加 `content/about/bio.ja.md`、`content/cv/cv.ja.md`。
4. **界面文案要另外补一份**: 研究兴趣、Abstract / BibTeX / Code 按钮、搜索框占位、主题切换、Last updated、View All 等等**不在 `content/` 里**, 它们硬编码在 `src/lib/i18n/messages.ts`。复制里面的 `const zh: LocaleMessages = {...}` 改成 `const ja`, 再加进文件末尾的 `messages` 映射。不补也能跑, 只是界面文字会全部回退成英文 (`getMessages()` 的兜底是 `en`) —— 内容是日语、按钮是英语, 很容易被误以为是自己配错了。

**不需要复制任何结构**: navigation 骨架、sections 列表、`features`、条目的图片/附件路径全站只有一份。漏翻的字段会自动回退到 `default_locale`。

---

## 4. 加一个奖项 (card 页)

1. 建文件夹: `content/awards/<年份>-<赛事简称>/`
   命名只允许小写 ASCII `[a-z0-9-]`, 例如 `2025-robocup`。
2. 把封面图和证书 PDF 放进去。文件名必须是 **ASCII 且不含空格** (大小写可以混用, 例如 `MarginAD.pdf` 是合法的); 目录名仍必须全小写, 因为它同时是 URL 路径段。
3. 写 `entry.toml`:

```toml
order = 0                                          # 升序, 数字小的排前面; 不写的排到最后
date = "2025.06"                                   # 底行右侧的日期, 原样显示
image = "/assets/awards/2025-robocup/cover.webp"    # 也可以只写 "cover.webp", 按本条目文件夹解析

title = { en = "RoboCup", zh = "机器人世界杯" }
subtitle = { en = "First Prize", zh = "一等奖" }

[content]
en = "One or two sentences. Markdown is supported."
zh = "一两句话描述，支持 Markdown。"

# 可选: 标签
# tags = { en = ["Robotics"], zh = ["机器人"] }

# 可选: 标题变成外链
# link = "https://example.com"

# 可选: 附件按钮 (证书 / 海报 / 幻灯片), 可以写多个 [[attachments]]
[[attachments]]
file = "/assets/awards/2025-robocup/certificate.pdf"
label = { en = "Certificate", zh = "获奖证书" }
```

4. `npm run sync` (或重启 dev), 刷新 `/awards/` 就能看到。

**注意**:
- 条目的 `id` 由**文件夹名**决定, 不要在 `entry.toml` 里写 `id`, 写了也会被覆盖。
- **不要**在 `content/awards/_page.toml` 里手写 `[[items]]`。条目列表由加载器扫描子文件夹自动生成。
- 排序规则: `order` 升序 → `date` 降序 → 文件夹名升序。想调顺序就改 `order`, 不要指望文件系统的天然顺序。
- 排序用的 `date` 取的是 **`default_locale` 那一支**, 所以就算 `date` 写成 localized value (`{ en = "2026 - Present", zh = "2026 至今" }`), 各语言的顺序也保持一致。仍然建议: 只要一页里有多个条目, 就显式写 `order`。
- 学术服务没有单独的页面, 写在简历里 (下一节)。简历下线期间, 老链接 `/services/` 会跳到首页。

### 简历 `content/cv/cv.<语言>.md`

> 简历页暂时下线: `content/config.toml` 最后一段 `[[navigation]]` 注释掉了, 取消注释就恢复。恢复时把 `src/app/services/page.tsx` 的跳转改回 `/cv/`。

二级标题是左栏的小标题, 每个条目按这个格式写, 日期会自动靠右:

```markdown
## 学术服务

- **审稿人** *2026 - 至今*
  *IEEE Internet of Things Journal*，审阅物联网领域的投稿论文
```

顺序固定: `**名称**`, 空格, `*日期*`, 换行后是说明。条目之间不要空行, 不按这个格式写的条目会当普通文字显示。

---

## 5. 加一篇论文 (publication 页)

1. 建文件夹: `content/publications/<citation key>/`
   **文件夹名必须等于 BibTeX 的 citation key**, 例如 `xiong2026mind`。构建期会强制校验, 不一致直接构建失败。
2. 把预览图和论文 PDF 放进去: `preview.webp`、`paper.pdf`。没有预览图就不写 `preview`, 这篇的文字会占满整行。
3. 写 `entry.bib`, **一个文件有且仅有一条** `@xxx{...}`:

```bibtex
@article{xiong2026mind,
  selected={true},
  title = {Mind the Margin: ...},
  author = {Xiong, Qi and Zhang, Jinlai* and ...},
  year = {2026},
  month = aug,
  journal = {IEEE Robotics and Automation Letters (RA-L)},
  preview = {/assets/publications/xiong2026mind/preview.webp},
  pdf = {/assets/publications/xiong2026mind/paper.pdf},
  doi = {...},
  code = {https://github.com/...},
  abstract = {...},
  description={没有 abstract 时才显示的一句话摘要。},
  keywords={End-to-End Autonomous Driving, Motion Planning}
}
```

4. `npm run sync`, 刷新 `/publications/`。

**注意**:
- `selected={true}` (小写) 的论文会出现在首页的 Selected Publications 区。只认小写的 `{true}` / `{yes}`。
- 所有自定义字段名全小写 —— 见第 1 节铁律 2。
- 列表顺序由 bib 解析器按 `year` 降序 → `month` 降序自动排, 不用手工调。`month` 只管排序, 不会出现在复制出来的 BibTeX 里。
- `author` 里的 `*` (通讯作者) 和 `#` (共同一作) 标记会被前端识别并渲染。

### 论文 PDF 怎么放

MarginAD 的 PDF 已经接上了, 现成的例子:

```
content/publications/xiong2026mind/
├── entry.bib          # 里面写 pdf = {/assets/publications/xiong2026mind/MarginAD.pdf}
├── MarginAD.pdf
└── preview.webp
```

新论文照做即可: 文件放进条目文件夹, 在 `entry.bib` 里加一行 `pdf = {...}`, `npm run build` 之后 PDF 按钮自动出现。

**顺序很重要**: 先放文件再写引用。反过来写的话, 引用校验会因为"引用了不存在的资源"直接让构建失败。

### 暂时隐藏 BibTeX 按钮

论文已录用但正式 bib 还没出来时, 在 `entry.bib` 里加:

```bibtex
show_bibtex={false},
```

BibTeX 按钮就不显示。正式 bib 出来后删掉这一行即可恢复。

> 复制出来的 BibTeX 会自动剔除站内字段 (`selected` / `show_bibtex` / `preview` / `pdf` / `code` / `description` / `month`) 以及 `abstract` 和 `langid` —— 别人拿到的是干净的引用, 不会拖着一整段摘要。作者名里的 `*` (通讯) 和 `#` (共同一作) 标记也会被清掉。

---

## 6. 页面级配置 `_page.toml`

每个页面目录下都有一个 `_page.toml`, 描述这个页面本身:

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `type` | `about` / `publication` / `card` / `project` / `text` | ✅ | 页面类型, 语言无关 |
| `title` | localized string | ✅ | 页面标题 (也是浏览器标签页的 `<title>`) |
| `description` | localized string | ❌ | 搜索结果和分享链接里的页面简介, 页面上不显示 |
| `source` | string | `publication` / `text` 必填 | 相对 `content/` 根的路径或目录名 |
| `[profile]` | — | `about` 专用 | `greeting` / `headline`: 首页大字, `*星号*` 之间的词画蜡笔线; `research_interests`: 只用作网页关键词 (SEO), 页面上不显示 |
| `[[sections]]` | 数组 | `about` 专用 | 首页分区; `id`/`type`/`source`/`filter`/`limit` 语言无关, 只有 `title` 多语言 |
| `items` | — | **禁止手写** | card 页由加载器扫描子目录生成 |

### 加一个新页面

1. 建目录 `content/<slug>/` 和 `content/<slug>/_page.toml`。
2. 在 `content/config.toml` 里登记导航:
   ```toml
   [[navigation]]
   type = "page"
   target = "<slug>"      # 必须与目录名一致
   href = "/<slug>"       # 注意: 不带尾斜杠, 导航高亮依赖这个写法
   title = { en = "Projects", zh = "项目" }
   ```

`target` 有四重身份: 内容目录名、路由 slug、one-page 模式的 DOM id、导航锚点。**改一处就要四处一起改**, 所以尽量别改已有页面的 `target`。忘了建目录会让页面静默空白 —— 构建期的结构校验会拦下这种情况。

---

## 7. 已知遗留 (不是 bug, 是还没填的坑)

- **CV 内容偏薄**: `content/cv/cv.en.md` / `cv.zh.md` 现有内容 (学历、实习、论文、奖项、服务) 都与 `content/` 里的事实一致, 但技能、项目经历等还没写。**注意它和站点数据是人工同步的**, 改了奖项/论文别忘了回头同步 CV。
- **BibTeX 里不要写 LaTeX 细空格 `\,`**: 页面不跑 LaTeX, `0.60\,m` 会原样渲染成 `0.60,m` (读起来像断句错误)。直接写普通空格 `0.60 m`。现有 abstract 已经改过。
- **Markdown 里插图要写绝对路径**: 三处 Markdown 渲染都没有覆写 `img`, 所以 `bio.md` / `cv.md` 里写 `![](...)` 时路径必须是 `/assets/...` 开头。
- **推上 `main` 会自动部署**: `.github/workflows/deploy.yml` 的 push 触发已启用, 手动 `workflow_dispatch` 只是备用。改完内容后"线上没变", 先去 GitHub Actions 看那次 run 是否失败。
- **`svg2ico` 是没人用的遗留依赖**: 留在 `devDependencies` 里, 删它会引起 package-lock 大面积变更, 暂不处理。
- **图片要自己压好再放进来**: `images.unoptimized: true` 意味着浏览器下的就是原图。现有图片都是 WebP (头像高 512px, logo 宽 192px, 论文图和奖项封面宽 1000px 以内, 质量 85), 新图照这个规格用 `cwebp -q 85 -resize <宽> 0 in.png -o out.webp` 导出。

---

## 8. 加一个开源项目 (project 页)

`content/projects/` 是 `type = "project"` 页面。条目结构和 card 页完全一样 (走同一个加载器), 只是渲染成图标式卡片。

```
content/projects/<项目 id>/
├── entry.toml
└── logo.png          # 方形 logo 最合适: 渲染成 64×64 图标, 无背景框
```

```toml
order = 1              # 升序; 不写的排最后
selected = true        # 首页"精选开源项目"只显示 selected = true 的
date = "2026.05"
image = "logo.png"
link = "https://github.com/<user>/<repo>"
stars = 0              # 初始值随便写, 部署时自动改成实时数; 删掉这行就不显示星数

title = { en = "Awesome Rebuttal", zh = "Awesome Rebuttal" }

[content]              # 卡片正文, 一两句话
en = "..."
zh = "..."

[details]              # 可选: "详细介绍"按钮展开的长文, 支持 Markdown
en = """..."""
zh = """..."""
```

**字段说明**

| 字段 | 说明 |
|---|---|
| `stars` | 自动更新: 每次部署 (以及每天一次的定时部署) 由 `scripts/update-stars.mjs` 从 GitHub 拉取; 拉取失败时用文件里的值。本地想刷新跑 `npm run stars` |
| `selected` | 只影响首页那一块; 不管真假, 条目都会出现在 `/projects/` 页 |
| `details` | 展开面板, 整卡宽度渲染 |
| `image` | 方形 logo 最好。宽截图 (如 2:1) 在 64×64 框里会缩得很小 |

首页那一块由 `content/about/_page.toml` 的 `featured_projects` 分区控制 (`filter = "selected"` + `limit`)。

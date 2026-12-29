#!/usr/bin/env node
/**
 * update-stars.mjs — 用 GitHub 上的实时 star 数改写 content/projects/<id>/entry.toml 的 stars
 *
 * 部署时由 deploy.yml 调用 (每天一次 + 每次 push), 本地用 `npm run stars`。
 * 拉取失败只警告并保留旧值: 不能让 GitHub API 的抖动挡住部署。
 */
import fs from 'node:fs';
import path from 'node:path';

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects');
const LINK_RE = /^link\s*=\s*"https:\/\/github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?\/?"/m;
const STARS_RE = /^(stars\s*=\s*)(\d+)/m;
const headers = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

await Promise.all(fs.readdirSync(PROJECTS_DIR).map(async (id) => {
    const file = path.join(PROJECTS_DIR, id, 'entry.toml');
    if (!fs.existsSync(file)) return;
    const text = fs.readFileSync(file, 'utf-8');
    const repo = text.match(LINK_RE)?.[1];
    const old = text.match(STARS_RE)?.[2];
    if (!repo || old === undefined) return; // 没写 stars 的项目不显示星数

    try {
        const res = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(15000) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const stars = (await res.json()).stargazers_count;
        if (!Number.isInteger(stars)) throw new Error('no stargazers_count in response');
        fs.writeFileSync(file, text.replace(STARS_RE, `$1${stars}`));
        console.log(`[stars] ${repo}: ${old} -> ${stars}`);
    } catch (e) {
        console.warn(`[stars] [warn] ${repo}: ${e.message}; keeping ${old}`);
    }
}));

# Gray 的履歷網站

.NET 全端工程師 Gray 的個人履歷，收錄技術技能、作品集與職涯經歷，支援繁體中文、英文、日文。

**線上網站**：https://my-resume-tau-amber.vercel.app

## 技術

- Next.js（App Router）、React、TypeScript
- Mantine、CSS Modules、Framer Motion
- next-intl 多語系，頁面於 build 時預先產生
- Vercel 部署，格式、lint、型別與內容檢查未通過就不會上線

## 本機執行

```bash
npm install
npm run dev
```

| 指令 | 用途 |
|------|------|
| `npm run test` | 格式、lint、型別、內容檢查 |
| `npm run check:links` | 確認作品連結沒有失效 |
| `npm run build` | 檢查後產生正式版 |
| `npm run analyze` | 分析打包大小 |

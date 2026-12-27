// 檢查各語系翻譯、data/ 引用的翻譯 key 與作品圖片是否對得上。
// 加上 --links 會一併確認作品連結；需要網路，所以不放進 npm run test，避免外站故障時擋住部署。
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const LINK_TIMEOUT_MS = 15_000;

const load = (path) => JSON.parse(readFileSync(path, 'utf8'));
const flatten = (messages, prefix = '') =>
  Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [`${prefix}${key}`]
  );

const portfolio = load('data/portfolio/portfolio.json');
const referencedKeys = [
  ...portfolio.flatMap((item) => [`portfolio.${item.description}`, `portfolio.${item.altText}`]),
  ...load('data/skill/skill.json').map((item) => `skill.${item.description}`),
  ...load('data/home/experience.json').map((item) => `home.${item.title}`),
];

const locales = readdirSync('messages').map((file) => ({
  file,
  keys: new Set(flatten(load(`messages/${file}`))),
}));
const requiredKeys = new Set([...locales.flatMap(({ keys }) => [...keys]), ...referencedKeys]);

const errors = [
  ...locales.flatMap(({ file, keys }) =>
    [...requiredKeys].filter((key) => !keys.has(key)).map((key) => `messages/${file} 缺少 ${key}`)
  ),
  ...portfolio
    .filter((item) => !existsSync(`public${item.image}`))
    .map((item) => `${item.title} 的圖片不存在：public${item.image}`),
];

if (process.argv.includes('--links')) {
  const checkLink = async ({ title, link }) => {
    try {
      const { ok, status } = await fetch(link, { signal: AbortSignal.timeout(LINK_TIMEOUT_MS) });
      return ok ? [] : [`${title} 的連結回 ${status}：${link}`];
    } catch (error) {
      return [`${title} 的連結打不開：${link}（${error.message}）`];
    }
  };
  const results = await Promise.all(portfolio.filter(({ link }) => link).map(checkLink));
  errors.push(...results.flat());
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`內容檢查通過（${locales.length} 個語系，${requiredKeys.size} 個翻譯 key）`);

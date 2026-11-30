// Daily Algo reminder (Orca automation 용).
//   node scripts/daily-algo-reminder.mjs --check   오늘(토론토) 포스트가 없으면 exit 0, 있으면 exit 1 (precheck)
//   node scripts/daily-algo-reminder.mjs --send    포스트가 없으면 Discord로 알림 전송
// 웹훅 URL은 저장소 루트의 .env 파일(DISCORD_WEBHOOK_URL=...)에서 읽는다. .env는 gitignore 대상이다.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const envFile = join(root, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) {
      process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}
const dir = join(root, 'src', 'content', 'diary', 'dailyalgo');
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date()); // YYYY-MM-DD

const posted = readdirSync(dir).some((f) => f.startsWith(`${today}-`));
const mode = process.argv[2];

if (mode === '--check') {
  process.exit(posted ? 1 : 0);
}

if (mode === '--send') {
  if (posted) {
    console.log(`Post for ${today} exists. Nothing to send.`);
    process.exit(0);
  }
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error('DISCORD_WEBHOOK_URL 이 .env 에 설정되어 있지 않습니다.');
    process.exit(2);
  }
  const res = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      content: `⚠️ 오늘(${today}) 알고리즘 문제 풀이 포스트가 아직 안 올라왔어요! 더 분발합시다 💪 LeetCode 한 문제만 풀고 diary/dailyalgo에 올리세요.`,
    }),
  });
  if (!res.ok) {
    console.error(`Discord 전송 실패: ${res.status} ${await res.text()}`);
    process.exit(3);
  }
  console.log(`Reminder sent for ${today}.`);
  process.exit(0);
}

console.error('usage: node scripts/daily-algo-reminder.mjs --check | --send');
process.exit(64);

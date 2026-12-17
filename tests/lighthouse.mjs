import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));
const url = 'http://127.0.0.1:4323/';
const preview = spawn(process.execPath, [path('../node_modules/astro/bin/astro.mjs'), 'preview', '--port', '4323', '--host', '127.0.0.1'], { stdio: 'inherit' });
await mkdir(path('../artifacts/lighthouse/'), { recursive: true });

try {
  const started = Date.now();
  for (;;) {
    if (preview.exitCode !== null || Date.now() - started > 30_000) throw new Error('Production preview failed to start');
    try {
      if ((await fetch(url)).ok) break;
    } catch { /* Wait for preview to bind. */ }
    await delay(250);
  }

  for (const mode of ['mobile', 'desktop']) {
    const report = path(`../artifacts/lighthouse/${mode}.json`);
    const args = [
      path('../node_modules/lighthouse/cli/index.js'), url, '--quiet',
      '--chrome-flags=--headless=new --disable-gpu',
      '--only-categories=performance,accessibility,best-practices,seo',
      '--output=json', `--output-path=${report}`,
    ];
    if (mode === 'desktop') args.push('--preset=desktop');
    const audit = spawn(process.execPath, args, { stdio: 'inherit' });
    const code = await new Promise((resolve, reject) => {
      audit.on('exit', resolve);
      audit.on('error', reject);
    });
    if (code !== 0) throw new Error(`Lighthouse ${mode} exited with status ${code}`);

    const result = JSON.parse(await readFile(report, 'utf8'));
    const scores = Object.fromEntries(Object.entries(result.categories)
      .map(([id, category]) => [id, Math.round(category.score * 100)]));
    console.log(mode, scores, {
      LCP: result.audits['largest-contentful-paint'].displayValue,
      CLS: result.audits['cumulative-layout-shift'].numericValue,
      browser: result.environment.hostUserAgent,
      lighthouse: result.lighthouseVersion,
    });
  }
} finally {
  preview.kill();
}

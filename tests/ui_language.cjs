// Optional developer regression test. Uses a fresh Playwright context and local files only.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs/promises');
const os = require('node:os');

async function exercise(browser, file, dir) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 920 },
    acceptDownloads: true,
    offline: true,
  });
  const errors = [],
    requests = [];
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.resourceType());
  });
  page.on('dialog', (d) => d.accept());
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (s) => {
          window.copied = s;
        },
      },
    });
  });
  const click = (s) => page.locator(s).first().click(),
    read = (s) => page.locator(s).textContent(),
    value = (s) => page.locator(s).inputValue();
  const nav = (v) => click('[data-view="' + v + '"]');
  const allCodes = () => page.locator('#grid .codebox code').allTextContents();
  const language = async (lang, scope = 'header') => {
    await click(scope + ' [data-language="' + lang + '"]');
    assert.equal(await page.locator('html').getAttribute('lang'), lang === 'en' ? 'en' : 'zh-CN');
    assert.equal(await page.locator('[data-language="' + lang + '"][aria-pressed=true]').count(), 2);
  };
  const validateEnglish = async (scope = 'body') => {
    const remaining = await page.locator(scope).evaluate((root) => {
      const found = [];
      const clean = (x) => x?.replaceAll('中文', '').trim();
      for (const e of [root, ...root.querySelectorAll('*')]) {
        if (
          e.closest('script, style, noscript, textarea, pre, code, [data-language]') ||
          !e.getClientRects().length
        )
          continue;
        const parts = Array.from(e.childNodes)
          .filter((n) => n.nodeType === 3)
          .map((n) => n.data);
        for (const s of [...parts, e.title, e.placeholder, e.getAttribute('aria-label')]) {
          if (typeof s === 'string' && /[\u3400-\u9fff]/.test(clean(s))) found.push([e.id || e.tagName, s]);
        }
      }
      return found;
    });
    assert.deepEqual(remaining, []);
  };
  const sizes = [
    320, 360, 375, 395, 414, 480, 535, 536, 560, 561, 635, 650, 660, 760, 761, 820, 920, 921, 980, 1024,
    1081, 1190, 1221, 1280, 1440, 1560, 1920,
  ];
  async function layout(view) {
    for (const width of sizes) {
      await page.setViewportSize({ width, height: 695 });
      const problems = await page.evaluate(() => {
        const failures = [];
        if (document.documentElement.scrollWidth > innerWidth) failures.push('page');
        for (const e of document.querySelectorAll(
          'header, .language, .card, .field, .entry, .editorBar, .barButtons, .result, .actions, .templateCard, .codebox, .modal, button, .faq, .lineLabel, .lead',
        )) {
          if (e.closest('[hidden],#sidebar') || !e.clientWidth) continue;
          if (e.scrollWidth > e.clientWidth + 3)
            failures.push(
              (e.id || e.className || e.tagName) + ' overflows ' + (e.scrollWidth - e.clientWidth) + 'px',
            );
        }
        const buttons = [...document.querySelectorAll('header .language button')];
        if (
          buttons.some(
            (b) => b.getBoundingClientRect().right > innerWidth || b.getBoundingClientRect().left < 0,
          )
        )
          failures.push('language selector');
        return [...new Set(failures)];
      });
      assert.deepEqual(problems, [], view + ' @ ' + width + ': ' + problems.join(', '));
    }
    await page.setViewportSize({ width: 1440, height: 920 });
  }

  await page.goto(file);
  const original = await allCodes();
  assert.equal(original.length, 32);
  assert.equal(await read('#heading'), '命令中心');
  await click('.star');
  await click('#theme');
  await language('en');
  assert.equal(await read('#heading'), 'Command Center');
  assert.equal(await read('#total'), '32 commands');
  assert.equal(await page.title(), 'KTOOL · Command Center');
  assert.deepEqual(await allCodes(), original);
  await validateEnglish();
  await layout('cards');
  await click('#layout');
  await layout('list');
  await click('#layout');
  for (let i = 0; i < 32; i++) {
    await page.locator('.cardLink').nth(i).click();
    assert.equal(await read('#detailCode'), original[i]);
    const title = await read('#detailTitle');
    await validateEnglish('#detail');
    if (i === 0) await layout('details');
    await language('zh', '#detail');
    assert.notEqual(await read('#detailTitle'), title);
    assert.equal(await read('#detailCode'), original[i]);
    await language('en', '#detail');
    assert.equal(await read('#detailTitle'), title);
    if (i === 0) await click('#doCopy');
    await click('#close');
  }
  await click('#cats button:nth-child(2)');
  await page.fill('#search', '本机概览');
  assert.deepEqual(await allCodes(), ['k health']);
  await language('zh');
  assert.equal(await value('#search'), '本机概览');
  assert.equal(await read('#cats .active'), '系统');
  await page.fill('#search', 'system overview');
  assert.deepEqual(await allCodes(), ['k health']);
  await language('en');
  assert.equal(await read('#cats .active'), 'System');
  await page.reload();
  assert.equal(await read('#heading'), 'Command Center');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await nav('star');
  assert.deepEqual(await allCodes(), ['k health']);
  await nav('recent');
  assert.deepEqual(await allCodes(), ['k health']);
  await click('#clearRecent');
  await validateEnglish();
  await nav('templates');
  await layout('templates');
  for (let i = 0; i < 6; i++) {
    await page.locator('.templateCard').nth(i).click();
    await validateEnglish();
    const code = await read('#demo pre');
    assert(!/[\u3400-\u9fff]/.test(code));
    await language('zh');
    await language('en');
    assert.equal(await read('#demo pre'), code);
  }
  await nav('help');
  await page.locator('summary').first().click();
  await language('zh');
  await language('en');
  assert.equal(await page.locator('details[open]').count(), 1);
  await page.locator('details').evaluateAll((nodes) => nodes.forEach((d) => (d.open = true)));
  await validateEnglish();
  await layout('help');
  console.log(
    'PASS 32 bilingual commands and dialogs, cross-language search, navigation, favorites, recent, themes, 6 templates and guide',
  );

  await click('#new');
  await click('[data-preset="1"]');
  await validateEnglish();
  await layout('editor');
  const one = "printf '%s\\n' '中文 English'\n\ndate '+%H:%M'\n";
  const two = 'for name in ["A", "B"]:\n    print("你好", name)\n';
  await page.fill('#line', one);
  await page.fill('#line-2', two);
  await page.fill('#name', 'mixed');
  await page.fill('#name-2', 'loop');
  const source = await read('#create');
  const run = await read('#execute');
  assert.equal(run, 'k mixed && k loop');
  assert(source.startsWith("k batch <<'KTOOL_END'"));
  await page.locator('#line-2').evaluate((el) => {
    el.setSelectionRange(3, 9);
    window.sameArea = el;
  });
  for (const lang of ['zh', 'en', 'zh', 'en']) {
    await language(lang);
    assert.equal(await read('#create'), source);
    assert.equal(await read('#execute'), run);
    assert.equal(await value('#line'), one);
    assert.equal(await value('#line-2'), two);
    assert.equal(await value('#lang-2'), 'py');
    assert.deepEqual(
      await page
        .locator('#line-2')
        .evaluate((el) => [el === window.sameArea, el.selectionStart, el.selectionEnd]),
      [true, 3, 9],
    );
  }
  assert.equal(await page.evaluate(() => localStorage.getItem('ktool-v2:plan')), null);
  await click('#copyCreate');
  assert.equal(await page.evaluate(() => window.copied), source);
  await click('#saveLocal');
  await page.reload();
  await click('#new');
  assert.equal(await read('#create'), source);
  const download = async (name) => {
    const [file] = await Promise.all([page.waitForEvent('download'), click('#exportGroup')]);
    const dst = path.join(dir, name);
    await file.saveAs(dst);
    return dst;
  };
  const en = await download('en.json');
  assert.deepEqual(JSON.parse(await fs.readFile(en, 'utf8')), {
    format: 'ktool/2',
    commands: [
      { name: 'mixed', lang: 'sh', code: one },
      { name: 'loop', lang: 'py', code: two },
    ],
  });
  await page.fill('#name-2', 'mixed');
  assert((await read('#problem')).includes('Check command'));
  assert(await page.isDisabled('#copyCreate'));
  assert((await read('#err-2')).includes('Duplicate'));
  await language('zh');
  assert((await read('#err-2')).includes('重名'));
  await page.setInputFiles('#file', en);
  await page.waitForFunction(() => document.querySelector('#name-2').value === 'loop');
  assert.equal(await read('#create'), source);
  const zh = await download('zh.json');
  assert.deepEqual(await fs.readFile(en), await fs.readFile(zh));
  await language('en');
  await click('.entry:first-child button[title="Move down"]');
  assert.equal(await value('#name'), 'loop');
  await page.setInputFiles('#file', zh);
  await page.waitForFunction(() => document.querySelector('#name').value === 'mixed');
  assert.equal(await read('#create'), source);
  await page.setInputFiles('#file', {
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('invalid'),
  });
  await page.waitForFunction(() => document.querySelector('#toast').textContent.includes('UTF-8'));
  assert.equal(await read('#create'), source);
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw Error();
    };
    document.execCommand = () => false;
  });
  await click('#copyCreate');
  assert(await page.isVisible('#manual'));
  assert.equal(await value('#manualText'), source);
  await validateEnglish('#manual');
  await click('#manualClose');
  console.log(
    'PASS Bash and Python multiline drafts, caret, batch, duplicate errors, equal JSON bytes, import both ways and clipboard fallback',
  );
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('disabled');
      },
    });
  });
  await page.reload();
  await language('en');
  assert((await read('#toast')).includes('this page only'));
  await click('#new');
  await click('#saveLocal');
  assert((await read('#toast')).includes('unavailable'));
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, []);
  console.log(
    'PASS blocked storage, no external requests, no page errors, ' + sizes.length + ' viewport widths',
  );
  await ctx.close();
}

// Replay the viewer's English bootstrap and a local result without starting a server.
async function exerciseViewer(browser) {
  const ctx = await browser.newContext({ offline: true, viewport: { width: 635, height: 669 } });
  try {
    const page = await ctx.newPage();
    page.setDefaultTimeout(5000);
    const markup = (await fs.readFile(path.resolve(__dirname, '..', 'START.html'), 'utf8')).replace(
      '<html lang="zh-CN">',
      '<html lang="en" data-initial-language="en">',
    );
    const languages = [];
    const base = 'http://127.0.0.1:12345';
    await page.route('**/*', async (route) => {
      const request = route.request();
      if (request.url() === base + '/')
        return route.fulfill({ contentType: 'text/html; charset=utf-8', body: markup });
      if (request.url() === base + '/api/health' && request.method() === 'POST') {
        const language = request.headers()['x-ktool-language'];
        languages.push(language);
        return route.fulfill({
          json: {
            ok: true,
            output:
              (language === 'zh' ? '本机概览' : 'System overview') + '\n' + 'sample line\n'.repeat(15),
          },
        });
      }
      return route.abort();
    });
    await page.goto(base + '/#kt=' + 'x'.repeat(43));
    assert.equal(await page.locator('#heading').textContent(), 'Command Center');
    assert.equal(await page.locator('.quick').count(), 9);
    await page.locator('.quick').first().click();
    await page.waitForFunction(() =>
      document.querySelector('#output').textContent.startsWith('System overview'),
    );
    for (const [width, height] of [
      [1280, 648],
      [635, 669],
      [320, 695],
      [1366, 768],
    ]) {
      await page.setViewportSize({ width, height });
      const visible = await page.evaluate(() => {
        const dialog = document.getElementById('detail');
        const button = document.getElementById('doRun');
        const box = dialog.getBoundingClientRect();
        const action = button.getBoundingClientRect();
        return (
          action.bottom <= box.bottom &&
          action.right <= box.right &&
          dialog.scrollWidth <= dialog.clientWidth + 1
        );
      });
      assert(visible, 'Refresh button outside the dialog at ' + width + ' × ' + height);
    }
    await page.setViewportSize({ width: 635, height: 669 });
    await page.locator('#detail [data-language="zh"]').click();
    assert.equal(await page.locator('#detailTitle').textContent(), '本机概览');
    assert.equal(await page.locator('#doRun').textContent(), '刷新结果');
    assert.deepEqual(languages, ['en']);
    await page.locator('#doRun').click();
    await page.waitForFunction(() => document.querySelector('#output').textContent.startsWith('本机概览'));
    await page.locator('#detail [data-language="en"]').click();
    assert.equal(await page.locator('#doRun').textContent(), 'Refresh');
    assert.deepEqual(languages, ['en', 'zh']);
    console.log('PASS offline viewer fixture, language switching and explicit refresh');
  } finally {
    await ctx.close();
  }
}

async function main() {
  const file = pathToFileURL(path.resolve(__dirname, '..', 'START.html')).href;
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'ktool-lang-'));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.KTOOL_BROWSER || undefined,
      headless: true,
      args: ['--disable-background-networking', '--no-first-run', '--disable-sync', '--disable-extensions'],
    });
    await exercise(browser, file, dir);
    await exerciseViewer(browser);
  } finally {
    if (browser) await browser.close();
    for (const name of ['en.json', 'zh.json']) await fs.rm(path.join(dir, name), { force: true });
    await fs.rmdir(dir);
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

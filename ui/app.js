'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const paths = {
    terminal: 'm4 6 6 6-6 6m9 0h7',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    star: 'm12 2 3.04 6.34 6.96 1-5.03 4.92 1.2 6.94L12 17.93 5.83 21.2l1.2-6.94L2 9.34l6.96-1Z',
    history: 'M3 12a9 9 0 1 0 2-5.7L3 9m0-6v6h6m3-2v5l3 2',
    magic: 'M4 20 2.5 18.5 15 6l3 3L5.5 21.5Zm7-10 3 3M6 2v5m-2.5-2.5h5M20 13v6m-3-3h6M19 1v4m-2-2h4',
    code: 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3 10 21',
    book: 'M12 6C9 3 4 4 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-2 0-7-1-10 2Zm0 0v14',
    keyboard:
      'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
    moon: 'M21 13.2A9.2 9.2 0 1 1 10.8 3 7.4 7.4 0 0 0 21 13.2Z',
    sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    menu: 'M3 5h18M3 12h18M3 19h18',
    close: 'm6 6 12 12M6 18 18 6',
    plus: 'M4 12h16M12 4v16',
    copy: 'M8 10q0-2 2-2h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2ZM5 16q-2 0-2-2V5q0-2 2-2h9q2 0 2 2',
    arrow: 'M4 12h16m-6-6 6 6-6 6',
    list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
    upload: 'M12 16V3m-5 5 5-5 5 5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
    download: 'M12 3v13m-5-5 5 5 5-5M3 16v3q0 2 2 2h14q2 0 2-2v-3',
    save: 'M5 3h11l5 5v11q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM7 21v-8h10v8M8 3v5h7V3',
    shield: 'M12 2c3 2 6 3 8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6',
    cpu: 'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    wifi: 'M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01',
    drive: 'M2 14 5 5q.4-1 2-1h10q1.6 0 2 1l3 9v4q0 2-2 2H4q-2 0-2-2Zm0 0h20M6 17h.1m3 0h.1',
    usb: 'M12 17V2m-3 3 3-3 3 3M6 11v2l6 3m0-3 6-3V8m-2-3h4v3h-4zM8 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    folder: 'M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Zm0 4h20',
    power: 'M3 6h15q2 0 2 2v8q0 2-2 2H3q-2 0-2-2V8q0-2 2-2ZM23 10v4M12 8l-3 4h4l-3 4',
    clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
    notes: 'M5 3h14q1 0 1 2v10l-6 6H5q-1 0-1-2V5q0-2 1-2Zm9 18v-6h6M8 8h8m-8 4h4',
    activity: 'M2 12h5l3-9 4 18 3-9h5',
    memory: 'M3 5h18v13h-8l-1 2-1-2H3ZM7 9v4m5-4v4m5-4v4M3 16h18',
    edit: 'M14 5 19 10m-16 11 5-1L21 7q2-2 0-4t-4 0L4 16Z',
    play: 'm6 3 15 9-15 9z',
    check: 'm5 12 5 5L20 6',
    down: 'M12 4v16m-7-7 7 7 7-7',
    up: 'M12 20V4m-7 7 7-7 7 7',
    trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    eye: 'M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  };
  function icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'ic');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', paths[key] || paths.terminal);
    svg.append(path);
    return svg;
  }
  function el(tag, css, text) {
    const n = document.createElement(tag);
    if (css) n.className = css;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function button(text, css, handler, key) {
    const b = el('button', css);
    b.type = 'button';
    if (key) b.append(icon(key));
    if (text) b.append(text);
    b.onclick = handler;
    return b;
  }
  function tool(label, key, handler, css = '') {
    const b = button('', 'icon ' + css, handler, key);
    labelTool(b, label);
    return b;
  }
  function labelTool(b, label) {
    b.title = label;
    b.setAttribute('aria-label', label);
  }
  function tile(key, tone) {
    const t = el('span', 'tile t' + tone);
    t.append(icon(key));
    return t;
  }
  document.querySelectorAll('[data-i]').forEach((e) => e.append(icon(e.dataset.i)));
  const prefix = 'ktool-v2:';
  function get(k, fallback) {
    try {
      return JSON.parse(localStorage.getItem(prefix + k)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function store(k, data) {
    try {
      if (data === null) localStorage.removeItem(prefix + k);
      else localStorage.setItem(prefix + k, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }
  let toastTimer;
  function toast(message) {
    const t = $('toast');
    (document.querySelector('dialog[open]') || document.body).append(t);
    t.textContent = message;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 2300);
  }
  let session = '';
  if (location.protocol === 'http:' && location.hostname === '127.0.0.1') {
    const match = location.hash.match(/^#kt=([A-Za-z0-9_-]{43})$/);
    if (match) session = match[1];
    try {
      if (session) sessionStorage.setItem('ktSession', session);
      else session = sessionStorage.getItem('ktSession') || '';
    } catch {}
    if (match) history.replaceState(null, '', '/');
  }
  const live = !!session;
  async function copy(value, id, feedback = '已复制到剪贴板') {
    if (!value) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {}
    if (!ok) {
      const holder = el('textarea', 'copyBuffer');
      holder.value = value;
      const prev = document.activeElement;
      (document.querySelector('dialog[open]') || document.body).append(holder);
      holder.focus({ preventScroll: true });
      holder.select();
      try {
        ok = document.execCommand('copy');
      } catch {}
      holder.remove();
      if (prev) prev.focus({ preventScroll: true });
    }
    if (!ok) {
      $('manualText').value = value;
      $('manual').showModal();
      $('manualText').select();
      return;
    }
    if (id) record(id);
    toast(feedback);
  }
  $('manualClose').onclick = () => $('manual').close();
  function codebox(value, id, query) {
    const box = el('div', 'codebox');
    box.append(el('code', '', value));
    if (query) box.append(button('查看', 'quick', query));
    box.append(tool('复制 ' + value, 'copy', () => copy(value, id)));
    return box;
  }
  function theme(light) {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    $('theme').replaceChildren(icon(light ? 'moon' : 'sun'));
    labelTool($('theme'), light ? '切换深色主题' : '切换浅色主题');
  }
  theme(get('light', false) === true);
  $('theme').onclick = () => {
    const light = document.documentElement.dataset.theme !== 'light';
    theme(light);
    store('light', light);
  };

  // The live viewer only accepts these fixed, read-only lookups.
  const queries = new Set('health sys ip disk usb space mem time power'.split(' '));
  const groups = ['全部', '系统', '网络', '存储', '脚本', '笔记', '工具'];
  const catalog = [
    [
      'health',
      1,
      'activity',
      0,
      '本机概览',
      '查看核心数、可用内存和磁盘余量',
      '适合开机后快速查看当前 Kali 环境的运行状态。',
      '状态 健康 概况 overview',
    ],
    [
      'ip',
      2,
      'wifi',
      1,
      '网络状态',
      '查看本机 IP、网络接口和默认路由',
      '只读取本机的网络设置。窗口版显示虚拟网卡的信息。',
      '连接 地址 网卡 wifi net',
    ],
    [
      'disk',
      3,
      'drive',
      2,
      '磁盘分区',
      '列出设备、分区、容量和挂载位置',
      '可用卷标找到工具盘。此命令只列出信息。',
      '盘符 硬盘 lsblk',
    ],
    [
      'sys',
      1,
      'cpu',
      3,
      '系统信息',
      '查看系统版本、处理器和运行时间',
      '同时列出 Python 版本、负载和内存统计。',
      'CPU 内存 uptime',
    ],
    [
      'usb',
      3,
      'usb',
      4,
      'USB 设备',
      '查看已连接设备和工具盘剩余空间',
      '窗口版看到的是虚拟设备。实体 U 盘和窗口版各自保存数据。',
      'U盘 u 盘 设备 剩余',
    ],
    [
      'list',
      4,
      'list',
      5,
      '我的脚本',
      '列出可运行的脚本和对应短命令',
      '先用 k show 名称 阅读文件，再用 k 名称 运行。',
      '目录 文件 所有 程序',
    ],
    [
      'note',
      5,
      'edit',
      5,
      '快速记笔记',
      '在终端输入一条带时间的随手记',
      '输入内容后回车，留空取消。笔记以明文保存在 notes/notes.txt。',
      '写入 保存 记录',
    ],
    [
      'notes',
      5,
      'notes',
      0,
      '最近笔记',
      '读取最近保存的 20 条笔记',
      '完整记录保存在工具目录的 notes 文件夹中。',
      '历史 记录',
    ],
    [
      'backup',
      3,
      'save',
      1,
      '备份脚本和笔记',
      '打包成 ZIP 并检查压缩包是否可读',
      '文件保存在 backups 目录中，没有加密。建议将备份另存到其他磁盘。',
      '压缩 导出 保存',
    ],
    [
      'save',
      4,
      'magic',
      0,
      '多行 Bash',
      '将多行命令保存为一个快捷命令',
      '输入后粘贴多行程序，最后单独输入 ::end 并回车。示例名 report 可以更改。',
      '代码 多行 脚本 新建',
      'k save report',
    ],
    [
      'savepy',
      4,
      'code',
      2,
      '多行 Python',
      '保存一段带缩进的 Python 程序',
      '粘贴程序，单独一行输入 ::end 结束。已存在的文件不会被覆盖。',
      '代码 脚本 多行 编写',
      'k save demo py',
    ],
    [
      'batch',
      4,
      'download',
      1,
      '批量保存',
      '从一个 JSON 方案导入多条命令',
      '在方案所在目录运行，文件名改为实际下载的名称。也可在快捷命令页一键复制整组。',
      '导出 导入 多条 多行',
      'k batch ktool-plan.json',
    ],
    [
      'space',
      3,
      'drive',
      3,
      '可用空间',
      '按文件系统列出已用和剩余容量',
      '适合对比各挂载点的磁盘占用，过滤部分内存盘与只读系统镜像。',
      'df disk 空间',
    ],
    [
      'mem',
      1,
      'memory',
      5,
      '内存用量',
      '查看可用内存、缓存和交换空间',
      '关注 available 一列，表示目前可分配给程序的内存。',
      'RAM free',
    ],
    [
      'power',
      1,
      'power',
      1,
      '电池与供电',
      '查看电量、充电状态和外接电源',
      '需要系统报告电池信息。虚拟机里可能看不到宿主机电池。',
      '充电 笔记本',
    ],
    [
      'time',
      1,
      'clock',
      0,
      '日期与时区',
      '显示本地日期、时间和时区偏移',
      '时间来自当前 Kali 系统。',
      '日期 时间 时钟',
    ],
    [
      'find',
      4,
      'search',
      3,
      '查找脚本',
      '按名字的一部分查找已保存的程序',
      '运行后按提示输入关键词，也可直接输入 k find he。',
      '搜索',
    ],
    [
      'show',
      4,
      'eye',
      1,
      '查看源码',
      '在运行前阅读脚本内容',
      '把 hello 换成自己的脚本名。查看内容不会执行脚本。',
      '代码 预览',
      'k show hello',
    ],
    [
      'edit',
      4,
      'edit',
      4,
      '修改脚本',
      '在 nano 中编辑一个现有脚本',
      '运行后选择脚本。按 Ctrl + O、回车写入，再按 Ctrl + X 退出。',
      '更新 已有 编辑',
    ],
    [
      'py',
      4,
      'code',
      2,
      '编写 Python',
      '用 nano 新建或编辑 Python 文件',
      'demo 是示例名称，保存后输入 k demo 运行。',
      '编程 新建 编辑',
      'k py demo',
    ],
    [
      'sh',
      4,
      'terminal',
      0,
      '编写 Bash',
      '用 nano 新建或编辑 Shell 文件',
      'task 是示例名称，保存后输入 k task 运行。',
      '编程 新建 编辑',
      'k sh task',
    ],
    [
      'add',
      4,
      'plus',
      5,
      '快速添加',
      '按提示保存一条简短的 Bash 指令',
      '输入 date 后回车保存，随后输入 k clock 查看时间。编写多行请使用 k save。',
      '单行 旧版',
      'k add clock',
    ],
    [
      'run',
      4,
      'play',
      1,
      '运行脚本',
      '从已有的程序里选择一个运行',
      '输入名称即可，也能直接输入 k 名字。只运行已核对过的程序。',
      '执行',
    ],
    [
      'hello',
      4,
      'terminal',
      3,
      '问候示例',
      '向 Python 示例传入一个名字',
      'hello.py 会显示问候语和当前时间。可以把 Kali 换成喜欢的称呼。',
      '你好 参数',
      'k hello Kali',
    ],
    [
      'now',
      4,
      'clock',
      0,
      '时间示例',
      '用 Bash 打印当前时间和工作目录',
      '用 k show now 查看示例代码。',
      '日期 时间 工作目录',
    ],
    [
      'count',
      4,
      'code',
      4,
      '字符统计',
      '用 Python 统计字符和数字的个数',
      '输入的文字包含空格时，请用引号包起来。',
      'Python 字数 数字',
      "k count 'Hello 123'",
    ],
    [
      'ui',
      6,
      'grid',
      0,
      '图形命令中心',
      '在浏览器里查看本机查询结果',
      '在 Kali 中开启本地会话，按 Ctrl + C 结束。20 分钟没有查询会自动退出。',
      '实时 界面 在线',
    ],
    [
      'guide',
      6,
      'book',
      1,
      '离线命令卡',
      '打开随工具盘附带的离线页面',
      '可以浏览、复制命令，也可以编写多行脚本和导出方案。',
      '手册 页面',
    ],
    [
      'open',
      6,
      'folder',
      3,
      '打开工具目录',
      '在文件管理器中打开工具文件夹',
      '可以在这里找到脚本、笔记和备份。',
      '目录 文件夹',
    ],
    [
      'menu',
      6,
      'menu',
      5,
      '中文菜单',
      '使用数字选择要执行的功能',
      '输入 0 返回终端，再粘贴多行保存命令。',
      '选择 菜单',
      'k',
    ],
    [
      'help',
      6,
      'book',
      2,
      '命令帮助',
      '在终端查看用法和示例',
      '包含快捷脚本、工具备份与查看系统状态的常用方法。',
      '使用 帮助',
    ],
    [
      'version',
      6,
      'terminal',
      4,
      '查看版本',
      '确认当前终端使用的 KTOOL 版本',
      '使用多行和批量功能时，请先确认工具盘是 2.0 或更高版本。',
      '升级 版本',
    ],
  ].map(([id, cat, glyph, tone, title, desc, help, tags, cmd]) => ({
    id,
    cat,
    glyph,
    tone,
    title,
    desc,
    help,
    tags,
    cmd: cmd || 'k ' + id,
  }));
  const byId = new Map(catalog.map((c) => [c.id, c]));
  function readIds(k) {
    const a = get(k, []);
    return Array.isArray(a) ? [...new Set(a.filter((id) => byId.has(id)))] : [];
  }
  let starred = new Set(readIds('stars')),
    recent = readIds('recent'),
    list = get('list', false) === true;
  let view = 'all',
    cat = 0,
    shown = [],
    selected,
    requestSeq = 0;
  function record(id) {
    if (!byId.has(id)) return;
    recent = [id, ...recent.filter((i) => i !== id)].slice(0, 24);
    store('recent', recent);
    if (view === 'recent') draw();
  }
  function starButton(b, c, detail = false) {
    const yes = starred.has(c.id);
    b.setAttribute('aria-pressed', String(yes));
    if (detail) {
      b.replaceChildren(icon('star'), yes ? '已收藏' : '收藏');
      b.classList.toggle('on', yes);
    }
    labelTool(b, (yes ? '取消收藏' : '收藏') + ' · ' + c.title);
  }
  function toggleStar(c) {
    const yes = starred.has(c.id);
    if (yes) starred.delete(c.id);
    else starred.add(c.id);
    const saved = store('stars', [...starred]);
    draw();
    if ($('detail').open) starButton($('keep'), c, true);
    toast((yes ? '已取消收藏' : '已加入我的收藏') + (saved ? '' : ' · 仅本次有效'));
  }
  function card(c) {
    const box = el('article', 'card'),
      h = el('div', 'cardHead'),
      title = el('h3');
    const open = button(c.title, 'cardLink', () => detail(c));
    open.setAttribute('aria-haspopup', 'dialog');
    title.append(open);
    const star = tool('收藏', 'star', () => toggleStar(c), 'star');
    starButton(star, c);
    h.append(tile(c.glyph, c.tone), title, star);
    box.append(
      h,
      el('p', '', c.desc),
      codebox(c.cmd, c.id, live && queries.has(c.id) ? () => detail(c, true) : null),
    );
    return box;
  }
  function draw() {
    const q = $('search').value.trim().toLowerCase();
    $('starCount').textContent = starred.size;
    $('hero').hidden = view !== 'all' || !!q;
    $('clearRecent').hidden = view !== 'recent' || !recent.length;
    $('cats')
      .querySelectorAll('button')
      .forEach((b, i) => {
        b.classList.toggle('active', i === cat);
        b.setAttribute('aria-pressed', String(i === cat));
      });
    const pool =
      view === 'star'
        ? [...starred].map((i) => byId.get(i))
        : view === 'recent'
          ? recent.map((i) => byId.get(i))
          : catalog;
    shown = pool.filter(
      (c) =>
        (!cat || c.cat === cat) &&
        q
          .split(/\s+/)
          .every((s) =>
            [c.cmd, c.title, c.desc, c.tags, groups[c.cat]].join(' ').toLowerCase().includes(s),
          ),
    );
    $('total').textContent = shown.length + ' 条命令';
    $('grid').classList.toggle('list', list);
    $('grid').replaceChildren(...shown.map(card));
    $('empty').hidden = !!shown.length;
    if (!shown.length) {
      const blank = !pool.length;
      $('emptyName').textContent = blank
        ? view === 'star'
          ? '还没有收藏'
          : '还没有使用记录'
        : '没有找到匹配的命令';
      $('emptyText').textContent = blank
        ? view === 'star'
          ? '点击卡片右上角的星标，常用命令就会出现在这里。'
          : '复制命令卡或查看本机结果后，会在这里显示。'
        : '试着换个关键词，或切换到全部分类。';
    }
    $('layout').replaceChildren(icon(list ? 'grid' : 'list'));
    labelTool($('layout'), list ? '切换卡片视图' : '切换列表视图');
  }
  groups.forEach((name, i) =>
    $('cats').append(
      button(name, '', () => {
        cat = i;
        draw();
      }),
    ),
  );
  $('clearRecent').onclick = () => {
    recent = [];
    store('recent', []);
    draw();
    toast('已清空使用记录');
  };
  $('layout').onclick = () => {
    list = !list;
    store('list', list);
    draw();
  };
  $('search').oninput = draw;
  $('search').onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing && shown.length) copy(shown[0].cmd, shown[0].id);
    if (e.key === 'Escape') {
      $('search').value = '';
      draw();
      $('search').blur();
    }
  };
  function detail(c, run = false) {
    selected = c;
    $('detailTitle').textContent = c.title;
    $('detailIcon').className = 'tile t' + c.tone;
    $('detailIcon').replaceChildren(icon(c.glyph));
    $('explainer').textContent = c.desc + '。';
    $('detailCode').textContent = c.cmd;
    $('detailHelp').textContent = c.help;
    $('readResult').hidden = true;
    $('output').textContent = '';
    starButton($('keep'), c, true);
    $('doRun').hidden = !live || !queries.has(c.id);
    $('doRun').disabled = false;
    $('doRun').textContent = '查看结果';
    $('detail').showModal();
    if (run) query(c);
  }
  async function query(c) {
    if (!live || !queries.has(c.id)) return;
    const seq = ++requestSeq;
    $('readResult').hidden = false;
    $('output').textContent = '正在读取本机信息…';
    $('doRun').disabled = true;
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    try {
      const r = await fetch('/api/' + c.id, {
        method: 'POST',
        cache: 'no-store',
        redirect: 'error',
        credentials: 'omit',
        headers: { 'X-Ktool-Key': session },
        signal: controller.signal,
      });
      if (!r.ok) throw Error('Unavailable');
      const data = await r.json();
      if (seq !== requestSeq) return;
      $('output').textContent = (data.ok ? '' : '查询未完成\n') + (data.output || '暂无数据');
      if (data.ok) record(c.id);
    } catch {
      if (seq === requestSeq)
        $('output').textContent = '无法连接本机会话。请在 Kali 终端重新输入 k ui，或复制命令手动查看。';
    } finally {
      clearTimeout(timer);
      if (seq === requestSeq) {
        $('doRun').disabled = false;
        $('doRun').textContent = '刷新结果';
      }
    }
  }
  $('detail').onclose = () => {
    ++requestSeq;
    $('output').textContent = '';
  };
  $('close').onclick = () => $('detail').close();
  $('keep').onclick = () => toggleStar(selected);
  $('doCopy').onclick = $('detailCopy').onclick = () => copy(selected.cmd, selected.id);
  $('doRun').onclick = () => query(selected);
  $('detail').onclick = (e) => {
    if (e.target === $('detail')) $('detail').close();
  };
  $('copyStart').onclick = () => copy($('start').textContent, live ? 'health' : null);
  if (live) {
    $('heroTag').textContent = '本机会话';
    $('heroTitle').textContent = 'KTOOL 已启用';
    $('heroText').textContent = '点击命令卡上的「查看」，读取这台 Kali 的状态。';
    $('start').textContent = 'k health';
    $('statusLabel').textContent = '本机查询模式';
    $('heroHint').firstChild.textContent = '在原终端按 ';
    $('heroHint').querySelector('code').textContent = 'Ctrl + C';
    $('heroHint').querySelector('code').nextSibling.textContent = ' 结束会话。';
    $('footText').textContent = '仅在本机查询，快捷脚本需手动运行';
  }

  const presets = [
    {
      name: 'daily',
      title: '日期与空间',
      hint: '显示日期和根目录余量',
      lang: 'sh',
      tone: 0,
      glyph: 'drive',
      code: "echo '今天的系统概况'\ndate '+%Y-%m-%d %H:%M'\ndf -h /",
    },
    {
      name: 'greet',
      title: 'Python 问候',
      hint: '练习多行循环和缩进',
      lang: 'py',
      tone: 1,
      glyph: 'code',
      code: 'names = ["Kali", "朋友"]\nfor name in names:\n    print(f"你好，{name}！")',
    },
    {
      name: 'usage',
      title: '内存与进程',
      hint: '列出占用内存较多的进程',
      lang: 'sh',
      tone: 2,
      glyph: 'memory',
      code: "free -h\necho '内存占用较高的进程'\nps -eo comm,%mem --sort=-%mem | head -n 6",
    },
    {
      name: 'week',
      title: '未来七天',
      hint: '用日期对象生成一周日历',
      lang: 'py',
      tone: 3,
      glyph: 'clock',
      code: 'from datetime import date, timedelta\n\ntoday = date.today()\nfor i in range(7):\n    day = today + timedelta(days=i)\n    print(day, "星期" + "一二三四五六日"[day.weekday()])',
    },
    {
      name: 'files',
      title: '脚本清单',
      hint: '统计当前目录下的脚本大小',
      lang: 'py',
      tone: 4,
      glyph: 'folder',
      code: 'from pathlib import Path\n\nfor item in sorted(Path(".").iterdir()):\n    if item.is_file() and item.suffix in (".py", ".sh"):\n        print(item.name, item.stat().st_size, "字节")',
    },
    {
      name: 'welcome',
      title: '带参数的命令',
      hint: '试试 k welcome Kali',
      lang: 'sh',
      tone: 5,
      glyph: 'terminal',
      code: 'if [ "$#" -gt 0 ]; then\n    printf \'你好，%s！\\n\' "$1"\nelse\n    echo "你好，朋友！"\nfi',
    },
  ];
  const MAX = 32,
    groupLimit = 512 * 1024,
    codeLimit = 64 * 1024;
  const reserved = new Set(
    'sys ip net disk usb note notes py sh add list run edit show open guide help menu q quit exit k con aux nul prn hello count now ui health space power find backup mem time save batch version inbox'.split(
      ' ',
    ),
  );
  const enc = new TextEncoder(),
    bytes = (s) => enc.encode(s).length;
  const row = ({ name, lang, code }) => ({ name, lang, code: code.replace(/\r\n?/g, '\n') });
  function groupJSON(data) {
    return JSON.stringify({ format: 'ktool/2', commands: data.map(row) }, null, 2) + '\n';
  }
  function validate(r, all) {
    if (!/^[a-z][a-z0-9_-]{0,31}$/.test(r.name))
      return '用小写字母开头，可含小写字母、数字、下划线和短横线，最多 32 位。';
    if (reserved.has(r.name) || /^(com|lpt)[1-9]$/.test(r.name))
      return '这个名字已被内置功能、示例或系统占用，请换一个。';
    if (all.filter((a) => a.name === r.name).length > 1) return '组内有重名命令，请改成不同的名字。';
    if (!['sh', 'py'].includes(r.lang)) return '请选择 Bash 或 Python。';
    if (!r.code.trim()) return '请先输入程序内容。';
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\ud800-\udfff]/u.test(r.code)) return '请去掉不可见控制字符。';
    if (bytes(r.code) + (r.code.endsWith('\n') ? 0 : 1) > codeLimit) return '单条程序最多 64 KiB。';
    return '';
  }
  function readPlan(value) {
    if (
      !value ||
      value.format !== 'ktool/2' ||
      !Array.isArray(value.commands) ||
      value.commands.length < 1 ||
      value.commands.length > MAX
    )
      throw Error('请选择含有 1–32 条命令的 KTOOL 2.0 方案。');
    const data = value.commands.map((v) => {
      if (!v || !['name', 'lang', 'code'].every((k) => typeof v[k] === 'string'))
        throw Error('每条命令需包含名称、语言和内容。');
      return row(v);
    });
    data.forEach((r, i) => {
      const msg = validate(r, data);
      if (msg) throw Error('第 ' + (i + 1) + ' 条 · ' + msg);
    });
    if (bytes(groupJSON(data)) > groupLimit) throw Error('整组方案需控制在 512 KiB 内。');
    return data;
  }
  function saveText(data) {
    const first = data[0],
      single = data.length === 1;
    const literal = single ? first.code : groupJSON(data);
    let delimiter = 'KTOOL_END';
    const lines = new Set(literal.split('\n').map((s) => s.trim()));
    while (lines.has(delimiter)) delimiter += '_';
    const cmd = single ? 'k save ' + first.name + ' ' + first.lang : 'k batch';
    return cmd + " <<'" + delimiter + "'\n" + literal + (literal.endsWith('\n') ? '' : '\n') + delimiter;
  }
  let rows = [row(presets[0])],
    saved = '',
    fresh = true,
    generated = '',
    runAll = '';
  try {
    const data = get('plan', null);
    if (data) {
      rows = readPlan(data);
      saved = groupJSON(rows);
      fresh = false;
    }
  } catch {
    toast('原方案未能读取。可以重新导入 JSON 文件。');
  }
  function blank() {
    return { name: '', lang: 'sh', code: '' };
  }
  function unique(name) {
    if (!name) return '';
    let suffix = 2,
      trial = name;
    while (rows.some((r) => r.name === trial)) {
      const end = '_' + suffix++;
      trial = name.slice(0, 32 - end.length) + end;
    }
    return trial;
  }
  function jumpTo(i, focus = true) {
    const node = $('entries').children[i];
    if (!node) return;
    node.scrollIntoView({ block: 'nearest' });
    if (focus) node.querySelector('input').focus({ preventScroll: true });
  }
  function addItem(item, replace = false) {
    const r = item ? row(item) : blank();
    if ((replace && fresh) || (rows.length === 1 && !rows[0].name && !rows[0].code)) rows = [r];
    else {
      if (rows.length >= MAX) {
        toast('一组最多添加 32 条命令');
        return;
      }
      r.name = unique(r.name);
      rows.push(r);
    }
    fresh = false;
    if (view !== 'build') goView('build');
    renderRows();
    jumpTo(rows.length - 1);
  }
  function shift(i, delta) {
    const next = i + delta;
    if (next < 0 || next >= rows.length) return;
    [rows[i], rows[next]] = [rows[next], rows[i]];
    fresh = false;
    renderRows();
    jumpTo(next);
  }
  function drop(i) {
    if (
      (rows[i].code || rows[i].name) &&
      !confirm('移除第 ' + (i + 1) + ' 条编辑内容？已保存到 Kali 的脚本不会改变。')
    )
      return;
    rows.splice(i, 1);
    if (!rows.length) rows.push(blank());
    fresh = false;
    renderRows();
    jumpTo(Math.min(i, rows.length - 1));
  }
  function fieldLabel(text, forId) {
    const label = el('label', '', text);
    label.htmlFor = forId;
    return label;
  }
  function editor(r, i) {
    const base = i ? '-' + (i + 1) : '';
    const container = el('section', 'entry box'),
      head = el('div', 'entryHead'),
      title = el('strong');
    title.append(el('b', '', String(i + 1).padStart(2, '0')), '快捷命令');
    const tools = el('div', 'rowTools'),
      up = tool('上移', 'up', () => shift(i, -1)),
      down = tool('下移', 'down', () => shift(i, 1));
    const duplicate = tool('复制为新命令', 'copy', () => addItem(r));
    up.disabled = i === 0;
    down.disabled = i === rows.length - 1;
    duplicate.disabled = rows.length >= MAX;
    tools.append(
      up,
      down,
      duplicate,
      tool('移除这一条', 'trash', () => drop(i), 'remove'),
    );
    head.append(title, tools);
    const fields = el('div', 'fieldrow'),
      left = el('div'),
      right = el('div');
    const name = el('input');
    name.id = 'name' + base;
    name.value = r.name;
    name.placeholder = '如 daily';
    name.autocomplete = 'off';
    name.spellcheck = false;
    name.autocapitalize = 'off';
    const wrap = el('div', 'field');
    wrap.append(el('span', '', 'k'), name);
    left.append(fieldLabel('短命令名', name.id), wrap);
    const lang = el('select');
    lang.id = 'lang' + base;
    lang.add(new Option('Bash', 'sh'));
    lang.add(new Option('Python', 'py'));
    lang.value = r.lang;
    right.append(fieldLabel('语言', lang.id), lang);
    fields.append(left, right);
    const area = el('textarea');
    area.id = 'line' + base;
    area.value = r.code;
    area.rows = Math.min(14, Math.max(5, r.code.split('\n').length + 1));
    area.spellcheck = false;
    area.autocapitalize = 'off';
    area.autocomplete = 'off';
    area.wrap = 'soft';
    const top = fieldLabel('多行代码', area.id);
    top.className = 'lineLabel';
    top.append(el('small', '', '按回车换行'));
    const shell = el('div', 'editorShell'),
      lines = el('div', 'gutter');
    lines.setAttribute('aria-hidden', 'true');
    shell.append(lines, area);
    area.onscroll = () => {
      lines.scrollTop = area.scrollTop;
    };
    const bottom = el('div', 'entryBottom'),
      count = el('span', 'count');
    const single = button(
      '复制本条保存命令',
      'textOnly oneSave',
      () => copy(saveText([r]), null, '已复制这条命令的保存步骤'),
      'copy',
    );
    bottom.append(count, single);
    const err = el('p', 'err');
    err.id = 'err' + base;
    err.hidden = true;
    for (const f of [name, lang, area]) f.setAttribute('aria-describedby', err.id);
    container.append(head, fields, top, shell, bottom, err);
    function change() {
      r.name = name.value;
      r.lang = lang.value;
      r.code = area.value;
      fresh = false;
      refreshPlan();
    }
    name.oninput = area.oninput = lang.onchange = change;
    area.onkeydown = (e) => {
      if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
        if (
          area.selectionStart === area.selectionEnd &&
          area.value.slice(0, area.selectionStart).endsWith('\n')
        ) {
          e.preventDefault();
          area.setRangeText('    ', area.selectionStart, area.selectionEnd, 'end');
          change();
        }
      }
    };
    return container;
  }
  function renderRows() {
    $('entries').replaceChildren(...rows.map(editor));
    refreshPlan();
  }
  function refreshPlan() {
    const errors = rows.map((r) => validate(r, rows));
    const encoded = groupJSON(rows),
      size = bytes(encoded);
    const firstBad = errors.findIndex(Boolean);
    $('entries')
      .querySelectorAll('.entry')
      .forEach((box, i) => {
        const n = rows[i].code.split('\n').length;
        const gutter = box.querySelector('.gutter'),
          area = box.querySelector('textarea');
        if (n <= 2500 && String(n) !== gutter.dataset.n) {
          gutter.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
          gutter.dataset.n = n;
        }
        gutter.hidden = n > 2500;
        gutter.scrollTop = area.scrollTop;
        box.querySelector('.count').textContent = n + ' 行 · ' + bytes(rows[i].code) + ' B';
        box.querySelector('textarea').placeholder =
          rows[i].lang === 'py' ? 'for i in range(3):\n    print(i)' : "date\necho '你好，Kali'";
        box.querySelector('.oneSave').disabled = !!errors[i];
        const err = box.querySelector('.err');
        err.hidden = !errors[i];
        err.textContent = errors[i];
        box.classList.toggle('bad', !!errors[i] && !!(rows[i].name || rows[i].code));
        box
          .querySelector('input')
          .setAttribute(
            'aria-invalid',
            String(!!errors[i] && !validate({ ...rows[i], name: 'sample_name_1' }, [])),
          );
      });
    const problem =
      firstBad >= 0
        ? '请检查第 ' + (firstBad + 1) + ' 条命令。'
        : size > groupLimit
          ? '方案超过 512 KiB，请拆成多组。'
          : '';
    const ok = !problem;
    generated = ok ? saveText(rows) : '';
    runAll = ok ? rows.map((r) => 'k ' + r.name).join(' && ') : '';
    $('cmdCount').textContent = rows.length + ' 条命令';
    $('mineCount').hidden = fresh;
    $('mineCount').textContent = rows.length;
    $('problem').hidden = ok;
    $('problem').textContent = problem;
    $('create').hidden = !ok;
    $('create').textContent = generated;
    $('copyCreate').querySelector('span').textContent =
      rows.length === 1 ? '复制保存命令' : '复制整组保存命令（' + rows.length + '）';
    for (const k of ['copyCreate', 'copyRun', 'exportGroup', 'saveLocal']) $(k).disabled = !ok;
    $('append').disabled = rows.length === MAX;
    if (view === 'build') $('new').disabled = rows.length >= MAX;
    const jumpItems = rows.map((r, i) =>
      button(
        i + 1 + ' · ' + (/^[a-z][a-z0-9_-]{0,31}$/.test(r.name) ? 'k ' + r.name : '未命名'),
        'jumpCmd',
        () => jumpTo(i),
      ),
    );
    $('jump').replaceChildren(
      ...jumpItems,
      button(
        '去复制',
        'jumpGo',
        () => {
          $('previewSteps').focus({ preventScroll: true });
          $('previewSteps').scrollIntoView({ block: 'start' });
        },
        'down',
      ),
    );
    $('runs').replaceChildren(...rows.filter((r, i) => !errors[i]).map((r) => codebox('k ' + r.name)));
    $('sequence').hidden = !ok || rows.length < 2;
    $('execute').textContent = runAll;
    $('forget').hidden = !saved;
    $('persistHint').textContent =
      (saved === encoded
        ? '本页已保存这组命令。'
        : saved
          ? '有修改尚未保存到本页。'
          : '点击「保存到本页」可在当前浏览器记住这组命令。') +
      (live ? '本机会话地址会变化，请导出方案以便下次使用。' : '更换浏览器或设备前，请先导出方案。');
  }
  $('copyCreate').onclick = () => copy(generated, null, '已复制保存命令 · 在 Kali 终端粘贴后生效');
  $('copyRun').onclick = () => copy(runAll, null, '已复制整组运行命令');
  $('append').onclick = () => addItem();
  document
    .querySelectorAll('[data-preset]')
    .forEach((b) => (b.onclick = () => addItem(presets[Number(b.dataset.preset)])));
  $('saveLocal').onclick = () => {
    const data = groupJSON(rows);
    if (!store('plan', JSON.parse(data))) {
      toast('浏览器不允许本地保存，请导出方案');
      return;
    }
    saved = data;
    fresh = false;
    refreshPlan();
    toast('已记在当前浏览器，尚未写入 Kali');
  };
  $('forget').onclick = () => {
    if (!confirm('移除浏览器里保存的这组命令？当前编辑内容仍会保留。')) return;
    if (!store('plan', null)) {
      toast('浏览器无法移除记录');
      return;
    }
    saved = '';
    refreshPlan();
    toast('已移除本页保存的方案');
  };
  $('exportGroup').onclick = () => {
    const url = URL.createObjectURL(
      new Blob([groupJSON(rows)], { type: 'application/json;charset=utf-8' }),
    );
    const a = el('a');
    a.href = url;
    a.download = 'ktool-plan.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    toast('已请求下载方案 · 文件中含有脚本原文');
  };
  $('importGroup').onclick = () => $('file').click();
  $('file').onchange = async () => {
    const file = $('file').files[0];
    $('file').value = '';
    if (!file) return;
    try {
      if (file.size > groupLimit) throw Error('文件过大，请选择 512 KiB 以内的方案。');
      const data = readPlan(
        JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())),
      );
      if (
        !fresh &&
        rows.some((r) => r.name || r.code) &&
        !confirm('用导入的 ' + data.length + ' 条命令替换当前编辑内容？本页之前保存的方案暂时保留。')
      )
        return;
      rows = data;
      fresh = false;
      renderRows();
      toast('已导入 ' + rows.length + ' 条命令，请先检查代码');
    } catch (e) {
      toast(
        e instanceof SyntaxError || e instanceof TypeError
          ? '无法读取，请选择 UTF-8 编码的 JSON 方案。'
          : e.message,
      );
    }
  };

  function showPreset(index) {
    const p = presets[index],
      demo = $('demo'),
      top = el('div', 'templateHead');
    top.append(el('h2', '', p.title), el('span', 'muted', p.lang === 'py' ? 'Python' : 'Bash'));
    const code = el('pre', '', p.code);
    code.tabIndex = 0;
    const actions = el('div', 'actions');
    actions.append(
      button('复制代码', 'outline', () => copy(p.code), 'copy'),
      button('加入快捷命令', 'primary', () => addItem(p, true), 'plus'),
    );
    demo.replaceChildren(
      top,
      el('p', 'muted', p.hint),
      code,
      actions,
      el('p', 'muted', '也可以直接复制下面的保存命令，在 Kali 终端中粘贴。'),
      codebox(saveText([p])),
      el('p', 'muted', '保存成功后运行'),
      codebox('k ' + p.name),
    );
    $('templateList')
      .querySelectorAll('button')
      .forEach((b, i) => {
        b.classList.toggle('active', i === index);
        b.setAttribute('aria-pressed', String(i === index));
      });
  }
  presets.forEach((p, i) => {
    const b = button('', 'templateCard', () => showPreset(i)),
      desc = el('span');
    desc.append(
      el('strong', '', p.title),
      el('small', '', (p.lang === 'py' ? 'Python' : 'Bash') + '  ·  k ' + p.name),
    );
    b.append(tile(p.glyph, p.tone), desc);
    $('templateList').append(b);
  });
  showPreset(0);
  const steps = [
    [
      '启用命令',
      '在工具目录打开 Bash 或 Zsh，粘贴下面这行，再按回车。每次新开终端都要启用。',
      'source ./go',
    ],
    [
      '检查环境',
      '看到「已启用」后，先试着显示本机状态。输入 k 可以打开数字菜单，输入 0 退出。',
      'k health',
    ],
    [
      '保存多行命令',
      '点击右上角的「新建命令」，编辑一条或多条，复制保存命令。在终端粘贴并回车后，用下面这条检查。',
      'k list',
    ],
  ];
  steps.forEach(([title, desc, cmd], i) => {
    const box = el('article', 'tutorialCard'),
      h = el('h3', 'step');
    h.append(el('b', '', String(i + 1)), title);
    box.append(h, el('p', '', desc), codebox(cmd));
    $('tutorial').append(box);
  });
  const faqs = [
    [
      '多行程序和多条快捷命令有什么区别？',
      '一个名字对应一个脚本，可以包含多行、空行、循环和缩进。点「再添加一条命令」可在同一页编排多个脚本。整组先保存，确认成功后可单独运行，也能依次运行整组。每条脚本在独立进程中运行，变量不会跨脚本保留。',
    ],
    [
      '怎么粘贴到 Kali？',
      '在 Kali 浏览器里点击复制，切回普通终端按 Ctrl + Shift + V，核对内容后按回车。若停在「选择」菜单，请先输入 0 退出。若正在提供图形查询，请另开终端并再次启用 KTOOL。',
    ],
    [
      'Windows 和 Kali 如何交换方案？',
      'Windows 可以离线编辑并导出 ktool-plan.json。如果使用配套的「传入窗口版」，关好原窗口，选择刚导出的文件启动 Kali。点开只读盘 KTOOL_IN，再到 KTOOLS 打开终端，依次输入 source ./go 和 k inbox。也可将 JSON 复制到可读目录，然后输入 k batch ktool-plan.json。剪贴板不相通时，直接在 Kali 打开 START.html 也能编写。',
    ],
    [
      '不打开页面也能保存多行吗？',
      '输入 k save report，按回车后粘贴 Bash 程序，在新的一行输入 ::end 并回车。写 Python 时使用 k save demo py。可以用 k show demo 查看，用 k edit demo 修改，在 nano 中按 Ctrl + O、回车保存，再用 Ctrl + X 退出。',
    ],
    [
      '脚本和笔记在哪里？',
      '程序在工具目录的 scripts，工作目录也在这里。笔记在 notes/notes.txt，压缩备份在 backups。保存到本页的方案仅在浏览器中，Kali Live 重启后可能丢失，请导出方案或保存到可写工具盘。',
    ],
    [
      '为什么提示重名？',
      '同一组内名称需唯一，也不能与工具盘现有脚本重名。k list 可查看脚本清单，k edit 名称 可直接修改。编辑器无法读取离线工具盘上的已有名称。',
    ],
    [
      '怎样在页面中查看本机结果？',
      '在 Kali 终端输入 k ui，打开本地查询页面。仅可查看九类预设信息。终端按 Ctrl + C 关闭，20 分钟未查询也会自动结束。不要把会话链接发给他人。',
    ],
    [
      '找不到 k 命令怎么办？',
      '回到包含 go 和 k.py 的文件夹，在这个终端重新输入 source ./go。若 k 被其他命令占用，可以用 python3 -I -B k.py 进入菜单。',
    ],
    [
      '复制或导入后会直接运行吗？',
      '网页只生成文本或将方案载入编辑器。请先检查完整代码，尤其是来自别人的方案。终端保存后仍需手动运行。脚本以当前用户的权限执行，导出文件和备份均为明文。',
    ],
  ];
  faqs.forEach(([title, body]) => {
    const d = el('details');
    d.append(el('summary', '', title), el('p', '', body));
    $('faq').append(d);
  });
  const titles = {
    all: '命令中心',
    star: '我的收藏',
    recent: '最近使用',
    build: '快捷命令',
    templates: '脚本模板',
    help: '使用指南',
  };
  const mobile = matchMedia('(max-width:920px)');
  function drawer(open) {
    const active = mobile.matches && open;
    document.body.classList.toggle('open', active);
    $('veil').hidden = !active;
    $('sidebar').inert = mobile.matches && !active;
    document.querySelector('main').inert = active;
    $('openNav').setAttribute('aria-expanded', String(active));
    if (active) $('closeNav').focus();
  }
  function goView(next) {
    drawer(false);
    view = next;
    cat = 0;
    $('search').value = '';
    $('heading').textContent = titles[next];
    document.querySelectorAll('[data-view]').forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    $('builder').hidden = view !== 'build';
    $('help').hidden = view !== 'help';
    $('templates').hidden = view !== 'templates';
    $('searchbox').hidden = $('library').hidden = ['build', 'templates', 'help'].includes(view);
    $('guideBtn').hidden = view === 'help';
    $('new').replaceChildren(icon('plus'), view === 'build' ? '添加命令' : '新建命令');
    $('new').disabled = view === 'build' && rows.length >= MAX;
    if (!$('library').hidden) draw();
    window.scrollTo(0, 0);
  }
  $('openNav').onclick = () => drawer(true);
  $('closeNav').onclick = $('veil').onclick = () => {
    drawer(false);
    $('openNav').focus();
  };
  mobile.addEventListener('change', () => drawer(false));
  document.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => goView(b.dataset.view)));
  $('new').onclick = () => {
    if (view === 'build') {
      addItem();
      return;
    }
    goView('build');
    if (fresh) $('name').select();
  };
  $('guideBtn').onclick = $('helpLink').onclick = () => goView('help');
  $('resetSearch').onclick = () => goView('all');
  document.addEventListener('keydown', (e) => {
    if (document.querySelector('dialog[open]') || e.isComposing) return;
    if (e.key === 'Escape' && !$('veil').hidden) {
      drawer(false);
      $('openNav').focus();
      return;
    }
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.altKey) return;
    if (
      (e.key === '/' && !e.ctrlKey && !e.metaKey) ||
      ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
    ) {
      e.preventDefault();
      drawer(false);
      if ($('library').hidden) goView('all');
      $('search').focus();
      $('search').select();
    }
  });
  renderRows();
  goView(location.hash === '#build' ? 'build' : 'all');
})();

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
  // Capture only developer-authored captions before rendering any plans or local results.
  // User code, command strings and result text never enter the translation table.
  const labelBindings = [];
  for (const node of document.querySelectorAll('[data-en]')) {
    const caption = Array.from(node.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && n.data.trim());
    const zh = caption.data;
    labelBindings.push(() => {
      caption.data = t(zh, node.dataset.en);
    });
  }
  for (const [attribute, target] of [
    ['data-aria-en', 'aria-label'],
    ['data-placeholder-en', 'placeholder'],
  ]) {
    for (const node of document.querySelectorAll('[' + attribute + ']')) {
      const zh = node.getAttribute(target);
      labelBindings.push(() => node.setAttribute(target, t(zh, node.getAttribute(attribute))));
    }
  }
  const requestedLanguage = /^#(en|zh)$/.exec(location.hash)?.[1];
  const initialLanguage = document.documentElement.dataset.initialLanguage || 'zh';
  let language = (requestedLanguage || get('language', initialLanguage)) === 'en' ? 'en' : 'zh';
  function t(zh, en) {
    return language === 'en' ? en : zh;
  }
  function count(n) {
    return t(n + ' 条命令', n + (n === 1 ? ' command' : ' commands'));
  }
  function pageLabels() {
    document.documentElement.lang = t('zh-CN', 'en');
    for (const apply of labelBindings) apply();
    for (const b of document.querySelectorAll('button[data-language]'))
      b.setAttribute('aria-pressed', String(b.dataset.language === language));
  }
  pageLabels();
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
  async function copy(value, id, feedback = t('已复制到剪贴板', 'Copied to clipboard')) {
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
    if (query) box.append(button(t('查看', 'View'), 'quick', query));
    box.append(tool(t('复制 ', 'Copy ') + value, 'copy', () => copy(value, id)));
    return box;
  }
  function theme(light) {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    $('theme').replaceChildren(icon(light ? 'moon' : 'sun'));
    labelTool(
      $('theme'),
      light ? t('切换深色主题', 'Switch to dark mode') : t('切换浅色主题', 'Switch to light mode'),
    );
  }
  theme(get('light', false) === true);
  $('theme').onclick = () => {
    const light = document.documentElement.dataset.theme !== 'light';
    theme(light);
    store('light', light);
  };

  // The live viewer only accepts these fixed, read-only lookups.
  const queries = new Set('health sys ip disk usb space mem time power'.split(' '));
  const groups = [
    ['全部', 'All'],
    ['系统', 'System'],
    ['网络', 'Network'],
    ['存储', 'Storage'],
    ['脚本', 'Scripts'],
    ['笔记', 'Notes'],
    ['工具', 'Tools'],
  ];
  // Shared IDs and commands keep search, favorites and history independent of the language.
  const catalog = [
    [
      'health',
      1,
      'activity',
      0,
      ['本机概览', 'System overview'],
      ['查看核心数、可用内存和磁盘余量', 'Check CPU cores, available memory and free space'],
      ['适合开机后快速查看当前 Kali 环境的运行状态。', 'Use this for a quick check after starting Kali.'],
      '状态 健康 概况 overview health summary status',
    ],
    [
      'ip',
      2,
      'wifi',
      1,
      ['网络状态', 'Network status'],
      ['查看本机 IP、网络接口和默认路由', 'Show local IP addresses, interfaces and routes'],
      [
        '只读取本机的网络设置。窗口版显示虚拟网卡的信息。',
        'Reads this system’s settings only. In a VM you will see virtual interfaces.',
      ],
      '连接 地址 网卡 wifi net wifi connection address net',
    ],
    [
      'disk',
      3,
      'drive',
      2,
      ['磁盘分区', 'Disk partitions'],
      ['列出设备、分区、容量和挂载位置', 'List devices, sizes, partitions and mount points'],
      [
        '可用卷标找到工具盘。此命令只列出信息。',
        'Use the volume label to find the tools drive. This only lists information.',
      ],
      '盘符 硬盘 lsblk lsblk storage drive',
    ],
    [
      'sys',
      1,
      'cpu',
      3,
      ['系统信息', 'System info'],
      ['查看系统版本、处理器和运行时间', 'Check the OS version, processor and uptime'],
      [
        '同时列出 Python 版本、负载和内存统计。',
        'Also shows the Python version, system load and memory statistics.',
      ],
      'CPU 内存 uptime cpu ram',
    ],
    [
      'usb',
      3,
      'usb',
      4,
      ['USB 设备', 'USB devices'],
      ['查看已连接设备和工具盘剩余空间', 'View devices and free space on the tools drive'],
      [
        '窗口版看到的是虚拟设备。实体 U 盘和窗口版各自保存数据。',
        'The VM sees virtual devices. Its storage is separate from the physical USB drive.',
      ],
      'U盘 u 盘 设备 剩余 flash drive hardware',
    ],
    [
      'list',
      4,
      'list',
      5,
      ['我的脚本', 'My scripts'],
      ['列出可运行的脚本和对应短命令', 'List scripts and the shortcuts that run them'],
      [
        '先用 k show 名称 阅读文件，再用 k 名称 运行。',
        'Review a script with k show NAME, then run it with k NAME.',
      ],
      '目录 文件 所有 程序 directory files programs',
    ],
    [
      'note',
      5,
      'edit',
      5,
      ['快速记笔记', 'Quick note'],
      ['在终端输入一条带时间的随手记', 'Write a timestamped note in the terminal'],
      [
        '输入内容后回车，留空取消。笔记以明文保存在 notes/notes.txt。',
        'Press Enter to save or leave the line blank to cancel. Notes are plain text in notes/notes.txt.',
      ],
      '写入 保存 记录 save write',
    ],
    [
      'notes',
      5,
      'notes',
      0,
      ['最近笔记', 'Recent notes'],
      ['读取最近保存的 20 条笔记', 'Read your last 20 notes'],
      [
        '完整记录保存在工具目录的 notes 文件夹中。',
        'Find the full history in the notes folder inside the tools directory.',
      ],
      '历史 记录 history read',
    ],
    [
      'backup',
      3,
      'save',
      1,
      ['备份脚本和笔记', 'Back up files'],
      ['打包成 ZIP 并检查压缩包是否可读', 'Zip scripts and notes and verify the archive'],
      [
        '文件保存在 backups 目录中，没有加密。建议将备份另存到其他磁盘。',
        'The ZIP in backups is unencrypted. Keep another copy on a separate drive.',
      ],
      '压缩 导出 保存 export save backup',
    ],
    [
      'save',
      4,
      'magic',
      0,
      ['多行 Bash', 'Multiline Bash'],
      ['将多行命令保存为一个快捷命令', 'Save several lines as one shortcut'],
      [
        '输入后粘贴多行程序，最后单独输入 ::end 并回车。示例名 report 可以更改。',
        'Paste the script, type ::end on a line of its own and press Enter. Replace report with a name of your choice.',
      ],
      '代码 多行 脚本 新建 new script code',
      'k save report',
    ],
    [
      'savepy',
      4,
      'code',
      2,
      ['多行 Python', 'Multiline Python'],
      ['保存一段带缩进的 Python 程序', 'Save a Python script with indentation intact'],
      [
        '粘贴程序，单独一行输入 ::end 结束。已存在的文件不会被覆盖。',
        'Paste your code and finish with ::end on its own line. Existing files are protected.',
      ],
      '代码 脚本 多行 编写 create write code',
      'k save demo py',
    ],
    [
      'batch',
      4,
      'download',
      1,
      ['批量保存', 'Batch save'],
      ['从一个 JSON 方案导入多条命令', 'Import several shortcuts from one JSON plan'],
      [
        '在方案所在目录运行，文件名改为实际下载的名称。也可在快捷命令页一键复制整组。',
        'Run this in the folder containing your plan. Use the actual filename. You can also copy the entire group from Shortcuts.',
      ],
      '导出 导入 多条 多行 import export multiple multiline',
      'k batch ktool-plan.json',
    ],
    [
      'space',
      3,
      'drive',
      3,
      ['可用空间', 'Disk space'],
      ['按文件系统列出已用和剩余容量', 'Show used and free space by file system'],
      [
        '适合对比各挂载点的磁盘占用，过滤部分内存盘与只读系统镜像。',
        'Compare mount points. Some memory disks and read-only system images are filtered out.',
      ],
      'df disk 空间 df storage free',
    ],
    [
      'mem',
      1,
      'memory',
      5,
      ['内存用量', 'Memory usage'],
      ['查看可用内存、缓存和交换空间', 'Check available RAM, cache and swap'],
      [
        '关注 available 一列，表示目前可分配给程序的内存。',
        'The available column estimates how much memory programs can use.',
      ],
      'RAM free free memory',
    ],
    [
      'power',
      1,
      'power',
      1,
      ['电池与供电', 'Battery and power'],
      ['查看电量、充电状态和外接电源', 'Check charge level and power supply'],
      [
        '需要系统报告电池信息。虚拟机里可能看不到宿主机电池。',
        'The system must report battery data. A VM may have no access to the host battery.',
      ],
      '充电 笔记本 laptop charging',
    ],
    [
      'time',
      1,
      'clock',
      0,
      ['日期与时区', 'Date and time'],
      ['显示本地日期、时间和时区偏移', 'Show local time and UTC offset'],
      ['时间来自当前 Kali 系统。', 'Uses the clock of the current Kali system.'],
      '日期 时间 时钟 zone timezone clock',
    ],
    [
      'find',
      4,
      'search',
      3,
      ['查找脚本', 'Find a script'],
      ['按名字的一部分查找已保存的程序', 'Search for part of a script name'],
      [
        '运行后按提示输入关键词，也可直接输入 k find he。',
        'Enter a keyword at the prompt or use a command such as k find he.',
      ],
      '搜索 search',
    ],
    [
      'show',
      4,
      'eye',
      1,
      ['查看源码', 'View source'],
      ['在运行前阅读脚本内容', 'Read a script before running it'],
      [
        '把 hello 换成自己的脚本名。查看内容不会执行脚本。',
        'Replace hello with your own script name. Viewing the source does not execute it.',
      ],
      '代码 预览 code preview',
      'k show hello',
    ],
    [
      'edit',
      4,
      'edit',
      4,
      ['修改脚本', 'Edit a script'],
      ['在 nano 中编辑一个现有脚本', 'Open an existing script in nano'],
      [
        '运行后选择脚本。按 Ctrl + O、回车写入，再按 Ctrl + X 退出。',
        'Choose a script, then press Ctrl + O and Enter to save. Press Ctrl + X to exit.',
      ],
      '更新 已有 编辑 update modify',
    ],
    [
      'py',
      4,
      'code',
      2,
      ['编写 Python', 'Write Python'],
      ['用 nano 新建或编辑 Python 文件', 'Create or edit a Python script in nano'],
      [
        'demo 是示例名称，保存后输入 k demo 运行。',
        'The sample name is demo. Once saved, run it with k demo.',
      ],
      '编程 新建 编辑 new code edit',
      'k py demo',
    ],
    [
      'sh',
      4,
      'terminal',
      0,
      ['编写 Bash', 'Write Bash'],
      ['用 nano 新建或编辑 Shell 文件', 'Create or edit a shell script in nano'],
      [
        'task 是示例名称，保存后输入 k task 运行。',
        'The sample name is task. Once saved, run it with k task.',
      ],
      '编程 新建 编辑 new code edit',
      'k sh task',
    ],
    [
      'add',
      4,
      'plus',
      5,
      ['快速添加', 'Quick add'],
      ['按提示保存一条简短的 Bash 指令', 'Save a short Bash command at the prompt'],
      [
        '输入 date 后回车保存，随后输入 k clock 查看时间。编写多行请使用 k save。',
        'Type date and press Enter to save, then try k clock. For multiple lines, use k save.',
      ],
      '单行 旧版 single line legacy',
      'k add clock',
    ],
    [
      'run',
      4,
      'play',
      1,
      ['运行脚本', 'Run a script'],
      ['从已有的程序里选择一个运行', 'Choose a saved script to run'],
      [
        '输入名称即可，也能直接输入 k 名字。只运行已核对过的程序。',
        'Enter its name at the prompt or type k NAME directly. Review the code before running it.',
      ],
      '执行 execute',
    ],
    [
      'hello',
      4,
      'terminal',
      3,
      ['问候示例', 'Greeting example'],
      ['向 Python 示例传入一个名字', 'Pass a name to the Python example'],
      [
        'hello.py 会显示问候语和当前时间。可以把 Kali 换成喜欢的称呼。',
        'hello.py prints a greeting and the current time. Replace Kali with any name.',
      ],
      '你好 参数 arguments example',
      'k hello Kali',
    ],
    [
      'now',
      4,
      'clock',
      0,
      ['时间示例', 'Time example'],
      ['用 Bash 打印当前时间和工作目录', 'Print the time and working folder with Bash'],
      ['用 k show now 查看示例代码。', 'Read the example with k show now.'],
      '日期 时间 工作目录 date directory',
    ],
    [
      'count',
      4,
      'code',
      4,
      ['字符统计', 'Character count'],
      ['用 Python 统计字符和数字的个数', 'Count characters and digits with Python'],
      ['输入的文字包含空格时，请用引号包起来。', 'Use quotes around text that contains spaces.'],
      'Python 字数 数字 numbers length',
      "k count 'Hello 123'",
    ],
    [
      'ui',
      6,
      'grid',
      0,
      ['图形命令中心', 'Live viewer'],
      ['在浏览器里查看本机查询结果', 'Read local system information in a browser'],
      [
        '在 Kali 中开启本地会话，按 Ctrl + C 结束。20 分钟没有查询会自动退出。',
        'Start a local session in Kali. Press Ctrl + C to end it. It also closes after 20 minutes without a query.',
      ],
      '实时 界面 在线 graphical status',
    ],
    [
      'guide',
      6,
      'book',
      1,
      ['离线命令卡', 'Offline guide'],
      ['打开随工具盘附带的离线页面', 'Open the bundled command center'],
      [
        '可以浏览、复制命令，也可以编写多行脚本和导出方案。',
        'Browse or copy commands, write multiline scripts and export plans.',
      ],
      '手册 页面 manual page',
    ],
    [
      'open',
      6,
      'folder',
      3,
      ['打开工具目录', 'Tools folder'],
      ['在文件管理器中打开工具文件夹', 'Open the tools directory in the file manager'],
      ['可以在这里找到脚本、笔记和备份。', 'Find your scripts, notes and backups here.'],
      '目录 文件夹 files directory',
    ],
    [
      'menu',
      6,
      'menu',
      5,
      ['终端菜单', 'Terminal menu'],
      ['使用数字选择要执行的功能', 'Choose an action by number'],
      [
        '输入 26 切换语言。输入 0 返回终端，再粘贴多行保存命令。',
        'Use 26 to switch languages. Enter 0 to return to the shell before pasting multiline commands.',
      ],
      '选择 菜单 语言 中文 英文 language english chinese',
      'k',
    ],
    [
      'help',
      6,
      'book',
      2,
      ['命令帮助', 'Command help'],
      ['在终端查看用法和示例', 'Read usage notes and examples in the terminal'],
      [
        '包含快捷脚本、工具备份与查看系统状态的常用方法。',
        'Covers shortcuts, backups and common local status checks.',
      ],
      '使用 帮助 manual guide',
    ],
    [
      'version',
      6,
      'terminal',
      4,
      ['查看版本', 'Check version'],
      ['确认当前终端使用的 KTOOL 版本', 'Show the active version of KTOOL'],
      [
        '使用多行和批量功能时，请先确认工具盘是 2.0 或更高版本。切换语言需要 2.1 或更高版本。',
        'Multiline and batch saving require version 2.0 or later. Language switching requires 2.1.',
      ],
      '升级 版本 upgrade',
    ],
  ].map(([id, cat, glyph, tone, title, desc, help, tags, cmd]) => ({
    id,
    cat,
    glyph,
    tone,
    get title() {
      return t(...title);
    },
    get desc() {
      return t(...desc);
    },
    get help() {
      return t(...help);
    },
    keywords: [id, cmd, ...title, ...desc, tags, ...groups[cat]].join(' ').toLowerCase(),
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
      b.replaceChildren(icon('star'), yes ? t('已收藏', 'Saved') : t('收藏', 'Favorite'));
      b.classList.toggle('on', yes);
    }
    labelTool(b, (yes ? t('取消收藏', 'Remove from favorites') : t('收藏', 'Favorite')) + ' · ' + c.title);
  }
  function toggleStar(c) {
    const yes = starred.has(c.id);
    if (yes) starred.delete(c.id);
    else starred.add(c.id);
    const saved = store('stars', [...starred]);
    draw();
    if ($('detail').open) starButton($('keep'), c, true);
    toast(
      (yes ? t('已取消收藏', 'Removed from favorites') : t('已加入我的收藏', 'Added to favorites')) +
        (saved ? '' : t(' · 仅本次有效', ' · This session only')),
    );
  }
  function card(c) {
    const box = el('article', 'card'),
      h = el('div', 'cardHead'),
      title = el('h3');
    const open = button(c.title, 'cardLink', () => detail(c));
    open.setAttribute('aria-haspopup', 'dialog');
    title.append(open);
    const star = tool(t('收藏', 'Favorite'), 'star', () => toggleStar(c), 'star');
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
        q.split(/\s+/).every((s) => c.keywords.includes(s) || c.cmd.toLowerCase().includes(s)),
    );
    $('total').textContent = count(shown.length);
    $('grid').classList.toggle('list', list);
    $('grid').replaceChildren(...shown.map(card));
    $('empty').hidden = !!shown.length;
    if (!shown.length) {
      const blank = !pool.length;
      $('emptyName').textContent = blank
        ? view === 'star'
          ? t('还没有收藏', 'No favorites yet')
          : t('还没有使用记录', 'No recent commands')
        : t('没有找到匹配的命令', 'No matching commands');
      $('emptyText').textContent = blank
        ? view === 'star'
          ? t(
              '点击卡片右上角的星标，常用命令就会出现在这里。',
              'Select the star on a card to keep it here.',
            )
          : t(
              '复制命令卡或查看本机结果后，会在这里显示。',
              'Copy a command or view a local result to see it here.',
            )
        : t('试着换个关键词，或切换到全部分类。', 'Try a different keyword or choose All.');
    }
    $('layout').replaceChildren(icon(list ? 'grid' : 'list'));
    labelTool(
      $('layout'),
      list ? t('切换卡片视图', 'Switch to cards') : t('切换列表视图', 'Switch to list'),
    );
  }
  groups.forEach((name, i) =>
    $('cats').append(
      button(t(...name), '', () => {
        cat = i;
        draw();
      }),
    ),
  );
  $('clearRecent').onclick = () => {
    recent = [];
    store('recent', []);
    draw();
    toast(t('已清空使用记录', 'History cleared'));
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
    $('explainer').textContent = c.desc + t('。', '.');
    $('detailCode').textContent = c.cmd;
    $('detailHelp').textContent = c.help;
    $('readResult').hidden = true;
    $('output').textContent = '';
    starButton($('keep'), c, true);
    $('doRun').hidden = !live || !queries.has(c.id);
    $('doRun').disabled = false;
    $('doRun').textContent = t('查看结果', 'View result');
    if (!$('detail').open) $('detail').showModal();
    if (run) query(c);
  }
  async function query(c) {
    if (!live || !queries.has(c.id)) return;
    const seq = ++requestSeq;
    $('readResult').hidden = false;
    $('output').textContent = t('正在读取本机信息…', 'Reading local information…');
    $('doRun').disabled = true;
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    try {
      const r = await fetch('/api/' + c.id, {
        method: 'POST',
        cache: 'no-store',
        redirect: 'error',
        credentials: 'omit',
        headers: { 'X-Ktool-Key': session, 'X-Ktool-Language': language },
        signal: controller.signal,
      });
      if (!r.ok) throw Error('Unavailable');
      const data = await r.json();
      if (seq !== requestSeq) return;
      $('output').textContent =
        (data.ok ? '' : t('查询未完成\n', 'Query incomplete\n')) +
        (data.output || t('暂无数据', 'No data'));
      if (data.ok) record(c.id);
    } catch {
      if (seq === requestSeq)
        $('output').textContent = t(
          '无法连接本机会话。请在 Kali 终端重新输入 k ui，或复制命令手动查看。',
          'Local session unavailable. Run k ui again in Kali or copy the command to your terminal.',
        );
    } finally {
      clearTimeout(timer);
      if (seq === requestSeq) {
        $('doRun').disabled = false;
        $('doRun').textContent = t('刷新结果', 'Refresh');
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
  function liveLabels() {
    if (!live) return;
    $('heroTag').textContent = t('本机会话', 'Local session');
    $('heroTitle').textContent = t('KTOOL 已启用', 'KTOOL is ready');
    $('heroText').textContent = t(
      '点击命令卡上的「查看」，读取这台 Kali 的状态。',
      'Select View on a card to check this Kali system.',
    );
    $('start').textContent = 'k health';
    $('statusLabel').textContent = t('本机查询模式', 'Local viewer');
    $('hintStart').textContent = t('在原终端按 ', 'Press ');
    $('heroHint').querySelector('code').textContent = 'Ctrl + C';
    $('hintEnd').textContent = t(' 结束会话。', ' in the original terminal to stop.');
    $('footText').textContent = t(
      '仅在本机查询，快捷脚本需手动运行',
      'Local checks only. Run your scripts manually.',
    );
  }

  liveLabels();
  const presets = [
    {
      name: 'daily',
      get title() {
        return t('日期与空间', 'Date and space');
      },
      get hint() {
        return t('显示日期和根目录余量', 'Show the date and free space on the root file system');
      },
      lang: 'sh',
      tone: 0,
      glyph: 'drive',
      get code() {
        return t(
          "echo '今天的系统概况'\ndate '+%Y-%m-%d %H:%M'\ndf -h /",
          "echo 'System summary'\ndate '+%Y-%m-%d %H:%M'\ndf -h /",
        );
      },
    },
    {
      name: 'greet',
      get title() {
        return t('Python 问候', 'Python greeting');
      },
      get hint() {
        return t('练习多行循环和缩进', 'Practice indentation and a multiline loop');
      },
      lang: 'py',
      tone: 1,
      glyph: 'code',
      get code() {
        return t(
          'names = ["Kali", "朋友"]\nfor name in names:\n    print(f"你好，{name}！")',
          'names = ["Kali", "friend"]\nfor name in names:\n    print(f"Hello, {name}!")',
        );
      },
    },
    {
      name: 'usage',
      get title() {
        return t('内存与进程', 'Memory usage');
      },
      get hint() {
        return t('列出占用内存较多的进程', 'List processes using the most memory');
      },
      lang: 'sh',
      tone: 2,
      glyph: 'memory',
      get code() {
        return t(
          "free -h\necho '内存占用较高的进程'\nps -eo comm,%mem --sort=-%mem | head -n 6",
          "free -h\necho 'Top memory users'\nps -eo comm,%mem --sort=-%mem | head -n 6",
        );
      },
    },
    {
      name: 'week',
      get title() {
        return t('未来七天', 'Next seven days');
      },
      get hint() {
        return t('用日期对象生成一周日历', 'Build a weekly calendar with date objects');
      },
      lang: 'py',
      tone: 3,
      glyph: 'clock',
      get code() {
        return t(
          'from datetime import date, timedelta\n\ntoday = date.today()\nfor i in range(7):\n    day = today + timedelta(days=i)\n    print(day, "星期" + "一二三四五六日"[day.weekday()])',
          'from datetime import date, timedelta\n\ntoday = date.today()\nfor i in range(7):\n    day = today + timedelta(days=i)\n    print(day, day.strftime("%A"))',
        );
      },
    },
    {
      name: 'files',
      get title() {
        return t('脚本清单', 'Script list');
      },
      get hint() {
        return t('统计当前目录下的脚本大小', 'List script sizes in the current directory');
      },
      lang: 'py',
      tone: 4,
      glyph: 'folder',
      get code() {
        return t(
          'from pathlib import Path\n\nfor item in sorted(Path(".").iterdir()):\n    if item.is_file() and item.suffix in (".py", ".sh"):\n        print(item.name, item.stat().st_size, "字节")',
          'from pathlib import Path\n\nfor item in sorted(Path(".").iterdir()):\n    if item.is_file() and item.suffix in (".py", ".sh"):\n        print(item.name, item.stat().st_size, "bytes")',
        );
      },
    },
    {
      name: 'welcome',
      get title() {
        return t('带参数的命令', 'Script arguments');
      },
      get hint() {
        return t('试试 k welcome Kali', 'Try k welcome Kali');
      },
      lang: 'sh',
      tone: 5,
      glyph: 'terminal',
      get code() {
        return t(
          'if [ "$#" -gt 0 ]; then\n    printf \'你好，%s！\\n\' "$1"\nelse\n    echo "你好，朋友！"\nfi',
          'if [ "$#" -gt 0 ]; then\n    printf \'Hello, %s!\\n\' "$1"\nelse\n    echo "Hello, friend!"\nfi',
        );
      },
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
      return t(
        '用小写字母开头，可含小写字母、数字、下划线和短横线，最多 32 位。',
        'Start with a lowercase letter. Use up to 32 lowercase letters, digits, underscores or hyphens.',
      );
    if (reserved.has(r.name) || /^(com|lpt)[1-9]$/.test(r.name))
      return t(
        '这个名字已被内置功能、示例或系统占用，请换一个。',
        'This name is reserved by a built-in command, example or the system. Choose another name.',
      );
    if (all.filter((a) => a.name === r.name).length > 1)
      return t(
        '组内有重名命令，请改成不同的名字。',
        'Duplicate name in this group. Give each shortcut a unique name.',
      );
    if (!['sh', 'py'].includes(r.lang)) return t('请选择 Bash 或 Python。', 'Select Bash or Python.');
    if (!r.code.trim()) return t('请先输入程序内容。', 'Enter some code first.');
    if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\ud800-\udfff]/u.test(r.code))
      return t('请去掉不可见控制字符。', 'Remove invisible control characters.');
    if (bytes(r.code) + (r.code.endsWith('\n') ? 0 : 1) > codeLimit)
      return t('单条程序最多 64 KiB。', 'Each script can be up to 64 KiB.');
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
      throw Error(
        t('请选择含有 1–32 条命令的 KTOOL 2.x 方案。', 'Choose a KTOOL 2.x plan containing 1–32 commands.'),
      );
    const data = value.commands.map((v) => {
      if (!v || !['name', 'lang', 'code'].every((k) => typeof v[k] === 'string'))
        throw Error(t('每条命令需包含名称、语言和内容。', 'Each command needs a name, language and code.'));
      return row(v);
    });
    data.forEach((r, i) => {
      const msg = validate(r, data);
      if (msg) throw Error(t('第 ' + (i + 1) + ' 条 · ', 'Command ' + (i + 1) + ' · ') + msg);
    });
    if (bytes(groupJSON(data)) > groupLimit)
      throw Error(t('整组方案需控制在 512 KiB 内。', 'The entire plan must fit within 512 KiB.'));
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
    toast(
      t(
        '原方案未能读取。可以重新导入 JSON 文件。',
        'The saved plan could not be read. Try importing the JSON file again.',
      ),
    );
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
        toast(t('一组最多添加 32 条命令', 'Each group can contain up to 32 commands.'));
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
      !confirm(
        t(
          '移除第 ' + (i + 1) + ' 条编辑内容？已保存到 Kali 的脚本不会改变。',
          'Remove shortcut ' + (i + 1) + ' from this editor? Saved files in Kali will stay intact.',
        ),
      )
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
  const editorLabels = [];
  function editor(r, i) {
    const base = i ? '-' + (i + 1) : '';
    const container = el('section', 'entry box'),
      head = el('div', 'entryHead'),
      title = el('strong');
    title.append(el('b', '', String(i + 1).padStart(2, '0')), el('span'));
    const tools = el('div', 'rowTools'),
      up = tool('', 'up', () => shift(i, -1)),
      down = tool('', 'down', () => shift(i, 1));
    const duplicate = tool('', 'copy', () => addItem(r));
    up.disabled = i === 0;
    down.disabled = i === rows.length - 1;
    duplicate.disabled = rows.length >= MAX;
    const remove = tool('', 'trash', () => drop(i), 'remove');
    tools.append(up, down, duplicate, remove);
    head.append(title, tools);
    const fields = el('div', 'fieldrow'),
      left = el('div'),
      right = el('div');
    const name = el('input');
    name.id = 'name' + base;
    name.value = r.name;
    name.autocomplete = 'off';
    name.spellcheck = false;
    name.autocapitalize = 'off';
    const wrap = el('div', 'field');
    wrap.append(el('span', '', 'k'), name);
    const shortLabel = fieldLabel('', name.id);
    left.append(shortLabel, wrap);
    const lang = el('select');
    lang.id = 'lang' + base;
    lang.add(new Option('Bash', 'sh'));
    lang.add(new Option('Python', 'py'));
    lang.value = r.lang;
    const langLabel = fieldLabel('', lang.id);
    right.append(langLabel, lang);
    fields.append(left, right);
    const area = el('textarea');
    area.id = 'line' + base;
    area.value = r.code;
    area.rows = Math.min(14, Math.max(5, r.code.split('\n').length + 1));
    area.spellcheck = false;
    area.autocapitalize = 'off';
    area.autocomplete = 'off';
    area.wrap = 'soft';
    const top = fieldLabel('', area.id);
    top.className = 'lineLabel';
    const codeLabel = el('span'),
      enterHint = el('small');
    top.append(codeLabel, enterHint);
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
      '',
      'textOnly oneSave',
      () => copy(saveText([r]), null, t('已复制这条命令的保存步骤', 'Copied this shortcut’s save command')),
      'copy',
    );
    const copyLabel = el('span');
    single.append(copyLabel);
    function updateLabels() {
      title.lastChild.textContent = t('快捷命令', 'Shortcut');
      labelTool(up, t('上移', 'Move up'));
      labelTool(down, t('下移', 'Move down'));
      labelTool(duplicate, t('复制为新命令', 'Duplicate shortcut'));
      labelTool(remove, t('移除这一条', 'Remove shortcut'));
      name.placeholder = t('如 daily', 'e.g. daily');
      shortLabel.textContent = t('短命令名', 'Shortcut name');
      langLabel.textContent = t('语言', 'Language');
      codeLabel.textContent = t('多行代码', 'Multiline code');
      enterHint.textContent = t('按回车换行', 'Enter for a new line');
      copyLabel.textContent = t('复制本条保存命令', 'Copy save command');
    }
    editorLabels.push(updateLabels);
    updateLabels();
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
    editorLabels.length = 0;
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
        box.querySelector('.count').textContent =
          n + t(' 行 · ', n === 1 ? ' line · ' : ' lines · ') + bytes(rows[i].code) + ' B';
        box.querySelector('textarea').placeholder =
          rows[i].lang === 'py'
            ? 'for i in range(3):\n    print(i)'
            : t("date\necho '你好，Kali'", "date\necho 'Hello, Kali'");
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
        ? t('请检查第 ' + (firstBad + 1) + ' 条命令。', 'Check command ' + (firstBad + 1) + '.')
        : size > groupLimit
          ? t('方案超过 512 KiB，请拆成多组。', 'The plan exceeds 512 KiB. Split it into smaller groups.')
          : '';
    const ok = !problem;
    generated = ok ? saveText(rows) : '';
    runAll = ok ? rows.map((r) => 'k ' + r.name).join(' && ') : '';
    $('cmdCount').textContent = count(rows.length);
    $('mineCount').hidden = fresh;
    $('mineCount').textContent = rows.length;
    $('problem').hidden = ok;
    $('problem').textContent = problem;
    $('create').hidden = !ok;
    $('create').textContent = generated;
    $('copyCreate').querySelector('span').textContent =
      rows.length === 1
        ? t('复制保存命令', 'Copy save command')
        : t('复制整组保存命令（' + rows.length + '）', 'Copy batch save (' + rows.length + ')');
    for (const k of ['copyCreate', 'copyRun', 'exportGroup', 'saveLocal']) $(k).disabled = !ok;
    $('append').disabled = rows.length === MAX;
    if (view === 'build') $('new').disabled = rows.length >= MAX;
    const jumpItems = rows.map((r, i) =>
      button(
        i + 1 + ' · ' + (/^[a-z][a-z0-9_-]{0,31}$/.test(r.name) ? 'k ' + r.name : t('未命名', 'Untitled')),
        'jumpCmd',
        () => jumpTo(i),
      ),
    );
    $('jump').replaceChildren(
      ...jumpItems,
      button(
        t('去复制', 'Go to preview'),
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
        ? t('本页已保存这组命令。', 'This plan is saved locally. ')
        : saved
          ? t('有修改尚未保存到本页。', 'You have unsaved changes. ')
          : t(
              '点击「保存到本页」可在当前浏览器记住这组命令。',
              'Use “Save locally” to keep this plan in this browser. ',
            )) +
      (live
        ? t(
            '本机会话地址会变化，请导出方案以便下次使用。',
            'The viewer address changes between sessions. Export the plan for next time.',
          )
        : t('更换浏览器或设备前，请先导出方案。', 'Export a copy before switching browsers or devices.'));
  }
  $('copyCreate').onclick = () =>
    copy(
      generated,
      null,
      t('已复制保存命令 · 在 Kali 终端粘贴后生效', 'Save command copied. Paste it in a Kali terminal.'),
    );
  $('copyRun').onclick = () =>
    copy(runAll, null, t('已复制整组运行命令', 'Copied the command to run the whole group'));
  $('append').onclick = () => addItem();
  document
    .querySelectorAll('[data-preset]')
    .forEach((b) => (b.onclick = () => addItem(presets[Number(b.dataset.preset)])));
  $('saveLocal').onclick = () => {
    const data = groupJSON(rows);
    if (!store('plan', JSON.parse(data))) {
      toast(
        t('浏览器不允许本地保存，请导出方案', 'Local storage is unavailable. Export the plan instead.'),
      );
      return;
    }
    saved = data;
    fresh = false;
    refreshPlan();
    toast(
      t(
        '已记在当前浏览器，尚未写入 Kali',
        'Saved only in this browser. To save in Kali, copy the save command.',
      ),
    );
  };
  $('forget').onclick = () => {
    if (
      !confirm(
        t(
          '移除浏览器里保存的这组命令？当前编辑内容仍会保留。',
          'Remove the plan saved in this browser? Your current draft will stay open.',
        ),
      )
    )
      return;
    if (!store('plan', null)) {
      toast(t('浏览器无法移除记录', 'Could not remove the saved plan.'));
      return;
    }
    saved = '';
    refreshPlan();
    toast(t('已移除本页保存的方案', 'Locally saved plan removed'));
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
    toast(
      t(
        '已请求下载方案 · 文件中含有脚本原文',
        'Download requested. The plan contains your scripts in plain text.',
      ),
    );
  };
  $('importGroup').onclick = () => $('file').click();
  $('file').onchange = async () => {
    const file = $('file').files[0];
    $('file').value = '';
    if (!file) return;
    try {
      if (file.size > groupLimit)
        throw Error(
          t(
            '文件过大，请选择 512 KiB 以内的方案。',
            'File too large. Select a plan no larger than 512 KiB.',
          ),
        );
      const data = readPlan(
        JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer())),
      );
      if (
        !fresh &&
        rows.some((r) => r.name || r.code) &&
        !confirm(
          t(
            '用导入的 ' + data.length + ' 条命令替换当前编辑内容？本页之前保存的方案暂时保留。',
            'Replace your draft with ' + count(data.length) + '? Your locally saved plan will stay intact.',
          ),
        )
      )
        return;
      rows = data;
      fresh = false;
      renderRows();
      toast(
        t(
          '已导入 ' + rows.length + ' 条命令，请先检查代码',
          'Imported ' + count(rows.length) + '. Review the code before saving.',
        ),
      );
    } catch (e) {
      toast(
        e instanceof SyntaxError || e instanceof TypeError
          ? t(
              '无法读取，请选择 UTF-8 编码的 JSON 方案。',
              'Cannot read this file. Choose a UTF-8 JSON plan.',
            )
          : e.message,
      );
    }
  };

  let currentPreset = 0;
  function showPreset(index) {
    currentPreset = index;
    const p = presets[index],
      demo = $('demo'),
      top = el('div', 'templateHead');
    top.append(el('h2', '', p.title), el('span', 'muted', p.lang === 'py' ? 'Python' : 'Bash'));
    const code = el('pre', '', p.code);
    code.tabIndex = 0;
    const actions = el('div', 'actions');
    actions.append(
      button(t('复制代码', 'Copy code'), 'outline', () => copy(p.code), 'copy'),
      button(t('加入快捷命令', 'Add to shortcuts'), 'primary', () => addItem(p, true), 'plus'),
    );
    demo.replaceChildren(
      top,
      el('p', 'muted', p.hint),
      code,
      actions,
      el(
        'p',
        'muted',
        t(
          '也可以直接复制下面的保存命令，在 Kali 终端中粘贴。',
          'Or copy the save command below and paste it in a Kali terminal.',
        ),
      ),
      codebox(saveText([p])),
      el('p', 'muted', t('保存成功后运行', 'Run after saving')),
      codebox('k ' + p.name),
    );
    $('templateList')
      .querySelectorAll('button')
      .forEach((b, i) => {
        b.classList.toggle('active', i === index);
        b.setAttribute('aria-pressed', String(i === index));
      });
  }
  function renderGuide() {
    const previouslyOpen = Array.from($('faq').children, (d) => d.open);
    for (const k of ['templateList', 'tutorial', 'faq']) $(k).replaceChildren();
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
    showPreset(currentPreset);
    const steps = [
      [
        t('启用命令', 'Enable KTOOL'),
        t(
          '在工具目录打开 Bash 或 Zsh，粘贴下面这行，再按回车。每次新开终端都要启用。',
          'Open Bash or Zsh in the tools folder. Paste this line and press Enter in each new terminal.',
        ),
        'source ./go',
      ],
      [
        t('检查环境', 'Check the system'),
        t(
          '看到「已启用」后，先试着显示本机状态。输入 k 可以打开数字菜单，输入 0 退出。',
          'Once KTOOL is ready, try viewing the system overview. Type k to open the menu and 0 to exit.',
        ),
        'k health',
      ],
      [
        t('保存多行命令', 'Save a multiline script'),
        t(
          '点击右上角的「新建命令」，编辑一条或多条，复制保存命令。在终端粘贴并回车后，用下面这条检查。',
          'Choose New shortcut, edit one or more scripts and copy the save command. Paste it into your shell, press Enter and check the list.',
        ),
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
        t('怎么切换中英文？', 'How do I change the language?'),
        t(
          '右上角点击「中文」或「English」。页面会在当前浏览器允许的情况下记住选择。终端里输入 k --lang en 或 k --lang zh，也能在数字菜单输入 26。k ui 启动时沿用终端语言。切换不会翻译你的脚本、笔记或系统原始输出。',
          'Choose English or 中文 in the top bar. This browser remembers the choice if storage is available. In the terminal, use k --lang en or k --lang zh, or choose 26 in the menu. The local viewer starts in the terminal language. Scripts, notes and raw system output keep their original text.',
        ),
      ],
      [
        t('多行程序和多条快捷命令有什么区别？', 'How do multiline scripts and groups differ?'),
        t(
          '一个名字对应一个脚本，可以包含多行、空行、循环和缩进。点「再添加一条命令」可在同一页编排多个脚本。整组先保存，确认成功后可单独运行，也能依次运行整组。每条脚本在独立进程中运行，变量不会跨脚本保留。',
          'One name identifies one script, with as many lines, blank lines, loops and indents as needed. Choose Add another shortcut to build a group. After saving, run scripts individually or in order. Each runs in its own process, so variables are not shared.',
        ),
      ],
      [
        t('怎么粘贴到 Kali？', 'How do I paste into Kali?'),
        t(
          '在 Kali 浏览器里点击复制，切回普通终端按 Ctrl + Shift + V，核对内容后按回车。若停在「选择」菜单，请先输入 0 退出。若正在提供图形查询，请另开终端并再次启用 KTOOL。',
          'Copy in the Kali browser. At a shell prompt press Ctrl + Shift + V, review the text and press Enter. Leave the numbered menu with 0 first. If the terminal is serving the viewer, open another and enable KTOOL again.',
        ),
      ],
      [
        t('Windows 和 Kali 如何交换方案？', 'How do I bring a plan from Windows into Kali?'),
        t(
          'Windows 可以离线编辑并导出 ktool-plan.json。如果使用配套的「传入窗口版」，关好原窗口，选择刚导出的文件启动 Kali。点开只读盘 KTOOL_IN，再到 KTOOLS 打开终端，依次输入 source ./go 和 k inbox。也可将 JSON 复制到可读目录，然后输入 k batch ktool-plan.json。剪贴板不相通时，直接在 Kali 打开 START.html 也能编写。',
          'Export ktool-plan.json on Windows. With the optional transfer launcher, close the previous VM first, choose the file and start Kali. Open the read-only KTOOL_IN drive, then open a terminal in KTOOLS and run source ./go followed by k inbox. Alternatively, copy the JSON to a readable folder and run k batch ktool-plan.json there. If the clipboard is separate, open START.html inside Kali to edit directly.',
        ),
      ],
      [
        t('不打开页面也能保存多行吗？', 'Can I save multiple lines without the page?'),
        t(
          '输入 k save report，按回车后粘贴 Bash 程序，在新的一行输入 ::end 并回车。写 Python 时使用 k save demo py。可以用 k show demo 查看，用 k edit demo 修改，在 nano 中按 Ctrl + O、回车保存，再用 Ctrl + X 退出。',
          'Type k save report, press Enter and paste your Bash code. Type ::end on a separate line and press Enter. For Python use k save demo py. Review with k show demo or change it with k edit demo. In nano, press Ctrl + O and Enter to save, then Ctrl + X to exit.',
        ),
      ],
      [
        t('脚本和笔记在哪里？', 'Where are my scripts and notes?'),
        t(
          '程序在工具目录的 scripts，工作目录也在这里。笔记在 notes/notes.txt，压缩备份在 backups。保存到本页的方案仅在浏览器中，Kali Live 重启后可能丢失，请导出方案或保存到可写工具盘。',
          'The scripts folder in the tools directory holds scripts and is their working directory. Notes are in notes/notes.txt and ZIP files in backups. Browser storage may disappear after a Kali Live restart. Export a copy or save to a writable tools drive.',
        ),
      ],
      [
        t('为什么提示重名？', 'Why is a name already in use?'),
        t(
          '同一组内名称需唯一，也不能与工具盘现有脚本重名。k list 可查看脚本清单，k edit 名称 可直接修改。编辑器无法读取离线工具盘上的已有名称。',
          'Use a unique name for each script, including those already on the drive. Run k list to check or k edit NAME to make changes. The offline editor cannot inspect files on the drive.',
        ),
      ],
      [
        t('怎样在页面中查看本机结果？', 'How can I view local results?'),
        t(
          '在 Kali 终端输入 k ui，打开本地查询页面。仅可查看九类预设信息。终端按 Ctrl + C 关闭，20 分钟未查询也会自动结束。不要把会话链接发给他人。',
          'Type k ui in a Kali terminal to open a viewer limited to nine preset checks. Press Ctrl + C in the terminal to stop. It closes after 20 minutes without a query. Keep the session link private.',
        ),
      ],
      [
        t('找不到 k 命令怎么办？', 'What if k is unavailable?'),
        t(
          '回到包含 go 和 k.py 的文件夹，在这个终端重新输入 source ./go。若 k 被其他命令占用，可以用 python3 -I -B k.py 进入菜单。',
          'In the folder containing go and k.py, type source ./go in the current terminal. If another command uses k, open the menu with python3 -I -B k.py.',
        ),
      ],
      [
        t('复制或导入后会直接运行吗？', 'Does copying or importing run my code?'),
        t(
          '网页只生成文本或将方案载入编辑器。请先检查完整代码，尤其是来自别人的方案。终端保存后仍需手动运行。脚本以当前用户的权限执行，导出文件和备份均为明文。',
          'The page generates text or loads a plan into the editor. Review all code, especially shared plans. Even after saving in the terminal, you choose when to run a script. Scripts use your account permissions. Exports and backups are plain text.',
        ),
      ],
    ];
    faqs.forEach(([title, body], i) => {
      const d = el('details');
      d.open = Boolean(previouslyOpen[i]);
      d.append(el('summary', '', title), el('p', '', body));
      $('faq').append(d);
    });
  }
  renderGuide();
  function viewTitle(next) {
    const titles = {
      all: t('命令中心', 'Command Center'),
      star: t('我的收藏', 'Favorites'),
      recent: t('最近使用', 'Recent'),
      build: t('快捷命令', 'Shortcuts'),
      templates: t('脚本模板', 'Templates'),
      help: t('使用指南', 'Guide'),
    };
    return titles[next];
  }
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
    $('heading').textContent = viewTitle(next);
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
    $('new').replaceChildren(
      icon('plus'),
      view === 'build' ? t('添加命令', 'Add shortcut') : t('新建命令', 'New shortcut'),
    );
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
  function changeLanguage(next) {
    if (next === language || !['zh', 'en'].includes(next)) return;
    language = next;
    const remembered = store('language', language);
    // A guide opened via k guide may supply a one-time language hint.
    if (requestedLanguage && location.hash) {
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch {}
    }
    $('toast').hidden = true;
    pageLabels();
    liveLabels();
    theme(document.documentElement.dataset.theme === 'light');
    $('heading').textContent = viewTitle(view);
    $('new').replaceChildren(
      icon('plus'),
      view === 'build' ? t('添加命令', 'Add shortcut') : t('新建命令', 'New shortcut'),
    );
    Array.from($('cats').children).forEach((b, i) => {
      b.textContent = t(...groups[i]);
    });
    draw();
    // Translate only the pristine starter. Never replace a draft, imported plan or saved code.
    if (fresh) {
      rows = [row(presets[0])];
      renderRows();
    } else {
      for (const update of editorLabels) update();
      refreshPlan();
    }
    renderGuide();
    if ($('detail').open) {
      // Discard stale replies. No new check is started by changing language.
      const hadResult = !$('readResult').hidden;
      ++requestSeq;
      detail(selected);
      if (hadResult) {
        $('readResult').hidden = false;
        $('output').textContent = t(
          '请点击「刷新结果」以当前语言重新读取。',
          'Select Refresh to read the result in English.',
        );
        $('doRun').textContent = t('刷新结果', 'Refresh');
      }
    }
    if (!remembered) toast(t('语言只在本页打开期间有效。', 'Language changed for this page only.'));
  }
  for (const b of document.querySelectorAll('button[data-language]')) {
    b.onclick = () => changeLanguage(b.dataset.language);
  }
  renderRows();
  goView(location.hash === '#build' ? 'build' : 'all');
})();

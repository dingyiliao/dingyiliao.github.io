/*
 * Everything personal lives here. Edit freely; the page redraws itself from this file.
 */
window.SITE = {
  name: 'Dingyi Liao',
  github: 'dingyiliao',
  updated: 'Dec 2026', // shown on the Now box and in the footer

  // Footer and contact. Leave a value empty to hide it.
  links: {
    email: 'dingyiliao@outlook.com',
    linkedin: '',
    x: '',
  },

  // The Visitors page, backed by the visit counter.
  // Leave `endpoint` empty to show made-up sample data instead, with nothing sent anywhere.
  visitors: {
    endpoint: '',
  },

  // The sky over the front page shows the weather here right now, from Open-Meteo (free, no key).
  // Each visitor's browser asks for it, sending only these city-level coordinates.
  // Moved? Change this. Remove it to turn the sky off. Preview any sky with ?weather=rain
  // (or drizzle, heavy-rain, snow, heavy-snow, storm, fog, cloudy, overcast, clear-night).
  weather: { place: 'Nanjing', lat: 32.06, lon: 118.80 },

  // The Now box on the front page: [label, text]. Refresh it every month or two.
  now: [
    ['Building', 'Extensions and companion tooling around DeepSeek Harness (DSH)'],
    ['Background', 'Former Tizen platform engineer at Samsung R&D (SRC-N)'],
    ['Focus', 'Android/Linux systems, OCI sandboxes, and AI agent harnesses'],
  ],

  // The portrait card at the top of the front page. 64 × 64, "#" = ink, "." = paper.
  avatar: {
    title: 'dingyiliao',
    alt: '1-bit pixel portrait',
    rows: [
      '................................................................',
      '................................................................',
      '................................................................',
      '......................................####..####................',
      '.....................................#....##....#...............',
      '...................................##............#..............',
      '..................................#...............#.............',
      '.......................#####..#####...............#.............',
      '....................################.............#..............',
      '..................###################...........#...............',
      '.................####################..#..#..#..#...............',
      '...............######################..#..#..#..#...............',
      '..............#######################...........#...............',
      '.............####################################...............',
      '............######.##############################...............',
      '............####..################################..............',
      '...........####..##################################.............',
      '..........#####.###################################.............',
      '..........####..####################################............',
      '.........####..#.####################################...........',
      '.........####.#...###################################...........',
      '........#######...####################################..........',
      '........###################...#....###################..........',
      '.......##################...........##################..........',
      '.......##################............##################.........',
      '......##################.............#######################....',
      '......##################..............########..#########..#....',
      '.....##################...............########...#######...#....',
      '.....##################...............########....#...#....#....',
      '.....##################................#######....#...#....#....',
      '.....#################.................#######...##...##...#....',
      '......################..................######..###.#.###..#....',
      '......###############....................#########.###.#####....',
      '.....################....................########.#####.####....',
      '.....###############..................##...#################....',
      '....###############...###............####..########.#####.......',
      '...###############....###............####...#############.......',
      '...###############....###............####....############.......',
      '..##.############.....###............####....##.##########......',
      '..##.############.....###............####....##..##########.....',
      '..###########..##.....###.............##.....#...##########.....',
      '..###########...#......#.....................#...###########....',
      '...##########.......#.#.#................#.#.#...###########....',
      '...##########......#.#.#................#.#.#...############....',
      '....###########..#..........................###########.####....',
      '.....##############........................############.####....',
      '.....##############.......................############..###.....',
      '.....################...................##############.####.....',
      '...##.#####################........######################.......',
      '..##..###################################################.......',
      '.##...########################....######################........',
      '.#...#####################.###....####.###############.##.......',
      '.#..#####################.#####...#####.##############..#.......',
      '.#.#####################.#####.###.#####.##############..##.....',
      '.#######################.###.#.....#.###.###############..##....',
      '..#####################.####.#.....#.####.###############..##...',
      '.#####################.#####.#.....#.#####.###############..#...',
      '.####################.#####.##.....##.####.################.#...',
      '.####.##############.#####.###.....###.####.#################...',
      '.####.#############.######.###.....###.#####.###############....',
      '..###.############.#######.###.....###.######.########.####.....',
      '..################.######.####.....####.######.#######.####.....',
      '...###.##########.######.#####.....#####.#####.######.####......',
      '.....#..########.#######.#####.....#####.######.####..###.......',
    ],
  },

  // The little me who walks the timeline from its start to "now". Each frame is 12 × 17:
  // "#" = ink, "o" = paper, "." = see-through. The frames take turns while walking; the last one
  // is also the standing pose. Remove this to leave the walker out.
  walker: {
    frames: [
      [
        '...##.##....',
        '..#oo#oo#...',
        '.#ooooooo#..',
        '.#ooooooo#..',
        '..#ooooo#...',
        '..#######...',
        '.#########..',
        '####oooooo#.',
        '###ooo#ooo#.',
        '###ooooooo#.',
        '####oooo##..',
        '####.###....',
        '###.#####...',
        '##.#######..',
        '#...#####...',
        '....#...#...',
        '...##...##..',
      ],
      [
        '...##.##....',
        '..#oo#oo#...',
        '.#ooooooo#..',
        '.#ooooooo#..',
        '..#ooooo#...',
        '..#######...',
        '.#########..',
        '####oooooo#.',
        '###ooo#ooo#.',
        '###ooooooo#.',
        '####oooo##..',
        '####.###....',
        '###.#####...',
        '##.#######..',
        '#...#####...',
        '.....#.#....',
        '.....##.##..',
      ],
    ],
  },

  projects: [
    {
      title: 'DeepSeek Harness (DSH) Agent Extensions',
      meta: 'Open Source · 2026–now',
      tags: ['Cordis', 'TypeScript', 'React', 'MCP', 'OAuth 2.0', 'PDFium', 'RAG'],
      summary: 'Independently installable DSH Bundles built on Cordis, bridging Host/Client and Web/Desktop service injection, Settings Slots, and Remote RPC via Context/Fiber lifecycle management without modifying DSH core.',
      highlights: [
        'MCP Settings Bundle: manages stdio and Streamable HTTP servers with the official MCP Client, supporting config import/export, secret isolation, connection-level Fiber hot-swapping, and contribution APIs for default MCP configs.',
        'pi-ai OAuth Bundle: brings provider login, logout, and credential management into the model settings page via Provider Card Slots and Remote Controllers, with /auth-* command fallbacks.',
        'PDF Reader Bundle: native PDFium Worker for reading, annotating, navigating, and saving PDFs across DSH Web/Desktop, exposing in-session PDF tools to agents with OCR and multimodal page understanding, prebuilt cross-platform via GitHub CI.',
      ],
    },
    {
      title: 'TV AIOS Edge Infrastructure & Harness',
      meta: 'Samsung R&D · 2025–2026',
      tags: ['Rust', 'OCI Runtime Spec', 'crun', 'Docker', 'UDS/gRPC', 'MCP'],
      summary: 'Edge tool-execution sandbox and agent harness infrastructure for next-generation TV AIOS.',
      highlights: [
        'Built an OCI Runtime Specification sandbox supporting both crun and Docker, covering runtime config, image preparation, container lifecycle, tool scheduling, and low-latency UDS/gRPC IPC.',
        'Optimized tool-calling rules and dynamic Skills Router routing, reducing token consumption by 30% and average demo execution time by 10s, validated via multi-round A/B testing on a 20-scenario TV eval suite.',
      ],
    },
    {
      title: 'Samsung TV Home Launcher & C++ Rewrite',
      meta: 'Samsung R&D · 2023–2025',
      tags: ['C++14', 'C#', 'Android on Tizen', 'MVVM', 'libgbinder', 'gRPC', 'SQLite'],
      summary: 'Core Home Launcher framework architecture, feature delivery, and full C++ performance rewrite on Samsung’s Android on Tizen (AoT) TV platform.',
      highlights: [
        'Rewrote the C# business layer in C++ with a data-driven component architecture and consolidated multi-process services into a single process, removing CLR overhead and cutting memory usage from 180 MB to 50 MB (-72%).',
        'Bridged Tizen and Android runtimes via libgbinder to send KPI data to Android compatibility apps; built gRPC automated scenario tests and analyzed Enlightenment/Wayland startup and animation latency.',
        'Delivered Standard, Senior (Picture in Guide, experimental GVsync), and Kids modes (distance detection, parental center, viewing limits, immersive banners, rating lock).',
      ],
    },
    {
      title: 'BLE Tri-Mode Remote Adapter',
      meta: 'Samsung R&D · Module Owner',
      tags: ['C++', 'BLE GATT/HOGP', 'Linux HID', 'evdev', 'uinput', 'systemd', 'SBC'],
      summary: 'End-to-end Bluetooth Low Energy tri-mode remote controller integration shipped to retail Samsung TVs via OTN.',
      highlights: [
        'Designed and owned the BLE GATT/HOGP adapter service bridging Bluetooth protocols, the Linux HID/evdev/uinput input subsystem, and user-space audio synthesis.',
        'Traced kernel HID module logs to diagnose Report Descriptor anomalies and closed certification issues with NRTA for China’s “Convenient TV Viewing” initiative.',
      ],
    },
    {
      title: 'WeChat Transfer Suite',
      meta: 'Samsung R&D · Module Owner',
      tags: ['C++', 'TypeScript', 'React', 'Redux', 'systemd', 'Message Port', 'libcurl'],
      summary: 'Pre-installed TV companion app (C++ Daemon + React SPA) for cross-device media transfer.',
      highlights: [
        'Refactored the download engine with concurrency control and resolved multi-version Tizen dependency issues, multi-threaded race conditions, and Push Server / MQ pub-sub coordination.',
      ],
    },
  ],
};

/*
 * The timeline on the front page.
 * - Time runs left to right, from `start` to today.
 * - Each chapter (`limbs`) is a bar from `start` to `end` ('now' keeps it open).
 *   Its leaves are the small ticks above the bar. `more` links the chapter to a page.
 * - Vines are long-running engineering tracks, drawn as dashed lines under the axis.
 * - Marks are milestones, pinned to a track line on the date they happened.
 */
window.LIFE = {
  start: '2018-07-01',

  // `span` is the label shown beside the bar and under the lens.
  limbs: [
    {
      key: 'university', name: 'University', start: '2018-09-01', end: '2022-06-30', span: '2018–2022', more: '#/about',
      blurb: 'B.Eng. in Electronic Information Engineering at Shanghai Institute of Technology.',
      leaves: [
        { title: 'TI Cup Electronic Design Contest', year: '2020', text: 'Second Prize in the National Undergraduate Electronic Design Contest (TI Cup).' },
        { title: 'Lanqiao Cup MCU Competition', year: '2021', text: 'Second Prize in the Lanqiao Cup Microcontroller Competition.' },
      ],
    },
    {
      key: 'samsung', name: 'Samsung R&D (SRC-N)', start: '2023-06-01', end: '2026-05-31', span: 'Jun 2023 – May 2026', more: '#/projects',
      blurb: 'Tizen platform engineer working on Android on Tizen (AoT) TV system software and TV AIOS edge harness.',
      leaves: [
        { title: 'Home Launcher C++ rewrite', year: '2023–2025', text: 'Rewrote the C# business layer in C++, cutting memory usage from 180 MB to 50 MB (-72%).' },
        { title: 'BLE Tri-Mode Remote & WeChat Transfer', year: '2024', text: 'Owned BLE GATT/HOGP Linux HID adapter (shipped via OTN) and the C++/React WeChat Transfer suite.' },
        { title: 'SRC-N Director’s Award & Best Programmer', year: '2024–2025', text: 'Recognized with Samsung Best Programmer Award, 2024 SRC-N Director’s Award, and 2025 top-tier performance review.' },
        { title: 'TV AIOS Edge Harness', year: '2025–2026', text: 'Built Rust OCI/crun tool sandbox, UDS/gRPC channel, and Skills Router (-30% token usage).' },
      ],
    },
    {
      key: 'dsh', name: 'DSH Tooling', start: '2026-06-01', end: 'now', span: 'Jun 2026 – now', more: '#/projects',
      blurb: 'Building independent Cordis bundles and companion tooling on top of DeepSeek Harness (DSH).',
      leaves: [
        { title: 'MCP, OAuth & PDFium Bundles', year: '2026–now', text: 'Zero-core-modification Host/Client bundles for MCP settings, pi-ai OAuth, and agent-assisted PDF reading.' },
      ],
    },
  ],

  vines: [
    { label: 'systems', title: 'Systems & Linux', text: 'C++, Rust, Android/Tizen internals, Linux HID/evdev/uinput, Binder/gRPC IPC, and performance tuning.', more: '#/projects' },
    { label: 'ai agents', title: 'AI Agent Tooling', text: 'Agent loops, MCP, OCI tool sandboxes, context management, and coding-agent workflows.', more: '#/projects' },
  ],

  // Milestones. `vine` is the label of the track line the mark sits on.
  marks: [
    { vine: 'systems', date: '2020-10-01', when: '2020', title: 'TI Cup Second Prize', text: 'Second Prize in the National Undergraduate Electronic Design Contest.' },
    { vine: 'systems', date: '2021-06-01', when: '2021', title: 'Lanqiao Cup Second Prize', text: 'Second Prize in the Lanqiao Cup Microcontroller Competition.' },
    { vine: 'systems', date: '2024-11-01', when: '2024', title: '72% memory reduction', text: 'Home Launcher C++ rewrite cut memory usage from 180 MB down to 50 MB.' },
    { vine: 'ai agents', date: '2026-03-01', when: '2026', title: '30% fewer agent tokens', text: 'TV AIOS Skills Router & tool-calling optimization cut tokens by 30% and demo runtime by 10s.' },
  ],
};

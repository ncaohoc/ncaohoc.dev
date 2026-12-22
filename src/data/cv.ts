// Nội dung trang CV, lấy theo bản PDF "Hoc_Nguyen_Unity_Game_Developer_CV".
// Sửa file này để cập nhật CV, không cần đụng tới giao diện.
// Số điện thoại cố ý không đưa lên web (trang công khai). Muốn hiện thì điền vào `phone`.

export const cv = {
  name: 'Học Nguyễn',
  role: 'Unity Game Developer',
  location: 'Binh Thanh, Ho Chi Minh City, Vietnam',
  email: 'ncaohoc1996@gmail.com',
  phone: '',
  website: 'ncaohoc.dev',
  // File PDF trong public/, ví dụ '/cv/Hoc_Nguyen_CV.pdf'. Để trống thì ẩn nút tải.
  // Bản PDF gốc có số điện thoại nằm trong private/ (không commit). Xuất bản không có số rồi mới đưa vào public/.
  pdf: '/cv/Hoc_Nguyen_Unity_Game_Developer_CV.pdf',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nguyenhoc96' },
    { label: 'GitHub', href: 'https://github.com/ncaohoc' },
  ],

  // Số liệu nổi bật ở đầu CV
  highlights: [
    { value: '6+', label: 'years of professional Unity' },
    { value: '2', label: 'Unity studios, fitness & edutainment' },
    { value: '5', label: 'personal projects shipped in 2026' },
  ],

  summary: [
    'Unity Game Developer with 6+ years of professional experience building games and interactive applications with Unity and C#, from gameplay and architecture to optimization, builds, and maintenance.',
    'At Aviron, developed and owned Unity games and the main application launcher for Android-based fitness devices, built a configurable build module for Android (APK) and iOS targets, and integrated backend APIs, game sockets, and Firebase Crashlytics.',
    'Strong in scalable, reusable code architecture (DI, state machines, data-driven systems), performance optimization for low-spec hardware, game AI, Animation/Animator, shaders, and custom editor tools. Use AI agent tools such as Claude Code, Codex, and Antigravity every day to speed up coding, refactoring, debugging, and research, and quickly learn and apply new tools, libraries, and frameworks. Comfortable working independently and taking ownership of features from development to production.',
  ],

  skills: [
    { group: 'Core', items: 'Unity, C#, OOP, Gameplay Development, UI, Application Development' },
    { group: 'Unity', items: 'Addressables, AssetBundle, ScriptableObject, Custom Editor Tools, Physics 2D/3D, Animation & Animator (state transitions, animation events)' },
    { group: 'Unity DOTS', items: 'DOTS, Entity Component System (ECS), C# Job System' },
    { group: 'Performance', items: 'Unity Profiler, Frame Debugger, Object Pooling, Sprite Atlas, Occlusion Culling, low-spec Android optimization' },
    { group: 'Game AI', items: 'Behaviour Tree, State Machine, Boids, Pathfinding, NavMesh' },
    { group: 'Architecture & Patterns', items: 'Dependency Injection, Observer, State, Factory, Command, Object Pool' },
    { group: 'Graphics & VFX', items: 'Unity Shaders (practical experience), URP, Particle System, VFX, Sprite Stacking (2.5D voxel look)' },
    { group: 'Procedural & WebGL', items: 'Runtime-generated visuals & audio, Unity WebGL (Brotli + JS decompression), HTML5 Canvas' },
    { group: 'Libraries', items: 'UniTask (client-side async), VContainer, DOTween, Spine' },
    { group: 'Mobile & Platforms', items: 'Android & iOS builds, Android Studio, Android native integration, Background Services, WebGL' },
    { group: 'Windows Desktop', items: 'C# WinForms (.NET Framework 4), Direct3D 11, NVIDIA NVML, GPU & PCIe monitoring, In-game overlay (OSD)' },
    { group: 'Web', items: 'TypeScript, Astro, HTML/CSS, three.js, Cloudflare Pages, Git-based CMS' },
    { group: '3D Content', items: 'Blender modeling, Blender Python scripting' },
    { group: 'Tools & Process', items: 'Git, GitHub, Bitbucket, REST APIs, Socket integration, Firebase Crashlytics, Agile/Scrum' },
    { group: 'AI Tools', items: 'Claude Code, Codex, Antigravity, AI-assisted coding & refactoring, Parallel agents on Git worktrees, Debugging & research with AI agents, Custom agent skills & project instructions' },
    { group: 'Fundamentals', items: 'Data Structures & Algorithms, Computer Networking (IP, subnetting), SQL' },
    { group: 'Currently Learning', items: 'Rust, AI agent harnesses (Orca)' },
    { group: 'Soft Skills', items: 'Problem Solving, Critical Thinking, Working Backwards from Desired Outcomes, Fast learner of new tools & frameworks, Ownership from development to production' },
  ],

  experience: [
    {
      company: 'Aviron Active (Active Research Co., Ltd.)',
      title: 'Unity Developer',
      period: 'Sep 2023 – Sep 2026',
      intro:
        "Developed interactive fitness software for Aviron's rowing machines, exercise bikes, and treadmills, combining fitness hardware with game-based experiences.",
      points: [
        'Developed and maintained Unity-based games for Aviron fitness equipment.',
        'Took ownership of developing and maintaining the Unity-based application launcher used as the main interface for accessing games and applications on Aviron devices.',
        'Implemented gameplay features, UI, scene updates, and application functionality based on product requirements.',
        'Built a configurable scene/build module to select scenes for internal-device APK and iOS builds, with an extensible structure for additional targets such as Google Play Android builds.',
        'Implemented client-side API requests and response handling with backend services, and worked on game-socket integration for game-session management.',
        'Debugged, maintained, and optimized Unity applications for dedicated Android-based fitness hardware; used UniTask for client-side asynchronous workflows and resolved client-side async bugs.',
        'Designed dictionary-based event management with duplicate-registration checks to address repeated event subscriptions when entering or exiting games.',
        'Built a device-parameter abstraction with string-key access to device-specific metrics such as RPM, cadence, and strokes per minute, supporting shared games across rowers, bikes, and treadmills.',
        'Designed a friend-list state machine that rebinds a shared scroller and detail panel between friend-search and added-friends views, avoiding duplicated UI logic and cross-controller interference.',
        'Worked with Android native components when required, including background services supporting system-level functionality.',
        'Contributed to an Android Streaming Bar that displays workout metrics while users use third-party streaming applications such as YouTube.',
        'Investigated and resolved technical issues across Unity and Android layers; integrated Firebase Crashlytics to support crash reporting and bug investigation.',
      ],
      links: [
        { label: 'Aviron Interactive – Official YouTube', href: 'https://www.youtube.com/@avironactive' },
        { label: 'Aviron Games – Selected Contributions', href: 'https://shorturl.at/M9KLL' },
      ],
    },
    {
      company: 'EyeClick',
      title: 'Unity Developer',
      period: 'Oct 2020 – Sep 2023',
      intro: '',
      points: [
        'Developed interactive and educational games for children, seniors, and K-12 users across puzzle, simulation, sandbox, and racing genres.',
        'Built reusable gameplay templates for super-casual games, separating core gameplay logic from assets so new game variants could be created by swapping assets while reusing the same codebase.',
        'Implemented game AI including Behaviour Trees, Boids simulation, pathfinding, and obstacle avoidance.',
        'Created lightweight shaders, VFX, and gameplay systems for low-spec hardware.',
        'Profiled and optimized Unity applications using Unity Profiler and Frame Debugger.',
        'Built supporting tools and data-driven features, including custom Editor tools, ScriptableObject/Addressables workflows, and external data loading.',
        'Collaborated with artists and game designers on asset integration, gameplay implementation, maintenance, and bug fixing.',
      ],
      links: [{ label: 'EyeClick – Official YouTube', href: 'https://www.youtube.com/@EyeClick_Ltd' }],
    },
    {
      company: 'Fsoft',
      title: 'Web Developer',
      period: 'Jun 2018 – Sep 2018',
      intro: '',
      points: ['ASP.NET MVC web development.'],
      links: [] as { label: string; href: string }[],
    },
  ],

  // Dự án cá nhân: lấy từ mục Dự án và Giải trí trên ncaohoc.dev
  projects: [
    {
      name: 'GPU Toggle Tools',
      kind: 'Open-source Windows tool',
      period: '2026',
      stack: 'C#, WinForms, Direct3D 11, NVML',
      text: 'Free tool for eGPU users: toggle GPUs in one click with auto-revert, pick a GPU per game, measure real PCIe bandwidth, and an in-game OSD that shows whether FPS is limited by GPU, CPU, PCIe, or VRAM. Single .exe, MIT licensed.',
      href: 'https://github.com/ncaohoc/GPUToggleTools',
    },
    {
      name: 'RebuttalStudio',
      kind: 'Windows desktop app',
      period: '2026',
      stack: 'TypeScript, Electron, React, Fastify, SQLite',
      text: 'Local-first studio where AI coding agents such as Claude Code and Antigravity share one group chat and debate a question: independent opinions, rebuttals in turn, then a written conclusion. Agents that may edit at the same time get separate Git worktrees.',
      href: 'https://github.com/ncaohoc/RebuttalStudio',
    },
    {
      name: 'Iron Curtain (Bức Màn Sắt)',
      kind: 'Unity WebGL game',
      period: '2026',
      stack: 'Unity 6, URP, WebGL',
      text: 'Cold War tank arcade game with a rotatable 2.5D camera. Tanks are built in code from real blueprints and rendered with sprite stacking; all visuals and audio are generated at runtime, with no asset files. Includes an interactive tutorial, 4 designed levels, and endless procedural levels.',
      href: 'https://ncaohoc.dev/giai-tri/buc-man-sat/',
    },
    {
      name: "Conway's Game of Life",
      kind: 'Browser simulation',
      period: '2026',
      stack: 'HTML, Canvas, JavaScript',
      text: 'Interactive cellular automaton with drawing, pattern presets, and keyboard shortcuts, playable on desktop and mobile.',
      href: 'https://ncaohoc.dev/giai-tri/game-of-life/',
    },
    {
      name: 'ncaohoc.dev',
      kind: 'Personal site',
      period: '2026',
      stack: 'Astro, TypeScript, three.js, Cloudflare',
      text: 'Blog, technical cheat sheets, project logs, and browser games. Static site with a 3D background modeled in Blender, light/dark themes, and accessible modal handling.',
      href: 'https://ncaohoc.dev',
    },
  ],

  education: [{ school: 'Ho Chi Minh City University of Technology', degree: "Bachelor's Degree", period: '2014 – 2020' }],

  languages: [{ name: 'English', level: 'Proficient in reading technical documentation; basic communication' }],
};

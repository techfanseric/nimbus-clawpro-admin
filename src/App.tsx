/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Activity,
  Bell,
  BookOpen,
  Bot,
  Boxes,
  Brain,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Cloud,
  Database,
  Globe,
  HardDrive,
  Image,
  KeyRound,
  MapPin,
  MemoryStick,
  MessageCircle,
  Moon,
  Radar,
  Route,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  TerminalSquare,
  UserCog,
  Users,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ThemeProvider, useTheme } from './ThemeContext';

const menuGroups = [
  {
    title: '基础信息',
    items: [
      { label: '基础信息配置', icon: Settings2, active: true },
      { label: '平台策略', icon: Route },
      { label: '用户管理', icon: Users },
    ],
  },
  {
    title: 'Agent 配置',
    items: [
      { label: '模型配置', icon: Brain },
      { label: '通道配置', icon: MessageCircle },
      { label: '技能配置', icon: Sparkles },
      { label: 'Agent 工具库', icon: Wrench },
      { label: '记忆管理', icon: MemoryStick },
      { label: '网盘管理', icon: HardDrive },
    ],
  },
  {
    title: '云设备配置',
    items: [
      { label: '镜像管理', icon: Image },
      { label: '网络管理', icon: Globe },
    ],
  },
  {
    title: '运营监控',
    items: [
      { label: 'Agent 列表', icon: Bot },
      { label: 'Token 监控', icon: Activity },
      { label: '运维观测', icon: Radar },
    ],
  },
  {
    title: '安全审计',
    items: [
      { label: 'AI Agent 安全', icon: ShieldCheck },
      { label: '会话管理', icon: MessageCircle },
      { label: '操作记录', icon: KeyRound },
    ],
  },
];

const setupCards = [
  {
    title: '设置平台名称与品牌',
    desc: '配置展示在用户端的网站名称和 Logo',
    status: '已完成',
    meta: '将在客户端左上角、常驻托盘和首页同步展示',
    body: 'identity',
  },
  {
    title: '配置用户默认配额',
    desc: '设置新用户创建时自动应用的 Agent 数量上限和每日 Tokens 上限',
    status: '已完成',
    meta: '当前默认：单用户 10 个 Agent，每日 Tokens 不限制',
    body: 'quota',
  },
  {
    title: '导入企业用户',
    desc: '前往用户管理页添加企业用户，添加后即可使用平台',
    status: '已完成',
    meta: '842 位成员已同步，12 位管理员具备平台配置权限',
    body: 'users',
  },
  {
    title: '配置模型',
    desc: '为用户端配置至少一个可用的 AI 模型，用户创建 Agent 时将从已配置模型中选择',
    status: '待检查',
    meta: 'Hermes、LightClaw ACE、OpenClaw 已接入生产通道',
    body: 'models',
  },
];

const activityItems = [
  {
    tag: '功能上线',
    title: 'Hermes 支持模型、通道和 Skill 一键配置',
    desc: '支持快速配置 Hermes 模型、通道和 Skill，并提供角色设定和初始技能包等能力',
    date: '2026-04-22',
  },
  {
    tag: '功能上线',
    title: 'ClawPro 支持新建 Hermes Agent 和 LightClaw ACE 实例',
    desc: '支持通过终端或 Web UI 面板配置，实例会自动进入 Agent 列表',
    date: '2026-04-20',
  },
  {
    tag: '体验优化',
    title: 'OpenClaw 更名为 Agent',
    desc: 'ClawPro 整体适配为通用 Agent 管控台，相关描述已统一切换',
    date: '2026-04-20',
  },
];

const metricCards = [
  {
    eyebrow: 'BRAND · COVERAGE',
    title: '12 / 12',
    unit: '入口已同步',
    delta: 'Logo、站点名、浏览器标题均已发布',
    icon: Sparkles,
    visual: 'coverage',
  },
  {
    eyebrow: 'QUOTA · DEFAULT',
    title: '10',
    unit: 'Agent / 用户',
    delta: '每日 Tokens 未设上限，适合试运行阶段',
    icon: Users,
    visual: 'quota',
  },
  {
    eyebrow: 'MODEL · READY',
    title: '3',
    unit: '模型可选',
    delta: 'Hermes 作为默认模型，ACE 与 OpenClaw 可选',
    icon: Brain,
    visual: 'models',
  },
];

const InsightVisual = ({ type }: { type: string }) => {
  if (type === 'coverage') {
    return (
      <div className="mt-4 rounded-md border border-slate-100 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-black/15">
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 12 }).map((_, index) => (
            <span
              key={index}
              className="h-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 dark:from-sky-300 dark:to-lime-300"
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[10px] font-bold text-slate-400 dark:text-zinc-600">
          <span>用户端</span>
          <span>管理端</span>
          <span>API</span>
        </div>
      </div>
    );
  }

  if (type === 'quota') {
    return (
      <div className="mt-4 rounded-md border border-slate-100 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-black/15">
        <div className="flex h-14 items-end gap-2">
          {[40, 56, 68, 82, 62, 74, 52, 88].map((height, index) => (
            <span key={index} className="flex-1 rounded-t-sm bg-blue-500/20 dark:bg-lime-300/18" style={{ height: `${height}%` }}>
              <span className="block h-1 rounded-t-sm bg-blue-500 dark:bg-lime-300" />
            </span>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-[10px] font-bold text-slate-400 dark:text-zinc-600">
          <span>低用量</span>
          <span>默认水位</span>
          <span>高用量</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-md border border-slate-100 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-black/15">
      <div className="flex items-center justify-between gap-3">
        {['Hermes', 'ACE', 'OpenClaw'].map((model, index) => (
          <div key={model} className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${index === 0 ? 'bg-blue-500 dark:bg-lime-300' : 'bg-slate-300 dark:bg-zinc-700'}`} />
              <span className="truncate text-[10px] font-black text-slate-500 dark:text-zinc-500">{model}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 dark:from-sky-300 dark:to-lime-300"
                style={{ width: `${index === 0 ? 100 : index === 1 ? 72 : 58}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MiniLineChart = ({ id, path, endY }: { id: string; path: string; endY: number }) => (
  <svg viewBox="0 0 176 82" className="mt-3 block h-auto w-full" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="rgb(56 189 248)" />
        <stop offset="54%" stopColor="rgb(59 130 246)" />
        <stop offset="100%" stopColor="rgb(190 242 100)" />
      </linearGradient>
      <linearGradient id={`${id}-area`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="rgb(59 130 246)" stopOpacity="0.18" />
        <stop offset="100%" stopColor="rgb(59 130 246)" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={`${path} L170 78 L6 78 Z`} fill={`url(#${id}-area)`} />
    <path d="M6 68 H170 M6 44 H170 M6 20 H170" stroke="currentColor" className="text-slate-100 dark:text-zinc-800" strokeDasharray="3 6" strokeWidth="1" />
    <path d={path} fill="none" stroke={`url(#${id}-line)`} strokeLinecap="round" strokeWidth="2.2" />
    <circle cx="170" cy={endY} r="3.5" fill="rgb(190 242 100)" />
  </svg>
);

const MetricCard = ({ metric }: { metric: (typeof metricCards)[number] }) => {
  const Icon = metric.icon;

  return (
    <div className="relative min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white/92 p-4 dark:border-zinc-800 dark:bg-[#0c0d12]/95">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-sky-400 via-blue-500 to-lime-300 opacity-80" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-36 w-36 rounded-full bg-gradient-to-br from-sky-400/12 via-blue-500/8 to-lime-300/12 blur-2xl dark:from-lime-300/10 dark:via-sky-400/6" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[11px] font-black tracking-[0.18em] text-slate-400 dark:text-zinc-600">{metric.eyebrow}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[24px] font-black tracking-tight text-slate-950 dark:text-zinc-100 2xl:text-[30px]">{metric.title}</span>
            <span className="text-[12px] font-bold text-slate-400 dark:text-zinc-600">{metric.unit}</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] font-bold text-blue-600 dark:text-lime-300">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {metric.delta}
          </p>
        </div>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gradient-to-br from-sky-100 to-blue-100 text-blue-600 dark:from-lime-300/16 dark:to-sky-400/10 dark:text-lime-300">
          <Icon size={17} />
        </div>
      </div>
      <InsightVisual type={metric.visual} />
    </div>
  );
};

const ProductReadinessPanel = () => (
  <div className="w-full min-w-0 rounded-lg border border-slate-200 bg-white/92 p-5 dark:border-zinc-800 dark:bg-[#0c0d12]/95">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-[15px] font-black text-slate-900 dark:text-zinc-100">基础配置就绪度</p>
        <p className="mt-1 text-[12px] font-semibold text-slate-400 dark:text-zinc-600">品牌、配额、用户、模型四项初始化的发布状态</p>
      </div>
      <div className="flex items-center gap-3 text-[12px] font-bold">
        <span className="text-blue-600 dark:text-lime-300">4 / 4 完成</span>
        <span className="text-slate-300 dark:text-zinc-700">·</span>
        <span className="text-slate-400 dark:text-zinc-600">prod-main</span>
      </div>
    </div>
    <svg viewBox="0 0 760 188" className="mt-4 block h-auto min-h-[150px] w-full" aria-label="基础配置就绪度图">
      <defs>
        <linearGradient id="main-token-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="rgb(56 189 248)" />
          <stop offset="48%" stopColor="rgb(59 130 246)" />
          <stop offset="100%" stopColor="rgb(190 242 100)" />
        </linearGradient>
        <linearGradient id="main-token-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgb(59 130 246)" stopOpacity="0.34" />
          <stop offset="52%" stopColor="rgb(125 211 252)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="rgb(59 130 246)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M34 42 H724 M34 84 H724 M34 126 H724" stroke="currentColor" className="text-slate-100 dark:text-zinc-800" strokeDasharray="4 8" strokeWidth="1" />
      {[
        ['品牌', 34, 96],
        ['配额', 220, 84],
        ['用户', 406, 72],
        ['模型', 592, 94],
      ].map(([label, x, y], index) => (
        <g key={label}>
          <circle cx={x as number} cy={y as number} r="18" fill="url(#main-token-area)" stroke="url(#main-token-line)" strokeWidth="1.5" />
          <circle cx={x as number} cy={y as number} r="4" fill={index === 3 ? 'rgb(190 242 100)' : 'rgb(59 130 246)'} />
          <text x={(x as number) - 12} y="164" className="fill-slate-500 text-[12px] font-bold dark:fill-zinc-500">{label}</text>
        </g>
      ))}
      <path d="M52 96 C118 92 150 86 202 84 S326 76 388 72 S508 80 574 94" fill="none" stroke="url(#main-token-line)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 112 C120 122 165 116 218 104 S330 92 388 104 S512 118 574 110" fill="none" stroke="rgb(52 211 153)" strokeDasharray="5 7" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
      <text x="650" y="44" className="fill-blue-500 text-[12px] font-black dark:fill-lime-300">ready</text>
    </svg>
  </div>
);

const SidebarItem = ({
  icon: Icon,
  label,
  active = false,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}) => (
  <button
    className={`group flex w-full items-center justify-between rounded-md px-3 py-2 text-left transition-all ${
      active
        ? 'bg-blue-500/10 text-blue-700 ring-1 ring-blue-500/12 dark:bg-lime-300/8 dark:text-lime-200 dark:ring-lime-300/12'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-zinc-500 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
    }`}
  >
    <span className="flex min-w-0 items-center gap-3">
      <span
        className={`grid h-5 w-5 place-items-center rounded ${
          active ? 'bg-blue-500/12 text-blue-600 dark:bg-lime-300/10 dark:text-lime-300' : ''
        }`}
      >
        <Icon size={15} className={active ? '' : 'text-slate-400 group-hover:text-current dark:text-zinc-600'} />
      </span>
      <span className="truncate text-[13px] font-semibold">{label}</span>
    </span>
    {active && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-lime-300" />}
  </button>
);

const SectionHeader = ({ label }: { label: string }) => (
  <div className="mt-6 flex items-center justify-between px-3 pb-2">
    <span className="text-[12px] font-semibold text-slate-400 dark:text-zinc-600">{label}</span>
    <ChevronDown size={13} className="text-slate-400 dark:text-zinc-700" />
  </div>
);

const ConsoleCard = ({
  title,
  status,
  children,
  className = '',
}: {
  title: string;
  status?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section
    className={`rounded-lg border border-slate-200 bg-white/90 transition-colors dark:border-zinc-800 dark:bg-[#0d0e13]/92 ${className}`}
  >
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-zinc-800/80">
      <div>
        <h3 className="text-[17px] font-black tracking-tight text-slate-950 dark:text-zinc-100">{title}</h3>
      </div>
      {status && (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-[12px] font-bold text-emerald-700 dark:bg-lime-300/12 dark:text-lime-300">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {status}
        </span>
      )}
    </div>
    {children}
  </section>
);

const FieldShell = ({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) => (
  <label className="block">
    <span className="mb-2 block text-[13px] font-bold text-slate-800 dark:text-zinc-200">{label}</span>
    <span className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 text-[14px] font-semibold text-slate-700 dark:border-zinc-800 dark:bg-black/30 dark:text-zinc-300">
      {value}
      <TerminalSquare size={14} className="text-slate-400 dark:text-zinc-600" />
    </span>
    <span className="mt-2 block text-[12px] text-slate-500 dark:text-zinc-500">{hint}</span>
  </label>
);

const SetupCardBody = ({ type }: { type: string }) => {
  if (type === 'identity') {
    return (
      <div className="grid gap-5 p-5 md:grid-cols-[1fr_220px]">
        <div className="space-y-4">
          <FieldShell label="网络名称" value="ClawPro 管控端" hint="展示在用户端左上角、首页标题和浏览器标签页" />
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-lg border border-blue-100 bg-blue-50 dark:border-lime-300/20 dark:bg-lime-300/8">
              <img
                src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ClawPro"
                alt="ClawPro logo"
                className="h-12 w-12"
              />
            </div>
            <div>
              <button className="rounded-md bg-blue-600 px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-blue-700 dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200">
                更新 Logo
              </button>
              <p className="mt-2 text-[12px] text-slate-500 dark:text-zinc-500">建议尺寸 200x200px，不超过 512KB</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-black/20">
          <p className="text-[12px] font-bold text-slate-400 dark:text-zinc-600">当前发布面</p>
          <p className="mt-3 text-[26px] font-black tracking-tight text-slate-950 dark:text-zinc-50">12</p>
          <p className="text-[12px] text-slate-500 dark:text-zinc-500">个客户端入口会读取该品牌配置</p>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
            <div className="h-full w-[88%] rounded-full bg-blue-500 dark:bg-lime-300" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'quota') {
    return (
      <div className="grid gap-4 p-5 md:grid-cols-2">
        <FieldShell label="单用户 Agent 数量上限" value="10 个" hint="新用户创建时默认应用，可在用户管理中单独调整" />
        <FieldShell label="单用户每日 Tokens 上限" value="无限制" hint="用于控制企业成本，支持按用户组覆盖" />
      </div>
    );
  }

  if (type === 'users') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-50 text-blue-600 dark:bg-lime-300/10 dark:text-lime-300">
            <UserCog size={18} />
          </div>
          <div>
            <p className="text-[14px] font-bold text-slate-900 dark:text-zinc-100">842 位企业用户已导入</p>
            <p className="text-[12px] text-slate-500 dark:text-zinc-500">最近一次同步：今天 14:20</p>
          </div>
        </div>
        <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-[13px] font-bold text-slate-800 transition-colors hover:bg-slate-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900">
          用户管理
          <ChevronRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-3 p-5 sm:grid-cols-3">
      {['Hermes v4.2', 'LightClaw ACE', 'OpenClaw Agent'].map((model, index) => (
        <div key={model} className="rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-zinc-800 dark:bg-black/20">
          <p className="text-[13px] font-black text-slate-900 dark:text-zinc-100">{model}</p>
          <p className="mt-2 text-[12px] text-slate-500 dark:text-zinc-500">{index === 0 ? '默认模型' : '可选模型'}</p>
          <span className="mt-4 block h-1 rounded-full bg-blue-500/20 dark:bg-lime-300/15">
            <span className="block h-full w-2/3 rounded-full bg-blue-500 dark:bg-lime-300" />
          </span>
        </div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex h-screen overflow-hidden font-sans text-slate-900 selection:bg-blue-100 dark:text-zinc-100 dark:selection:bg-lime-300/25">
      <aside className="flex w-[260px] shrink-0 flex-col border-r border-slate-200 bg-[#eef6ff] dark:border-zinc-800 dark:bg-[#08090d]">
        <div className="px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white dark:bg-zinc-900">
              <img
                src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=ClawPro"
                alt="ClawPro"
                className="h-8 w-8"
              />
            </div>
            <div>
              <p className="text-[16px] font-black tracking-tight text-slate-950 dark:text-zinc-50">管控端</p>
              <p className="text-[12px] font-medium text-slate-500 dark:text-zinc-500">ClawPro Admin</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-5 scrollbar-hide">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <SectionHeader label={group.title} />
              <div className="space-y-1">
                {group.items.map((item) => (
                  <SidebarItem key={item.label} {...item} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-blue-100 p-4 dark:border-zinc-800">
          <div className="flex items-center gap-3 rounded-lg bg-white/70 p-3 dark:bg-zinc-900/70">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-emerald-600 text-[15px] font-black text-white">J</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-black text-slate-900 dark:text-zinc-100">jingsujiang</p>
              <p className="text-[12px] text-slate-500 dark:text-zinc-500">管理员</p>
            </div>
            <button
              onClick={toggleTheme}
              className="grid h-8 w-8 place-items-center rounded-md text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-lime-300"
              aria-label="切换深色模式"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </div>
      </aside>

      <main className="relative flex flex-1 flex-col overflow-hidden bg-[#fbfdff] dark:bg-[#090a10]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.65] dark:opacity-[0.5] grid-surface" />

        <header className="relative z-10 flex h-14 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur dark:border-zinc-800 dark:bg-[#090a10]/82">
          <div className="flex items-center gap-3 text-[12px] font-bold">
            <span className="flex items-center gap-2 text-slate-950 dark:text-zinc-100">
              <span className="h-2 w-2 rounded-sm bg-blue-500 dark:bg-lime-300" />
              CLAWPRO
            </span>
            <span className="text-slate-300 dark:text-zinc-700">/</span>
            <span className="text-slate-400 dark:text-zinc-600">控制台</span>
            <span className="text-slate-300 dark:text-zinc-700">/</span>
            <span className="text-blue-600 dark:text-lime-300">基础信息配置</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500 md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              华东地区（南京）
            </div>
            <Search size={16} className="text-slate-400 dark:text-zinc-600" />
            <Bell size={16} className="text-slate-400 dark:text-zinc-600" />
          </div>
        </header>

        <div className="relative z-10 flex-1 overflow-y-auto p-6 lg:p-10 scrollbar-hide">
          <motion.div
            className="mx-auto max-w-[1480px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <section className="mb-9">
              <p className="mb-3 text-[12px] font-black tracking-[0.18em] text-slate-400 dark:text-zinc-600">CONFIGURATION · TODAY</p>
              <div className="space-y-1">
                <h1 className="text-[30px] font-black tracking-tight text-slate-950 dark:text-zinc-50">基础信息配置</h1>
                <p className="text-[26px] font-black tracking-tight text-slate-400 dark:text-zinc-600">
                  今天有 <span className="text-blue-500 dark:text-lime-300">2 件事值得你看看。</span>
                </p>
              </div>
              <p className="mt-3 max-w-[70ch] text-[15px] leading-7 text-slate-600 dark:text-zinc-500">
                以下为必要的初始化配置，全部完成后用户端方可正常使用；更多高级配置可随时前往对应功能页调整。
              </p>
            </section>

            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 space-y-5 xl:col-span-8">
                <div className="relative overflow-hidden rounded-lg border border-blue-100 bg-white/90 p-4 dark:border-lime-300/15 dark:bg-[#0d0e13]/92">
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-blue-400/36 via-sky-300/18 to-transparent dark:from-lime-300/24 dark:via-sky-300/10" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-sky-400 via-blue-500 to-lime-300" />
                  <div className="pointer-events-none absolute right-4 top-4 h-5 w-1.5 rounded-full bg-blue-400 dark:bg-lime-300" />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Sparkles size={16} className="text-blue-500 dark:text-lime-300" />
                      <p className="text-[15px] font-black text-slate-900 dark:text-zinc-100">
                        检查基础配置是否已经满足用户端上线条件
                      </p>
                    </div>
                    <span className="rounded-md bg-blue-50 px-2 py-1 text-[12px] font-bold text-blue-600 dark:bg-lime-300/10 dark:text-lime-300">
                      可直接追问
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['检查品牌发布范围', '核对默认配额', '查看模型可用性', '同步企业用户'].map((item) => (
                      <button
                        key={item}
                        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-slate-500 transition-colors hover:border-blue-200 hover:text-blue-600 dark:border-zinc-800 dark:bg-black/20 dark:text-zinc-500 dark:hover:border-lime-300/30 dark:hover:text-lime-300"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(154px,1fr))]">
                  {metricCards.map((metric) => (
                    <MetricCard key={metric.eyebrow} metric={metric} />
                  ))}
                </div>

                <ProductReadinessPanel />

                {setupCards.map((card) => (
                  <ConsoleCard key={card.title} title={card.title} status={card.status}>
                    <div className="px-5 pt-4">
                      <p className="text-[14px] font-semibold text-slate-500 dark:text-zinc-500">{card.desc}</p>
                      <p className="mt-2 text-[12px] text-slate-400 dark:text-zinc-600">{card.meta}</p>
                    </div>
                    <SetupCardBody type={card.body} />
                  </ConsoleCard>
                ))}
              </div>

              <aside className="col-span-12 space-y-5 xl:col-span-4">
                <ConsoleCard title="平台基础信息">
                  <div className="space-y-4 p-5">
                    {[
                      { icon: MapPin, label: '所在区域', value: '华东地区（南京）' },
                      { icon: Cloud, label: '域名', value: 'https://nmyy3n7z.tcaisite.com' },
                      { icon: Database, label: '关联腾讯云账号', value: '3205597606' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-4">
                        <div className="grid h-11 w-11 place-items-center rounded-md bg-blue-50 text-blue-600 dark:bg-lime-300/10 dark:text-lime-300">
                          <item.icon size={18} />
                        </div>
                        <div>
                          <p className="text-[14px] font-black text-slate-900 dark:text-zinc-100">{item.value}</p>
                          <p className="mt-1 text-[12px] font-semibold text-slate-500 dark:text-zinc-500">{item.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ConsoleCard>

                <ConsoleCard title="API 文档">
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-4">
                      <div className="grid h-11 w-11 place-items-center rounded-md bg-blue-50 text-blue-600 dark:bg-lime-300/10 dark:text-lime-300">
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <p className="text-[15px] font-black text-slate-900 dark:text-zinc-100">开放接口与调用示例</p>
                        <p className="mt-1 text-[12px] text-slate-500 dark:text-zinc-500">模型、通道、Agent 生命周期 API</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-400 dark:text-zinc-600" />
                  </div>
                </ConsoleCard>

                <ConsoleCard title="产品动态">
                  <div className="space-y-6 p-5">
                    {activityItems.map((item) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-blue-600 dark:border-zinc-800 dark:bg-black/20 dark:text-lime-300">
                            <Boxes size={16} />
                          </div>
                          <div className="mt-2 h-full w-px bg-slate-200 dark:bg-zinc-800" />
                        </div>
                        <div className="pb-1">
                          <span className="rounded-full bg-blue-100 px-2 py-1 text-[11px] font-black text-blue-600 dark:bg-lime-300/10 dark:text-lime-300">
                            {item.tag}
                          </span>
                          <h4 className="mt-3 text-[14px] font-black leading-5 text-slate-900 dark:text-zinc-100">{item.title}</h4>
                          <p className="mt-2 text-[12px] leading-5 text-slate-500 dark:text-zinc-500">{item.desc}</p>
                          <p className="mt-2 text-[12px] font-semibold text-slate-400 dark:text-zinc-600">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ConsoleCard>

                <div className="w-full min-w-0 rounded-lg border border-slate-200 bg-white/90 p-5 dark:border-zinc-800 dark:bg-[#0d0e13]/92">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-[13px] font-black text-slate-500 dark:text-zinc-500">Token 监控</p>
                    <span className="text-[12px] font-black text-emerald-600 dark:text-lime-300">live</span>
                  </div>
                  <div className="w-full min-w-0 rounded-md border border-slate-100 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-black/15">
                    <MiniLineChart
                      id="side-token"
                      path="M6 64 C20 59 29 63 42 55 C57 46 67 51 82 42 C99 31 109 39 126 30 C144 20 153 30 170 17"
                      endY={17}
                    />
                  </div>
                  <div className="mt-4 flex justify-between text-[11px] font-semibold text-slate-400 dark:text-zinc-600">
                    <span>过去 24 小时</span>
                    <span>峰值 184,307</span>
                  </div>
                </div>
              </aside>
            </div>
          </motion.div>
        </div>
      </main>

      <style>{`
        .grid-surface {
          background-image:
            linear-gradient(to right, rgba(59, 130, 246, 0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.05) 1px, transparent 1px);
          background-size: 56px 56px;
        }

        .dark .grid-surface {
          background-image:
            linear-gradient(to right, rgba(190, 242, 100, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(190, 242, 100, 0.035) 1px, transparent 1px);
        }

        ::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: #94a3b8;
          border-radius: 10px;
        }

        .dark ::-webkit-scrollbar-thumb {
          background: #3f3f46;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}

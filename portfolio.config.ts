import type { IconType } from 'react-icons';
import {
  VscAccount,
  VscCode,
  VscGithubAlt,
  VscFiles,
  VscMail,
  VscSettings,
  VscVscode,
} from 'react-icons/vsc';
import {
  SiArduino,
  SiCplusplus,
  SiEspressif,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiNextdotjs,
  SiPython,
  SiRos,
  SiTypescript,
} from 'react-icons/si';

import { Project } from '@/types';

export const profile = {
  name: 'Jeryco Fabriant',
  role: 'Software Engineering & Embedded Systems Developer',
  currentPosition: '7th Kibo-RPC Participant & Independent Developer',
  location: 'Lumajang, East Java, Indonesia',
  siteUrl: 'https://jerycode.my.id',
  ogImage: 'https://avatars.githubusercontent.com/u/Briant242',
  repository: 'https://github.com/Briant242/vscode-portfolio',
  metaDescription:
    'Jeryco Fabriant is a software engineering aspirant and developer building backend systems, robotics simulations, and ESP32 hardware prototypes.',
  ogDescription:
    'Developer portfolio of Jeryco Fabriant — Backend Infrastructure, Python, C++/Arduino, and ROS 2.',
  keywords: [
    'jeryco fabriant',
    'jerycode',
    'briant242',
    'software engineering portfolio',
    'embedded systems developer',
    'esp32 mot play',
    'kibo-rpc',
    'ros2 developer',
  ],
  intro:
    'I build reliable backend infrastructure, robotics logic, and ESP32 embedded devices. Focused on Python, C++/Arduino, ROS 2, and clean Linux workflows.',
  bio: [
    "I'm a Grade 12 student and developer based in Lumajang, East Java, preparing to pursue a Bachelor's degree in Software Engineering (09.03.04) with a focus on backend infrastructure and large-scale data processing systems.",
    'My technical work spans Python programming, C++ firmware for ESP32/Arduino hardware prototypes, and robotics simulation using ROS 2 as part of the 7th Kibo Robot Programming Challenge (JAXA & NASA).',
  ],
  beyondCode:
    'Outside of coding and soldering circuits, I train in weightlifting and wrestling, practice daily spoken English shadowing, and run experiments on Lubuntu Linux.',
};

export interface Social {
  id: string;
  handle: string;
  href: string;
}

export const socials: Social[] = [
  {
    id: 'website',
    handle: 'jerycode.my.id',
    href: 'https://jerycode.my.id',
  },
  {
    id: 'github',
    handle: 'Briant242',
    href: 'https://github.com/Briant242',
  },
  {
    id: 'email',
    handle: 'contact@jerycode.my.id',
    href: 'mailto:contact@jerycode.my.id',
  },
];

export const getSocial = (id: string) => socials.find(s => s.id === id);

export interface Experience {
  role: string;
  company?: string;
  period: string;
  highlights?: string[];
  description?: string;
}

export const experience: Experience[] = [
  {
    role: 'Team Member — Program Logic & Technical Translation',
    company: '7th Kibo Robot Programming Challenge (JAXA & NASA)',
    period: 'Nov 2026 – Present',
    highlights: [
      'Developing autonomous flight and task execution logic for Astrobee simulation',
      'Translating and structuring technical documentation for team workflows',
      'Collaborating on ROS 2 and Python algorithmic problem-solving',
    ],
  },
  {
    role: 'Creator & Firmware Developer',
    company: 'Mot Play (ESP32 Desktop Companion)',
    period: '2026',
    highlights: [
      'Engineered animated eye expression states and OLED display rendering in C++',
      'Built GitHub-hosted Over-The-Air (OTA) firmware updates up to v1.4.1',
      'Integrated OpenWeather API, SD card audio playback, and a web remote interface',
    ],
  },
];

export interface Extension {
  id: string;
  name: string;
  publisher: string;
  category: string;
  icon: IconType;
  color: string;
  description: string;
  details?: string;
  experience?: string;
}

export const extensions: Extension[] = [
  {
    id: 'python',
    name: 'Python',
    publisher: 'Python Software Foundation',
    category: 'Languages',
    icon: SiPython,
    color: '#3776ab',
    description: 'Primary language for backend logic, OOP, and ROS 2 nodes.',
    details:
      'Used across algorithmic problem solving, CS50P coursework, automation scripts, and ROS 2 rclpy robotics nodes.',
    experience: 'Active',
  },
  {
    id: 'cpp',
    name: 'C++ / Arduino',
    publisher: 'ISO / Arduino',
    category: 'Languages',
    icon: SiCplusplus,
    color: '#00599c',
    description: 'Embedded firmware and hardware control for microcontrollers.',
    details:
      'Writing memory-conscious firmware for ESP32 and Arduino boards with sensors, audio modules, and displays.',
    experience: 'Active',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    publisher: 'Ecma International',
    category: 'Languages',
    icon: SiJavascript,
    color: '#f7df1e',
    description: 'Interactive web interfaces and browser-based tools.',
    experience: 'Active',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    publisher: 'Microsoft',
    category: 'Languages',
    icon: SiTypescript,
    color: '#3178c6',
    description: 'Type-safe frontend and full-stack web applications.',
    experience: 'Active',
  },
  {
    id: 'html-css',
    name: 'HTML/CSS',
    publisher: 'W3C',
    category: 'Frontend',
    icon: SiHtml5,
    color: '#e34f26',
    description: 'Clean, minimalist Swiss-inspired web layouts.',
    experience: 'Active',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    publisher: 'Vercel',
    category: 'Frontend',
    icon: SiNextdotjs,
    color: '#ffffff',
    description: 'Static-exported web portfolios and modern React apps.',
    experience: 'Active',
  },
  {
    id: 'ros2',
    name: 'ROS 2',
    publisher: 'Open Robotics',
    category: 'Robotics & Embedded',
    icon: SiRos,
    color: '#22314e',
    description: 'Robot simulation, node communication, and Astrobee logic.',
    experience: 'Active',
  },
  {
    id: 'esp32',
    name: 'ESP32 / Espressif',
    publisher: 'Espressif Systems',
    category: 'Robotics & Embedded',
    icon: SiEspressif,
    color: '#e7352c',
    description: 'Wi-Fi connected devices, OTA updates, and web remotes.',
    experience: 'Active',
  },
  {
    id: 'arduino',
    name: 'Arduino',
    publisher: 'Arduino AG',
    category: 'Robotics & Embedded',
    icon: SiArduino,
    color: '#00979d',
    description: 'Rapid prototyping with ultrasonic, RFID, OLED, and audio modules.',
    experience: 'Active',
  },
  {
    id: 'linux',
    name: 'Linux (Lubuntu)',
    publisher: 'Ubuntu / LXQt',
    category: 'Tools',
    icon: SiLinux,
    color: '#fcc624',
    description: 'Daily OS environment, shell scripting, and terminal workflows.',
    experience: 'Active',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    publisher: 'Software Freedom Conservancy',
    category: 'Tools',
    icon: SiGit,
    color: '#f05032',
    description: 'Version control, GitHub Actions CI/CD, and Pages deployment.',
    experience: 'Active',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    publisher: 'Microsoft',
    category: 'Tools',
    icon: VscVscode,
    color: '#0098ff',
    description: 'Primary code editor and Markdown knowledge base.',
    experience: 'Active',
  },
];

export const getExtension = (id: string) => extensions.find(e => e.id === id);

export const skills = extensions.reduce<Record<string, string[]>>(
  (groups, { category, name }) => {
    (groups[category] ??= []).push(name);
    return groups;
  },
  {}
);

export const writing: { name: string; href: string }[] = [];

export const projects: Project[] = [
  {
    title: 'Mot Play',
    description:
      'ESP32 desktop companion with animated eye expressions, GitHub OTA updates (v1.4.1), OpenWeather API, SD card audio, and web remote customization.',
    logo: '/logos/vsc.svg',
    link: 'https://github.com/Briant242/mot-play',
    slug: 'mot-play',
  },
  {
    title: '7th Kibo-RPC Simulation',
    description:
      'Autonomous robotics program logic and technical documentation for the JAXA & NASA Kibo Robot Programming Challenge.',
    logo: '/logos/js_icon.svg',
    link: 'https://github.com/Briant242',
    slug: 'kibo-rpc',
  },
  {
    title: 'Developer Portfolio (jerycode.my.id)',
    description:
      'VS Code-themed personal developer portfolio statically exported with Next.js and deployed via GitHub Actions.',
    logo: '/logos/react_icon.svg',
    link: 'https://github.com/Briant242/vscode-portfolio',
    slug: 'vscode-portfolio',
  },
  {
    title: 'Study Tracker Web App',
    description:
      'Companion web application for tracking daily study blocks, active recall logs, and exam preparation metrics.',
    logo: '/logos/json_icon.svg',
    link: 'https://jerycode.my.id',
    slug: 'study-tracker',
  },
];

export interface Route {
  path: string;
  label: string;
  icon: IconType;
  activityBar?: 'top' | 'bottom';
  shortcut?: string;
  file?: {
    name: string;
    icon: string;
  };
}

export const routes: Route[] = [
  {
    path: '/',
    label: 'Home',
    icon: VscFiles,
    activityBar: 'top',
    shortcut: 'h',
    file: { name: 'home.tsx', icon: '/logos/react_icon.svg' },
  },
  {
    path: '/about',
    label: 'About',
    icon: VscAccount,
    activityBar: 'bottom',
    shortcut: 'a',
    file: { name: 'about.html', icon: '/logos/html_icon.svg' },
  },
  {
    path: '/contact',
    label: 'Contact',
    icon: VscMail,
    activityBar: 'top',
    shortcut: 'c',
    file: { name: 'contact.css', icon: '/logos/css_icon.svg' },
  },
  {
    path: '/projects',
    label: 'Projects',
    icon: VscCode,
    activityBar: 'top',
    shortcut: 'p',
    file: { name: 'projects.js', icon: '/logos/js_icon.svg' },
  },
  {
    path: '/github',
    label: 'GitHub',
    icon: VscGithubAlt,
    activityBar: 'top',
    shortcut: 'g',
    file: { name: 'github.md', icon: '/logos/markdown_icon.svg' },
  },
  {
    path: '/settings',
    label: 'Settings',
    icon: VscSettings,
    activityBar: 'bottom',
    shortcut: 's',
  },
];

export const fileRoutes = routes.filter(
  (route): route is Route & { file: NonNullable<Route['file']> } =>
    route.file !== undefined
);
import type { PublicationType } from '@/types/publication';

export interface LocaleMessages {
  common: {
    copyToClipboard: string;
  };
  navigation: {
    openMainMenu: string;
  };
  theme: {
    system: string;
    light: string;
    dark: string;
    currentTheme: string;
    cycleTheme: string;
  };
  profile: {
    /** What clicking the bear does, for screen readers, and what it answers. */
    sayHi: string;
    hi: string;
  };
  home: {
    about: string;
    news: string;
    selectedPublications: string;
    selectedProjects: string;
    viewAll: string;
  };
  projects: {
    repository: string;
    stars: string;
    noResults: string;
  };
  publications: {
    searchPlaceholder: string;
    /** Publication types to filter by; one without a word here shows its own name. */
    types: Partial<Record<PublicationType, string>>;
    noResults: string;
    abstract: string;
    bibtex: string;
    code: string;
  };
  notFound: {
    /** Words between asterisks get a crayon stroke. */
    headline: string;
    home: string;
  };
  footer: {
    lastUpdated: string;
    builtWithPrism: string;
  };
}

const en: LocaleMessages = {
  common: {
    copyToClipboard: 'Copy to clipboard',
  },
  navigation: {
    openMainMenu: 'Open main menu',
  },
  theme: {
    system: 'System',
    light: 'Light',
    dark: 'Dark',
    currentTheme: 'Current theme',
    cycleTheme: 'Click to cycle theme',
  },
  profile: {
    sayHi: 'Say hi to the bear',
    hi: 'Hi there!',
  },
  home: {
    about: 'About',
    news: 'News',
    selectedPublications: 'Selected Publications',
    selectedProjects: 'Selected Projects',
    viewAll: 'View All',
  },
  projects: {
    repository: 'Repository',
    stars: 'Stars',
    noResults: 'No projects yet.',
  },
  publications: {
    searchPlaceholder: 'Search publications...',
    types: { journal: 'Journal', conference: 'Conference' },
    noResults: 'Nothing here by that name.',
    abstract: 'Abstract',
    bibtex: 'BibTeX',
    code: 'Code',
  },
  notFound: {
    headline: 'There is nothing to *see* here.',
    home: 'Back to the homepage',
  },
  footer: {
    lastUpdated: 'Last updated',
    builtWithPrism: 'Built with PRISM',
  },
};

const zh: LocaleMessages = {
  common: {
    copyToClipboard: '复制到剪贴板',
  },
  navigation: {
    openMainMenu: '打开主菜单',
  },
  theme: {
    system: '跟随系统',
    light: '浅色',
    dark: '深色',
    currentTheme: '当前主题',
    cycleTheme: '点击切换主题',
  },
  profile: {
    sayHi: '和小熊打个招呼',
    hi: '你好呀！',
  },
  home: {
    about: '关于我',
    news: '动态',
    selectedPublications: '精选论文',
    selectedProjects: '精选开源项目',
    viewAll: '查看全部',
  },
  projects: {
    repository: '仓库',
    stars: 'Star',
    noResults: '暂无开源项目。',
  },
  publications: {
    searchPlaceholder: '搜索论文...',
    types: { journal: '期刊', conference: '会议' },
    noResults: '没有找到这样的论文。',
    abstract: '摘要',
    bibtex: 'BibTeX',
    code: '代码',
  },
  notFound: {
    headline: '这里什么也*看不见*。',
    home: '回到首页',
  },
  footer: {
    lastUpdated: '最近更新',
    builtWithPrism: '由 PRISM 构建',
  },
};

export const messages: Record<string, LocaleMessages> = {
  en,
  zh,
};

export function getMessages(locale: string): LocaleMessages {
  return messages[locale] || en;
}

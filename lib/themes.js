const THEMES = [
  {
    name: 'Canary',
    style: {
      '--page-bg': '#f7d66b',
      '--page-bg-soft': '#fff5cf',
      '--page-card': '#fffdf5',
      '--page-ink': '#2a2418',
      '--page-accent': '#c7791f',
      '--page-line': 'rgba(42, 36, 24, 0.12)'
    }
  },
  {
    name: 'Peach',
    style: {
      '--page-bg': '#f6b38f',
      '--page-bg-soft': '#ffe3d7',
      '--page-card': '#fff8f4',
      '--page-ink': '#311f19',
      '--page-accent': '#c75a2c',
      '--page-line': 'rgba(49, 31, 25, 0.12)'
    }
  },
  {
    name: 'Mint',
    style: {
      '--page-bg': '#92d6ba',
      '--page-bg-soft': '#dff5ea',
      '--page-card': '#f8fffb',
      '--page-ink': '#183126',
      '--page-accent': '#26775d',
      '--page-line': 'rgba(24, 49, 38, 0.12)'
    }
  },
  {
    name: 'Sky',
    style: {
      '--page-bg': '#8ec6ec',
      '--page-bg-soft': '#dff1ff',
      '--page-card': '#f7fcff',
      '--page-ink': '#142d3c',
      '--page-accent': '#2d79a8',
      '--page-line': 'rgba(20, 45, 60, 0.12)'
    }
  },
  {
    name: 'Melon',
    style: {
      '--page-bg': '#f59a8f',
      '--page-bg-soft': '#ffe0dc',
      '--page-card': '#fff7f6',
      '--page-ink': '#331f20',
      '--page-accent': '#b34947',
      '--page-line': 'rgba(51, 31, 32, 0.12)'
    }
  },
  {
    name: 'Butter',
    style: {
      '--page-bg': '#f2d68d',
      '--page-bg-soft': '#fff0c8',
      '--page-card': '#fffaf0',
      '--page-ink': '#2f2718',
      '--page-accent': '#a87316',
      '--page-line': 'rgba(47, 39, 24, 0.12)'
    }
  },
  {
    name: 'Seafoam',
    style: {
      '--page-bg': '#84d1c4',
      '--page-bg-soft': '#ddfaf4',
      '--page-card': '#f7fffd',
      '--page-ink': '#17332f',
      '--page-accent': '#1e7f74',
      '--page-line': 'rgba(23, 51, 47, 0.12)'
    }
  },
  {
    name: 'Paper Blue',
    style: {
      '--page-bg': '#a8c7ff',
      '--page-bg-soft': '#e2ecff',
      '--page-card': '#f8fbff',
      '--page-ink': '#1c2b4d',
      '--page-accent': '#476fc7',
      '--page-line': 'rgba(28, 43, 77, 0.12)'
    }
  }
];

export function getThemeForStep(step) {
  return THEMES[((step % THEMES.length) + THEMES.length) % THEMES.length];
}

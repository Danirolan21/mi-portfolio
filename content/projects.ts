export const projectLinks = {
  myVirtualAcademy: {
    demo: 'https://myvirtualacademy.danirolan.com',
    code: 'https://github.com/Danirolan21/myvirtualacademy-fullstack',
  },
  gigManager: { code: 'https://github.com/Danirolan21/GigManager' },
} as const

export const projectStack = {
  myVirtualAcademy: [
    'Vue 3',
    'TypeScript',
    'Pinia',
    'ASP.NET Core 9',
    'Entity Framework Core',
    'Azure SQL',
    'xUnit',
    'GitHub Actions',
  ],
  gigManager: ['C#', '.NET 10', 'WPF', 'xUnit', 'GitHub Actions'],
  ahorrosApp: ['React', 'TypeScript', 'Vite', 'Supabase', 'Cloudflare Workers', 'Vitest'],
} as const

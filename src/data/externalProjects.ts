export interface ExternalProject {
  name: string;
  description: string;
  url: string;
  repo?: string;
  tags: string[];
  featured?: boolean;
}

export const externalProjects: ExternalProject[] = [
  // Add your externally hosted projects here. Example:
  // {
  //   name: 'My App',
  //   description: 'A full-stack app that does X.',
  //   url: 'https://myapp.example.com',
  //   repo: 'https://github.com/Marcushio/myapp',
  //   tags: ['React', 'Node.js'],
  //   featured: true,
  // },
];

import path from 'node:path';

const FOLDERS = ['api', 'components', 'layouts', 'pages', 'router', 'types'];

export const aliases = Object.fromEntries(
  FOLDERS.map((folder) => [folder, path.resolve(import.meta.dirname, 'src', folder)])
);

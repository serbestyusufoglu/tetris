import { readFile } from 'node:fs/promises';
import path from 'node:path';
import TetrisShowcase from '@/components/TetrisShowcase';

export default async function HomePage() {
  const filePath = path.join(process.cwd(), 'public', 'tetris.html');
  const htmlCode = await readFile(filePath, 'utf8');

  return <TetrisShowcase htmlCode={htmlCode} />;
}

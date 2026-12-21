import { repos } from '../../prerender/repos';

export type Run = (command: string) => void;

export const COMMANDS: [name: string, text: string][] = [
  ['help', 'show this list'],
  ['about', 'what I do, experience, Kaggle, competitions'],
  ['now', 'what I am doing right now'],
  ['work', 'main projects'],
  ['projects', `all public repositories (${repos.length})`],
  ['record', 'wins and results'],
  ['timeline', 'where I have been'],
  ['writing', 'notes; read <id> opens one'],
  ['skills', 'tools I have shipped with'],
  ['contact', 'email and profiles'],
  ['resume', 'open the PDF'],
  ['ask <question>', 'ask the AI about me'],
  ['gui', 'back to the windows view'],
  ['clear', 'clear the screen'],
];


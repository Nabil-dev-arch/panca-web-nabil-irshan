const BLOCKED_WORDS = [
  'anjing',
  'anyink',
  'anjir',
  'ajg',
  'bangsat',
  'bgst',
  'babi',
  'kontol',
  'kntl',
  'memek',
  'mmk',
  'pantek',
  'pntk',
  'tolol',
  'goblok',
  'goblog',
  'bajingan',
  'jancok',
  'jancuk',
  'asu',
  'ngentot',
  'ngentod',
  'pepek',
  'puki',
  'kimak',
  'tai',
  'bego',
  'kampret',
  'lonte',
  'pelacur',
  'fuck',
  'shit',
  'bitch',
  'asshole',
  'bastard',
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/[^a-z\s]/g, ' ');
}

export function containsProfanity(text: string): boolean {
  const normalized = normalizeText(text);
  const words = normalized.split(/\s+/).filter(Boolean);
  for (const w of words) {
    if (BLOCKED_WORDS.includes(w)) return true;
  }
  const compact = words.join('');
  return BLOCKED_WORDS.some(
    (bad) => bad.length >= 5 && compact.includes(bad)
  );
}

export const channels = [
  ['PB0', 'A', 'green'], ['PB1', 'A', 'yellow'], ['PB2', 'A', 'red'],
  ['PB4', 'B', 'green'], ['PB5', 'B', 'yellow'], ['PB6', 'B', 'red'],
];

export const labels = { green: 'سبز', yellow: 'زرد', red: 'قرمز', off: 'خاموش' };
export const colors = { green: '#16804b', yellow: '#ffcc35', red: '#eb492e', off: '#332e28' };
export const phases = [
  { start: 0, end: 10, a: 'green', b: 'red' },
  { start: 10, end: 12, a: 'blink', b: 'red' },
  { start: 12, end: 15, a: 'yellow', b: 'red' },
  { start: 15, end: 25, a: 'red', b: 'green' },
  { start: 25, end: 27, a: 'red', b: 'blink' },
  { start: 27, end: 30, a: 'red', b: 'yellow' },
];
export const duration = phases.at(-1).end;

export function signalAt(time) {
  const phase = phases.find(({end}) => time < end) ?? phases.at(-1);
  const blink = Math.floor((time - phase.start) * 2) % 2 ? 'green' : 'off';
  return [phase.a, phase.b].map(color => color === 'blink' ? blink : color);
}

import source from './seven-segment.bas?raw';

export const letters = [...source.matchAll(/^([HELP])\s*=\s*&B([01]{8})$/gim)].map(([, label, bits]) => ({
  label, bits, mask: Number.parseInt(bits, 2),
}));
export const enables = [...source.matchAll(/^Reset Portb\.(\d)$/gim)].map(([, bit]) => 'PB' + bit);
const waits = [...source.matchAll(/^Waitms\s+(\d+)$/gim)].map(([, ms]) => Number(ms));
export const slotMs = waits[0];
export const scans = Number(source.match(/For A = 1 To (\d+)/i)[1]);
const blankMs = 1000 * Number(source.match(/^Wait (\d+)$/im)[1]);
export const scanMs = waits.reduce((sum, ms) => sum + ms, 0);
export const displayMs = scans * scanMs;
export const cycleMs = displayMs + blankMs;
export const activeDigit = ms => ms < displayMs ? Math.floor(ms % scanMs / slotMs) : -1;

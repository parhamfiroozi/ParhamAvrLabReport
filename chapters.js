import FlashingLed from './FlashingLed.jsx';
import LedSteps from './LedSteps.jsx';
import TrafficLight from './TrafficLight.jsx';
import SevenSegment from './SevenSegment.jsx';
import RotarySwitch from './RotarySwitch.jsx';
import KeyMatrix from './KeyMatrix.jsx';
import Interrupt from './Interrupt.jsx';
import CharacterLcd from './CharacterLcd.jsx';
import TimerLcd from './TimerLcd.jsx';

const available = {
  1: { title: 'هشت چراغ چشمک‌زن', Component: FlashingLed },
  2: { title: 'هشت چراغ، دو کلید', Component: LedSteps },
  3: { title: 'چراغ راهنمایی', Component: TrafficLight },
  4: { title: 'نمایش HELP روی سون‌سگمنت', Component: SevenSegment },
  5: { title: 'کلید چرخشی', Component: RotarySwitch },
  6: { title: 'صفحه‌کلید ماتریسی', Component: KeyMatrix },
  7: { title: 'وقفهٔ خارجی', Component: Interrupt },
  8: { title: 'نمایشگر LCD ۱۶×۲', Component: CharacterLcd },
  9: { title: 'ثانیه‌شمار تایمر ۱', Component: TimerLcd },
};
export const chapters = Array.from({ length: 13 }, (_, index) => {
  const number = index + 1;
  return { number, ...available[number] };
});
export const chapterId = number => 'experiment-' + number;
export const serial = number => String(number).padStart(2, '0');

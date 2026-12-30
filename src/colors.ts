function parts(color: string) {
  return [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));
}

// 0 = first color, 1 = second color
export function mix(first: string, second: string, amount: number) {
  const a = parts(first);
  const b = parts(second);
  const result = a.map((value, i) => Math.round(value + (b[i] - value) * amount));
  return '#' + result.map((value) => value.toString(16).padStart(2, '0')).join('');
}

function light(color: string) {
  const [r, g, b] = parts(color).map((value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// contrast
// 1  = u can see nothing (not the phone)
// 21 = u can see everything (hehe movie)
export function contrast(first: string, second: string) {
  const a = light(first) + 0.05;
  const b = light(second) + 0.05;
  return a > b ? a / b : b / a;
}

export type Colors = {
  background: string;
  text: string;
  muted: string; // text that is not rly important
  card: string;
  press: string;
};

export function makeColors(background: string, text: string): Colors {
  return {
    background: background,
    text: text,
    muted: mix(background, text, 0.72),
    card: mix(background, text, 0.07),
    press: mix(background, text, 0.16),
  };
}

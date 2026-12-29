import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

test('the site is black, white and grey only', () => {
  const styles = readdirSync(__dirname)
    .filter(name => name.endsWith('.scss'))
    .map(name => readFileSync(join(__dirname, name), 'utf8'))
    .join('\n');
  const colours = styles.match(/#[0-9a-f]{3,8}\b/gi) ?? [];
  const isGrey = (hex: string) => /^#(?:([0-9a-f])\1\1|([0-9a-f]{2})\2\2)$/i.test(hex);

  expect(colours.length).toBeGreaterThan(0);
  expect(colours.filter(colour => !isGrey(colour))).toEqual([]);
});

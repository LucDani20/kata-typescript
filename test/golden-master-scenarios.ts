import { Item, GildedRose } from '../app/gilded-rose';

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
  'Conjured Mana Cake',
];

export function scenarios(): string {
  const lines: string[] = [];
  for (const name of NAMES) {
    for (let sellIn = -3; sellIn <= 12; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        const shop = new GildedRose([new Item(name, sellIn, quality)]);
        let line = `${name}|${sellIn}|${quality}`;
        for (let day = 0; day < 3; day++) {
          const [item] = shop.updateQuality();
          line += ` -> ${item.sellIn}/${item.quality}`;
        }
        lines.push(line);
      }
    }
  }
  return lines.join('\n') + '\n';
}

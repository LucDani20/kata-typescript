import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('un objet normal perd 1 de qualité par jour avant la date de vente', () => {
    const gildedRose = new GildedRose([new Item('+5 Dexterity Vest', 10, 20)]);
    const [item] = gildedRose.updateQuality();
    expect(item.quality).toBe(19);
    expect(item.sellIn).toBe(9);
  });
});
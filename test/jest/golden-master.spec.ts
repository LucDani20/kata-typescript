import * as fs from 'fs';
import * as path from 'path';
import { scenarios } from '../golden-master-scenarios';

describe('Golden master', () => {
  it("reproduit la référence générée depuis le code d'origine", () => {
    const reference = path.join(__dirname, '..', 'golden-master.reference.txt');
    if (process.env.GM_RECORD === '1') {
      fs.writeFileSync(reference, scenarios());
    }
    expect(scenarios()).toBe(fs.readFileSync(reference, 'utf8').replace(/\r\n/g, '\n'));
  });
});
const { cpSync, rmSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const output = join(root, 'dist');

rmSync(output, { recursive: true, force: true });
for (const directory of ['nodes', 'credentials']) {
  cpSync(join(root, directory), join(output, directory), { recursive: true });
}

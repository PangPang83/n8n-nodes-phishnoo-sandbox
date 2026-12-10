const { cpSync, rmSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const output = join(root, 'dist');

rmSync(output, { recursive: true, force: true });
cpSync(join(root, 'nodes'), join(output, 'nodes'), { recursive: true });

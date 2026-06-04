#!/usr/bin/env node

const { generateTree } = require('../src/index');
const path = require('path');

const args = process.argv.slice(2);
const options = {
  depth: null,
  ignore: [],
  sizes: false,
  icons: true
};

let targetPath = process.cwd();

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  
  if (arg === '--help' || arg === '-h') {
    console.log(`
Markdown Tree Generator - Generate beautiful directory trees in Markdown

Usage:
  mdtree [path] [options]

Options:
  --depth <n>           Maximum depth to traverse
  --ignore <patterns>   Comma-separated patterns to ignore
  --sizes               Show file sizes
  --no-icons            Disable emoji icons
  --help, -h            Show this help message

Examples:
  mdtree
  mdtree ./src --depth 3
  mdtree --ignore "node_modules,*.log" --sizes
  mdtree > STRUCTURE.md
`);
    process.exit(0);
  } else if (arg === '--depth') {
    options.depth = parseInt(args[++i], 10);
  } else if (arg === '--ignore') {
    options.ignore = args[++i].split(',').map(p => p.trim());
  } else if (arg === '--sizes') {
    options.sizes = true;
  } else if (arg === '--no-icons') {
    options.icons = false;
  } else if (!arg.startsWith('--')) {
    targetPath = path.resolve(arg);
  }
}

try {
  const tree = generateTree(targetPath, options);
  console.log(tree);
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}

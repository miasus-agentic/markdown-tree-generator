const { generateTree } = require('../src/index');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Create a temporary test directory structure
const testDir = path.join(os.tmpdir(), 'mdtree-test-' + Date.now());

function setup() {
  fs.mkdirSync(testDir);
  fs.mkdirSync(path.join(testDir, 'src'));
  fs.mkdirSync(path.join(testDir, 'src', 'components'));
  fs.mkdirSync(path.join(testDir, 'tests'));
  
  fs.writeFileSync(path.join(testDir, 'README.md'), '# Test Project');
  fs.writeFileSync(path.join(testDir, 'package.json'), '{}');
  fs.writeFileSync(path.join(testDir, 'src', 'index.js'), 'console.log("hello");');
  fs.writeFileSync(path.join(testDir, 'src', 'components', 'Header.jsx'), '<div>Header</div>');
  fs.writeFileSync(path.join(testDir, 'tests', 'test.js'), 'test();');
}

function cleanup() {
  fs.rmSync(testDir, { recursive: true, force: true });
}

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (error) {
    console.error(`✗ ${name}`);
    console.error(`  ${error.message}`);
    process.exitCode = 1;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

// Run tests
console.log('Running Markdown Tree Generator Tests...\n');

setup();

test('generates tree for directory', () => {
  const tree = generateTree(testDir, { icons: false });
  assert(tree.includes('src'), 'Should include src directory');
  assert(tree.includes('tests'), 'Should include tests directory');
  assert(tree.includes('README.md'), 'Should include README.md');
});

test('respects depth option', () => {
  const tree = generateTree(testDir, { depth: 1, icons: false });
  assert(tree.includes('src'), 'Should include top-level directories');
  assert(!tree.includes('Header.jsx'), 'Should not include nested files beyond depth');
});

test('respects ignore patterns', () => {
  const tree = generateTree(testDir, { ignore: ['tests'], icons: false });
  assert(tree.includes('src'), 'Should include src');
  assert(!tree.includes('tests'), 'Should not include ignored directory');
});

test('includes file sizes when requested', () => {
  const tree = generateTree(testDir, { sizes: true, icons: false });
  assert(tree.includes('B') || tree.includes('KB'), 'Should include size units');
});

test('shows summary statistics', () => {
  const tree = generateTree(testDir);
  assert(tree.includes('directories'), 'Should include directory count');
  assert(tree.includes('files'), 'Should include file count');
});

cleanup();

console.log('\nAll tests completed!');

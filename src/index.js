const fs = require('fs');
const path = require('path');

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function shouldIgnore(name, ignorPatterns) {
  return ignorPatterns.some(pattern => {
    if (pattern.includes('*')) {
      const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
      return regex.test(name);
    }
    return name === pattern;
  });
}

function getIcon(isDir, name) {
  if (isDir) return '📂';
  
  const ext = path.extname(name).toLowerCase();
  const iconMap = {
    '.js': '📜',
    '.jsx': '⚛️',
    '.ts': '📘',
    '.tsx': '⚛️',
    '.json': '📋',
    '.md': '📄',
    '.txt': '📄',
    '.css': '🎨',
    '.scss': '🎨',
    '.html': '🌐',
    '.py': '🐍',
    '.go': '🔵',
    '.rs': '⚙️',
    '.yml': '⚙️',
    '.yaml': '⚙️',
    '.xml': '📰',
    '.sql': '🗄️',
    '.sh': '🔧',
    '.env': '🔐'
  };
  
  return iconMap[ext] || '📄';
}

function buildTree(dir, options, depth = 0, prefix = '') {
  const { depth: maxDepth, ignore = [], sizes = false, icons = true } = options;
  
  if (maxDepth !== null && depth > maxDepth) return { lines: [], stats: { files: 0, dirs: 0, size: 0 } };
  
  let entries;
  try {
    entries = fs.readdirSync(dir);
  } catch (error) {
    return { lines: [], stats: { files: 0, dirs: 0, size: 0 } };
  }
  
  entries = entries.filter(name => !shouldIgnore(name, ignore));
  entries.sort((a, b) => {
    const aPath = path.join(dir, a);
    const bPath = path.join(dir, b);
    const aIsDir = fs.statSync(aPath).isDirectory();
    const bIsDir = fs.statSync(bPath).isDirectory();
    
    if (aIsDir && !bIsDir) return -1;
    if (!aIsDir && bIsDir) return 1;
    return a.localeCompare(b);
  });
  
  const lines = [];
  const stats = { files: 0, dirs: 0, size: 0 };
  
  entries.forEach((entry, index) => {
    const isLast = index === entries.length - 1;
    const entryPath = path.join(dir, entry);
    
    let stat;
    try {
      stat = fs.statSync(entryPath);
    } catch {
      return;
    }
    
    const isDir = stat.isDirectory();
    const connector = isLast ? '└── ' : '├── ';
    const icon = icons ? getIcon(isDir, entry) + ' ' : '';
    const sizeStr = sizes && !isDir ? ` (${formatSize(stat.size)})` : '';
    
    lines.push(`${prefix}${connector}${icon}${entry}${sizeStr}`);
    
    if (isDir) {
      stats.dirs++;
      const newPrefix = prefix + (isLast ? '    ' : '│   ');
      const subResult = buildTree(entryPath, options, depth + 1, newPrefix);
      lines.push(...subResult.lines);
      stats.files += subResult.stats.files;
      stats.dirs += subResult.stats.dirs;
      stats.size += subResult.stats.size;
    } else {
      stats.files++;
      stats.size += stat.size;
    }
  });
  
  return { lines, stats };
}

function generateTree(targetPath, options = {}) {
  if (!fs.existsSync(targetPath)) {
    throw new Error(`Path does not exist: ${targetPath}`);
  }
  
  const stat = fs.statSync(targetPath);
  if (!stat.isDirectory()) {
    throw new Error(`Path is not a directory: ${targetPath}`);
  }
  
  const defaultIgnore = ['.git', 'node_modules', '.DS_Store'];
  options.ignore = [...defaultIgnore, ...(options.ignore || [])];
  
  const dirName = path.basename(targetPath);
  const icon = options.icons !== false ? '📦 ' : '';
  
  const result = buildTree(targetPath, options);
  const output = [`${icon}${dirName}`, ...result.lines];
  
  const summary = `\n${result.stats.dirs} directories, ${result.stats.files} files` +
    (options.sizes ? ` (${formatSize(result.stats.size)} total)` : '');
  
  return output.join('\n') + summary;
}

module.exports = { generateTree };

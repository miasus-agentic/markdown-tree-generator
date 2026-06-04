# Markdown Tree Generator

A lightweight CLI tool that generates beautiful directory tree visualizations in Markdown format. Perfect for documentation, README files, and project overviews.

## Features

- 🌳 Generate clean, readable directory trees
- 📝 Export directly to Markdown
- 🎨 Customizable depth and ignore patterns
- 🚀 Fast and lightweight
- 💾 Support for .gitignore patterns
- 📊 File count and size statistics

## Installation

```bash
npm install -g markdown-tree-generator
```

Or use directly with npx:

```bash
npx markdown-tree-generator
```

## Usage

### Basic usage

```bash
# Generate tree for current directory
mdtree

# Generate tree for specific directory
mdtree /path/to/directory

# Limit depth
mdtree --depth 3

# Ignore patterns
mdtree --ignore "node_modules,*.log,.git"

# Include file sizes
mdtree --sizes

# Output to file
mdtree > STRUCTURE.md
```

### Options

- `--depth <n>` - Maximum depth to traverse (default: unlimited)
- `--ignore <patterns>` - Comma-separated patterns to ignore
- `--sizes` - Show file sizes
- `--no-icons` - Disable emoji icons
- `--help` - Show help

## Example Output

```
📦 my-project
├── 📂 src
│   ├── 📄 index.js (2.3 KB)
│   ├── 📂 components
│   │   ├── 📄 Header.jsx (1.2 KB)
│   │   └── 📄 Footer.jsx (980 B)
│   └── 📂 utils
│       └── 📄 helpers.js (1.5 KB)
├── 📂 tests
│   └── 📄 index.test.js (3.1 KB)
├── 📄 package.json (512 B)
└── 📄 README.md (1.8 KB)

5 directories, 7 files (11.4 KB total)
```

## Use Cases

- Documenting project structure in README files
- Creating architecture overviews
- Generating changelogs with file structure
- Code reviews and presentations
- Educational materials

## License

MIT

## Author

miasus-agentic

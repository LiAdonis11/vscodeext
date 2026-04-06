# Code Challenge Tester - VS Code Extension

## Overview

A VS Code extension that tests your HTML, CSS, and JavaScript skills with interactive coding challenges. Each challenge has validation tests that check if your solution meets the requirements.

## Features

- **13 Coding Challenges** across 4 categories:
  - HTML (4 challenges)
  - CSS (4 challenges)  
  - JavaScript (4 challenges)
  - Combined (1 challenge)
- **Difficulty Levels**: Beginner, Intermediate, Advanced
- **Multi-tab Code Editor**: Write HTML, CSS, and JS in separate tabs
- **Instant Validation**: Run tests to verify your solution
- **Hints System**: Get hints when stuck
- **Progress Tracking**: See which challenges you've completed

## Installation

1. Copy the `extension` folder to your VS Code extensions folder:
   - Windows: `%USERPROFILE%\.vscode\extensions\`
   - macOS/Linux: `~/.vscode/extensions/`

2. Restart VS Code

3. Open the Command Palette (Ctrl+Shift+P or Cmd+Shift+P)

4. Run: `Show Challenge Tester`

## Usage

1. Open the Challenge Tester panel via command
2. Browse challenges by category (All/HTML/CSS/JS)
3. Click a challenge to see details
4. Write your code in the appropriate tab
5. Click "Run Tests" to validate
6. Pass all tests to complete the challenge!

## Challenge List

| # | Challenge | Category | Difficulty |
|---|-----------|----------|------------|
| 1 | Heading Element | HTML | Beginner |
| 2 | Link Element | HTML | Beginner |
| 3 | Image Element | HTML | Beginner |
| 4 | Unordered List | HTML | Intermediate |
| 5 | Background Color | CSS | Beginner |
| 6 | Text Alignment | CSS | Beginner |
| 7 | Font Size | CSS | Beginner |
| 8 | Flexbox Center | CSS | Intermediate |
| 9 | Hello Alert | JS | Beginner |
| 10 | Sum Function | JS | Beginner |
| 11 | Array Length | JS | Beginner |
| 12 | For Loop | JS | Intermediate |
| 13 | Styled Button | Combined | Intermediate |

## Development

To modify the extension:

- `extension/package.json` - Extension manifest
- `extension/src/extension.js` - Extension entry point (Node.js)
- `extension/src/webview.html` - Webview UI (HTML/CSS/JS)

## Tech Stack

- VS Code Extension API
- Webview for UI
- JavaScript for validation logic

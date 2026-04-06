# Code Challenge Tester - VS Code Extension

## Project Overview

- **Project Name**: Code Challenge Tester
- **Type**: VS Code Extension (Webview-based)
- **Core Functionality**: An interactive coding challenge tester that presents HTML, CSS, and JS challenges, validates user solutions, and provides instant feedback
- **Target Users**: Web developers learning HTML, CSS, and JavaScript

## UI/UX Specification

### Layout Structure

**Main Panel (Webview)**
- Left sidebar (250px): Challenge list/navigation
- Main content area: Challenge description + code editor
- Bottom panel: Test results/feedback area

### Visual Design

**Color Palette**
- Background: #1e1e2e (dark theme)
- Surface: #313244
- Primary: #89b4fa (blue accent)
- Success: #a6e3a1 (green)
- Error: #f38ba8 (red)
- Warning: #fab387 (orange)
- Text primary: #cdd6f4
- Text secondary: #a6adc8

**Typography**
- Font family: "JetBrains Mono", "Fira Code", monospace
- Headings: 18px bold
- Body: 14px regular
- Code: 13px

**Spacing**
- Padding: 16px standard
- Gap: 12px between elements
- Border radius: 8px

### Components

1. **Challenge Sidebar**
   - Category tabs (HTML, CSS, JS, Combined)
   - Challenge list with difficulty indicators
   - Progress indicator per category

2. **Challenge View**
   - Title and description
   - Expected output preview (screenshot/description)
   - Starter code template
   - "Run Tests" button
   - Hints toggle

3. **Code Editor**
   - Embedded Monaco editor
   - Syntax highlighting
   - Tab support for multiple files (HTML/CSS/JS)

4. **Results Panel**
   - Test case results (pass/fail)
   - Visual diff for failures
   - Score/progress summary

## Functionality Specification

### Core Features

1. **Challenge System**
   - Pre-built challenges for HTML, CSS, JS, and combined
   - Each challenge has: description, starter code, expected output, test criteria
   - Difficulty levels: Beginner, Intermediate, Advanced

2. **Validation Engine**
   - HTML structure validation (DOM elements, attributes)
   - CSS property validation (styles applied correctly)
   - JS functionality validation (code execution, output)
   - Visual comparison for combined challenges

3. **Test Execution**
   - Run user's code in sandboxed iframe
   - Compare against expected output
   - Generate detailed test report

4. **Progress Tracking**
   - Store completed challenges
   - Show completion percentage
   - Persist across sessions

### Challenge Data Structure

```typescript
interface Challenge {
  id: string;
  title: string;
  category: 'html' | 'css' | 'js' | 'combined';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  starterCode: {
    html?: string;
    css?: string;
    js?: string;
  };
  expectedOutput: {
    html?: string;
    css?: string;
    js?: string;
    visual?: string; // description of expected visual
  };
  testCases: TestCase[];
  hints: string[];
}

interface TestCase {
  name: string;
  validate: (userCode: CodeResult) => boolean;
}
```

### User Interactions

1. Browse challenges by category
2. Select challenge to view details
3. Write code in embedded editor
4. Click "Run Tests" to validate
5. View test results and feedback
6. Toggle hints if stuck

### Edge Cases

- Empty code submission: Show warning
- Syntax errors: Display error message
- Timeout: Cancel test after 5 seconds
- Invalid challenge data: Skip gracefully

## Acceptance Criteria

1. Extension activates and shows challenge panel
2. Can browse challenges by category
3. Code editor accepts HTML, CSS, JS input
4. "Run Tests" executes validation
5. Results show pass/fail status
6. Progress persists between sessions
7. At least 10 challenges included (3+ per category)
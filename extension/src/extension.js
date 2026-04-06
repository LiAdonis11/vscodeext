const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

let panel = null;
let globalState = null;

function activate(context) {
  globalState = context.globalState;
  
  const cmd = vscode.commands.registerCommand('challengeTester.showPanel', () => {
    if (panel) {
      panel.reveal();
    } else {
      createPanel(context);
    }
  });
  context.subscriptions.push(cmd);
}

function createPanel(context) {
  panel = vscode.window.createWebviewPanel(
    'challengeTester',
    'Code Challenge Tester',
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      retainContextWhenHidden: true
    }
  );

  const htmlPath = path.join(context.extensionPath, 'src', 'webview.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  
  panel.webview.html = html;

  panel.onDidDispose(() => {
    panel = null;
  });

  panel.webview.onDidReceiveMessage((msg) => {
    if (msg.type === 'getChallenges') {
      const progress = globalState.get('challengeProgress', {});
      panel.webview.postMessage({ type: 'challenges', data: getChallenges(), progress });
    } else if (msg.type === 'runTests') {
      const result = runTests(msg.challengeId, msg.code);
      panel.webview.postMessage({ type: 'testResult', data: result });
    } else if (msg.type === 'saveProgress') {
      const progress = globalState.get('challengeProgress', {});
      Object.assign(progress, msg.progress);
      globalState.update('challengeProgress', progress);
    }
  });
}

function getChallenges() {
  return [
    {
      id: 'html-1',
      title: 'Heading Element',
      category: 'html',
      difficulty: 'beginner',
      description: 'Create an h1 element with the text "Hello World"',
      starterCode: '<!-- Write your code here -->\n',
      expectedOutput: '<h1>Hello World</h1>',
      testCases: [
        { name: 'Has h1 element', check: (d) => d.includes('<h1') && d.includes('</h1>') },
        { name: 'Text is "Hello World"', check: (d) => d.includes('Hello World') }
      ],
      hints: ['Use the <h1> tag for main headings', 'Don\'t forget to close your tags']
    },
    {
      id: 'html-2',
      title: 'Link Element',
      category: 'html',
      difficulty: 'beginner',
      description: 'Create an anchor tag linking to "https://example.com" with text "Click Me"',
      starterCode: '<!-- Write your code here -->\n',
      expectedOutput: '<a href="https://example.com">Click Me</a>',
      testCases: [
        { name: 'Has anchor tag', check: (d) => d.includes('<a') && d.includes('</a>') },
        { name: 'Has correct href', check: (d) => d.includes('href="https://example.com"') },
        { name: 'Has correct text', check: (d) => d.includes('Click Me') }
      ],
      hints: ['Use <a> tag with href attribute', 'The text goes between opening and closing tags']
    },
    {
      id: 'html-3',
      title: 'Image Element',
      category: 'html',
      difficulty: 'beginner',
      description: 'Add an image with source "photo.jpg" and alt text "A photo"',
      starterCode: '<!-- Write your code here -->\n',
      expectedOutput: '<img src="photo.jpg" alt="A photo">',
      testCases: [
        { name: 'Has img tag', check: (d) => d.includes('<img') },
        { name: 'Has src attribute', check: (d) => d.includes('src="photo.jpg"') },
        { name: 'Has alt attribute', check: (d) => d.includes('alt="A photo"') }
      ],
      hints: ['Self-closing tags don\'t need closing </img>', 'Alt describes the image for accessibility']
    },
    {
      id: 'html-4',
      title: 'Unordered List',
      category: 'html',
      difficulty: 'intermediate',
      description: 'Create an unordered list with items: "Item 1", "Item 2", "Item 3"',
      starterCode: '<!-- Write your code here -->\n',
      expectedOutput: '<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n  <li>Item 3</li>\n</ul>',
      testCases: [
        { name: 'Has ul tag', check: (d) => d.includes('<ul>') && d.includes('</ul>') },
        { name: 'Has li tags', check: (d) => d.includes('<li>') && d.includes('</li>') },
        { name: 'Has all items', check: (d) => d.includes('Item 1') && d.includes('Item 2') && d.includes('Item 3') }
      ],
      hints: ['Use <ul> for unordered list', 'Each item goes inside <li> tags']
    },
    {
      id: 'css-1',
      title: 'Background Color',
      category: 'css',
      difficulty: 'beginner',
      description: 'Set the background color of the body to blue (#3498db)',
      starterCode: 'body {\n  \n}',
      expectedOutput: 'body {\n  background-color: #3498db;\n}',
      testCases: [
        { name: 'Has background-color', check: (d) => d.includes('background-color') },
        { name: 'Uses correct color', check: (d) => d.includes('#3498db') || d.includes('rgb') }
      ],
      hints: ['Use background-color property', 'Use hex color #3498db or rgb(52, 152, 219)']
    },
    {
      id: 'css-2',
      title: 'Text Alignment',
      category: 'css',
      difficulty: 'beginner',
      description: 'Center-align text in the element with class "center"',
      starterCode: '.center {\n  \n}',
      expectedOutput: '.center {\n  text-align: center;\n}',
      testCases: [
        { name: 'Has text-align', check: (d) => d.includes('text-align') },
        { name: 'Set to center', check: (d) => d.includes('center') }
      ],
      hints: ['Use text-align property', 'center is one of the valid values']
    },
    {
      id: 'css-3',
      title: 'Font Size',
      category: 'css',
      difficulty: 'beginner',
      description: 'Set the font size to 24px for paragraphs',
      starterCode: 'p {\n  \n}',
      expectedOutput: 'p {\n  font-size: 24px;\n}',
      testCases: [
        { name: 'Has font-size', check: (d) => d.includes('font-size') },
        { name: 'Uses 24px', check: (d) => d.includes('24px') }
      ],
      hints: ['Use font-size property', 'Include px unit']
    },
    {
      id: 'css-4',
      title: 'Flexbox Center',
      category: 'css',
      difficulty: 'intermediate',
      description: 'Use flexbox to center items horizontally and vertically in ".container"',
      starterCode: '.container {\n  \n}',
      expectedOutput: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
      testCases: [
        { name: 'Has display flex', check: (d) => d.includes('display: flex') },
        { name: 'Has justify-content', check: (d) => d.includes('justify-content: center') },
        { name: 'Has align-items', check: (d) => d.includes('align-items: center') }
      ],
      hints: ['Set display to flex', 'justify-content moves horizontally', 'align-items moves vertically']
    },
    {
      id: 'js-1',
      title: 'Hello Alert',
      category: 'js',
      difficulty: 'beginner',
      description: 'Write JavaScript that shows an alert with "Hello!" when the page loads',
      starterCode: '// Write your code here\n',
      expectedOutput: 'alert("Hello!");',
      testCases: [
        { name: 'Has alert', check: (d) => d.includes('alert') },
        { name: 'Shows correct message', check: (d) => d.includes('Hello!') }
      ],
      hints: ['Use alert() function', 'Put message in quotes']
    },
    {
      id: 'js-2',
      title: 'Sum Function',
      category: 'js',
      difficulty: 'beginner',
      description: 'Create a function called "sum" that takes two parameters and returns their sum',
      starterCode: '// Write your code here\nfunction sum(a, b) {\n  \n}',
      expectedOutput: 'function sum(a, b) {\n  return a + b;\n}',
      testCases: [
        { name: 'Function exists', check: (d) => d.includes('function sum') || d.includes('const sum') },
        { name: 'Returns sum', check: (d) => d.includes('return') && d.includes('a + b') }
      ],
      hints: ['Use return keyword', 'Add the two parameters together']
    },
    {
      id: 'js-3',
      title: 'Array Length',
      category: 'js',
      difficulty: 'beginner',
      description: 'Get the length of the array [1, 2, 3, 4, 5] and store it in variable "len"',
      starterCode: 'const arr = [1, 2, 3, 4, 5];\nconst len = \n',
      expectedOutput: 'const arr = [1, 2, 3, 4, 5];\nconst len = arr.length;',
      testCases: [
        { name: 'Uses length property', check: (d) => d.includes('.length') }
      ],
      hints: ['Arrays have .length property']
    },
    {
      id: 'js-4',
      title: 'For Loop',
      category: 'js',
      difficulty: 'intermediate',
      description: 'Write a for loop that logs numbers 1 to 5 to the console',
      starterCode: '// Write your code here\n',
      expectedOutput: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
      testCases: [
        { name: 'Has for loop', check: (d) => d.includes('for') },
        { name: 'Logs to console', check: (d) => d.includes('console.log') }
      ],
      hints: ['Use for loop syntax', 'Use console.log() to output']
    },
    {
      id: 'combined-1',
      title: 'Styled Button',
      category: 'combined',
      difficulty: 'intermediate',
      description: 'Create a button with text "Click Me" that has blue background, white text, and 10px padding',
      starterCode: '<!-- HTML -->\n<button class="btn">Click Me</button>\n\n/* CSS */\n',
      expectedOutput: '<button class="btn">Click Me</button>\n\n.btn {\n  background-color: blue;\n  color: white;\n  padding: 10px;\n}',
      testCases: [
        { name: 'Has button element', check: (h) => h.includes('<button') && h.includes('Click Me') },
        { name: 'Has background-color', check: (c) => c.includes('background-color') },
        { name: 'Has color property', check: (c) => c.includes('color: white') || c.includes('color:#fff') },
        { name: 'Has padding', check: (c) => c.includes('padding') && c.includes('10px') }
      ],
      hints: ['Create button HTML first', 'Style with CSS using class selector']
    }
  ];
}

function runTests(challengeId, code) {
  const challenges = getChallenges();
  const challenge = challenges.find(c => c.id === challengeId);
  if (!challenge) return { error: 'Challenge not found' };

  const results = challenge.testCases.map(tc => {
    const html = code.html || '';
    const css = code.css || '';
    const js = code.js || '';
    const combined = html + css + js;
    
    let passed = false;
    if (tc.name.includes('HTML') || tc.name.includes('element') || tc.name.includes('anchor') || tc.name.includes('image') || tc.name.includes('list') || tc.name.includes('button')) {
      passed = tc.check(html);
    } else if (tc.name.includes('CSS') || tc.name.includes('background') || tc.name.includes('text-align') || tc.name.includes('font') || tc.name.includes('Flexbox') || tc.name.includes('display') || tc.name.includes('color') || tc.name.includes('padding')) {
      passed = tc.check(css);
    } else {
      passed = tc.check(combined);
    }
    
    return { name: tc.name, passed };
  });

  const score = results.filter(r => r.passed).length;
  return { results, score, total: results.length };
}

function deactivate() {}

exports.activate = activate;
exports.deactivate = deactivate;
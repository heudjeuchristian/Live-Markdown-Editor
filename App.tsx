import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { MarkdownInput } from './components/MarkdownInput';
import { Preview } from './components/Preview';
import { DRAFT_KEY } from './constants';

// This tells TypeScript that these objects exist in the global scope.
declare const marked: {
    parse(markdownString: string, options?: object): string;
};
declare const hljs: any;

const defaultMarkdown = `
# Welcome to the Live Markdown Editor!

## Features
- **Real-time preview:** See your rendered HTML as you type.
- **Formatting Toolbar:** Easily apply Markdown syntax.
- **Auto-Saving:** Your drafts are saved automatically to your browser.
- **Syntax Highlighting:** Code blocks are automatically highlighted.
- **Light & Dark Mode:** Choose your preferred theme.

### Basic Syntax

**Bold Text** or __Bold Text__
*Italic Text* or _Italic Text_
~~Strikethrough~~

> Blockquote: A witty quote goes here.

### Lists

1. First ordered list item
2. Another item
   - Unordered sub-list.

- Unordered list can use asterisks
* Or minuses
- Or pluses

### Code

Inline \`code\` has back-ticks around it.

\`\`\`javascript
// Code block with syntax highlighting
function greet() {
  console.log("Hello, world!");
}
greet();
\`\`\`

### Links & Images

[Visit my GitHub](https://github.com)

![Placeholder Image](https://picsum.photos/400/200)

### Tables

| Feature | Support |
| ------- | ------- |
| Tables  | ✔️      |
| Real-time | ✔️      |
`;

type Theme = 'light' | 'dark';

const App: React.FC = () => {
    const [markdown, setMarkdown] = useState<string>('');
    const [saveStatus, setSaveStatus] = useState<string>('');
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== 'undefined') {
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                return 'dark';
            }
        }
        return 'light';
    });

    const showStatus = (message: string, duration: number = 2500) => {
        setSaveStatus(message);
        setTimeout(() => setSaveStatus(''), duration);
    };
    
    useEffect(() => {
        const savedDraft = localStorage.getItem(DRAFT_KEY);
        if (savedDraft) {
            setMarkdown(savedDraft);
        } else {
            setMarkdown(defaultMarkdown);
        }
    }, []);

    useEffect(() => {
        // Don't auto-save when the component first loads with default/saved content
        if (!markdown) return;

        setSaveStatus('Saving...');
        const handler = setTimeout(() => {
            try {
                localStorage.setItem(DRAFT_KEY, markdown);
                setSaveStatus('Draft saved!');
                setTimeout(() => setSaveStatus(''), 2000);
            } catch (error) {
                console.error("Failed to save draft:", error);
                showStatus('Error saving draft.');
            }
        }, 1000);

        return () => {
            clearTimeout(handler);
        };
    }, [markdown]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleMarkdownChange = (newMarkdown: string) => {
        setMarkdown(newMarkdown);
    };

    const clearDraft = () => {
        localStorage.removeItem(DRAFT_KEY);
        setMarkdown('');
        showStatus('Draft cleared!');
    };
    
    const copyHtml = useCallback(() => {
        if (typeof marked === 'undefined') {
            showStatus('Error: Markdown library not loaded.');
            return;
        }
        const html = marked.parse(markdown, { gfm: true, breaks: true });
        navigator.clipboard.writeText(html).then(() => {
            showStatus('HTML copied to clipboard!');
        }, (err) => {
            showStatus('Failed to copy HTML.');
            console.error('Could not copy text: ', err);
        });
    }, [markdown]);

    return (
        <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200">
            <Header 
                onCopy={copyHtml} 
                onClear={clearDraft} 
                saveStatus={saveStatus} 
                theme={theme}
                onToggleTheme={toggleTheme}
            />
            <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-4 p-4 overflow-hidden">
                <MarkdownInput value={markdown} onChange={handleMarkdownChange} />
                <Preview markdown={markdown} theme={theme} />
            </main>
        </div>
    );
};

export default App;
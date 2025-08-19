import React, { useRef } from 'react';

type FormatType = 'bold' | 'italic' | 'strikethrough' | 'heading' | 'quote' | 'code' | 'code_block' | 'link';

interface ToolbarButtonProps {
    onClick: () => void;
    title: string;
    children: React.ReactNode;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({ onClick, title, children }) => (
    <button
        type="button"
        onClick={onClick}
        title={title}
        className="p-2 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-800 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-blue-500"
        aria-label={title}
    >
        {children}
    </button>
);

interface ToolbarProps {
    onApplyFormat: (type: FormatType) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onApplyFormat }) => (
    <div className="flex items-center space-x-1 p-2 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 rounded-t-lg">
        <ToolbarButton onClick={() => onApplyFormat('heading')} title="Heading"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.243 3.5a1 1 0 01.5.866l.002 11.268a1 1 0 11-2 .001L7.745 4.366a1 1 0 011.5-.866zM4.343 6.343a1 1 0 011.414 0L7.5 8.086V5.5a1 1 0 112 0v8a1 1 0 11-2 0V11.91l-1.743 1.742a1 1 0 11-1.414-1.414L6.086 10.5 4.343 8.757a1 1 0 010-1.414zm11.314 0a1 1 0 010 1.414L13.914 10.5l1.743 1.743a1 1 0 11-1.414 1.414L12.5 11.914v2.586a1 1 0 11-2 0v-8a1 1 0 112 0v2.586l1.743-1.743a1 1 0 011.414 0z" clipRule="evenodd" /></svg></ToolbarButton>
        <div className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        <ToolbarButton onClick={() => onApplyFormat('bold')} title="Bold"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4a1 1 0 00-2 0v12a1 1 0 102 0V4z" /><path d="M15 4a1 1 0 10-2 0v12a1 1 0 102 0V4z" /><path d="M8 7a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" /></svg></ToolbarButton>
        <ToolbarButton onClick={() => onApplyFormat('italic')} title="Italic"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M11.083 5.083a.5.5 0 00-.416.417l-2.5 10a.5.5 0 00.916.233l2.5-10a.5.5 0 00-.5-.65zM6.583 5.5a.5.5 0 00-.5.5v1a.5.5 0 001 0v-1a.5.5 0 00-.5-.5zm6.834 8a.5.5 0 00-.5.5v1a.5.5 0 001 0v-1a.5.5 0 00-.5-.5z" /></svg></ToolbarButton>
        <ToolbarButton onClick={() => onApplyFormat('strikethrough')} title="Strikethrough"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 10a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1z" clipRule="evenodd" /></svg></ToolbarButton>
        <div className="w-px h-5 bg-gray-300 dark:bg-gray-600 mx-1"></div>
        <ToolbarButton onClick={() => onApplyFormat('quote')} title="Blockquote"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM4 11a1 1 0 011-1h6a1 1 0 110 2H5a1 1 0 01-1-1zM4 15a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1z" transform="rotate(90 10 10)" /></svg></ToolbarButton>
        <ToolbarButton onClick={() => onApplyFormat('code')} title="Inline Code"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" transform="translate(-2, 0)" /><path fillRule="evenodd" d="M12.707 14.707a1 1 0 010-1.414L16.001 10l-3.294-3.293a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" transform="translate(-8, 0)"/></svg></ToolbarButton>
        <ToolbarButton onClick={() => onApplyFormat('code_block')} title="Code Block"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.146 4.146a.5.5 0 01.708 0L9 8.293l4.146-4.147a.5.5 0 11.708.708L9.707 9l4.147 4.146a.5.5 0 01-.708.708L9 9.707l-4.146 4.147a.5.5 0 01-.708-.708L8.293 9 4.146 4.854a.5.5 0 010-.708zM2 10a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1z" clipRule="evenodd" /></svg></ToolbarButton>
    </div>
);

interface MarkdownInputProps {
    value: string;
    onChange: (value: string) => void;
}

export const MarkdownInput: React.FC<MarkdownInputProps> = ({ value, onChange }) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const applyFormat = (type: FormatType) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);

        const formatters: Record<FormatType, { prefix: string; suffix: string; placeholder: string; multiline?: boolean }> = {
            bold: { prefix: '**', suffix: '**', placeholder: 'bold text' },
            italic: { prefix: '*', suffix: '*', placeholder: 'italic text' },
            strikethrough: { prefix: '~~', suffix: '~~', placeholder: 'strikethrough' },
            code: { prefix: '`', suffix: '`', placeholder: 'code' },
            heading: { prefix: '## ', suffix: '', placeholder: 'Heading', multiline: true },
            quote: { prefix: '> ', suffix: '', placeholder: 'Quote', multiline: true },
            code_block: { prefix: '```\n', suffix: '\n```', placeholder: 'code block' },
            link: { prefix: '[', suffix: '](url)', placeholder: 'link text'}
        };

        const { prefix, suffix, placeholder, multiline } = formatters[type];
        
        const before = value.substring(0, start);
        const after = value.substring(end);
        let newText;
        let newSelectionStart;
        let newSelectionEnd;

        if (multiline) {
             const lines = selectedText.split('\n');
             const formattedLines = lines.map(line => `${prefix}${line}`).join('\n');
             newText = `${before}${formattedLines}${after}`;
             newSelectionStart = start;
             newSelectionEnd = end + (lines.length * prefix.length);
        } else {
            if (selectedText) {
                newText = `${before}${prefix}${selectedText}${suffix}${after}`;
                newSelectionStart = start + prefix.length;
                newSelectionEnd = newSelectionStart + selectedText.length;
            } else {
                newText = `${before}${prefix}${placeholder}${suffix}${after}`;
                newSelectionStart = start + prefix.length;
                newSelectionEnd = newSelectionStart + placeholder.length;
            }
        }

        onChange(newText);

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(newSelectionStart, newSelectionEnd);
        }, 0);
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-inner">
             <Toolbar onApplyFormat={applyFormat} />
             <div className="relative flex-grow">
                <textarea
                    id="markdown-input"
                    ref={textareaRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full h-full p-4 bg-transparent text-gray-800 dark:text-gray-200 resize-none focus:outline-none font-mono text-base leading-relaxed"
                    placeholder="Type your markdown here..."
                    spellCheck="false"
                    aria-label="Markdown Input"
                />
            </div>
        </div>
    );
};
import React, { useEffect, useRef } from 'react';

// This tells TypeScript that these objects exist in the global scope.
declare const marked: {
    parse(markdownString: string, options?: object): string;
};
declare const hljs: any;

type Theme = 'light' | 'dark';

interface PreviewProps {
    markdown: string;
    theme: Theme;
}

export const Preview: React.FC<PreviewProps> = ({ markdown, theme }) => {
    const previewRef = useRef<HTMLDivElement>(null);

    const getHtmlContent = () => {
        if (typeof marked === 'undefined') {
            return { __html: '<p class="text-red-500">Error: "marked" library not loaded.</p>' };
        }
        const rawMarkup = marked.parse(markdown, { gfm: true, breaks: true });
        return { __html: rawMarkup };
    };

    useEffect(() => {
        if (previewRef.current && typeof hljs !== 'undefined') {
            previewRef.current.querySelectorAll('pre code').forEach((block) => {
                hljs.highlightElement(block as HTMLElement);
            });
        }
    }, [markdown]); // Re-run when markdown content changes

    return (
        <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 shadow-inner">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 flex-shrink-0">
                <h2 className="text-sm font-medium text-gray-600 dark:text-gray-300 px-1">HTML Preview</h2>
            </div>
            <div
                ref={previewRef}
                className={`flex-grow p-6 overflow-y-auto prose max-w-none dark:prose-invert prose-pre:bg-[#282c34] prose-pre:text-white`}
                dangerouslySetInnerHTML={getHtmlContent()}
                aria-live="polite"
            />
        </div>
    );
};
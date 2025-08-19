import React from 'react';

type Theme = 'light' | 'dark';

interface HeaderProps {
    onCopy: () => void;
    onClear: () => void;
    saveStatus: string;
    theme: Theme;
    onToggleTheme: () => void;
}

const Button: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string, title?: string }> = ({ onClick, children, className = '', title }) => (
    <button
        onClick={onClick}
        title={title}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 ${className}`}
    >
        {children}
    </button>
);

export const Header: React.FC<HeaderProps> = ({ onCopy, onClear, saveStatus, theme, onToggleTheme }) => {
    const getStatusColor = () => {
        if (saveStatus.toLowerCase().includes('error') || saveStatus.toLowerCase().includes('failed')) return 'text-red-500 dark:text-red-400';
        if (saveStatus.toLowerCase().includes('copied')) return 'text-blue-600 dark:text-blue-400';
        if (saveStatus.toLowerCase().includes('cleared')) return 'text-yellow-600 dark:text-yellow-400';
        if (saveStatus.toLowerCase().includes('saving...')) return 'text-gray-500 dark:text-gray-400 animate-pulse';
        return 'text-green-600 dark:text-green-400';
    };

    return (
        <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-md flex-shrink-0">
            <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2-2z" />
                </svg>
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Live Markdown Editor</h1>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
                {saveStatus && <span className={`text-sm hidden sm:inline ${getStatusColor()} transition-opacity duration-300`}>{saveStatus}</span>}
                <button 
                    onClick={onToggleTheme}
                    className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-blue-500 transition-colors"
                    aria-label="Toggle theme"
                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    {theme === 'light' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 14.464A1 1 0 106.465 13.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm-1.414-2.12a1 1 0 010-1.414l.707-.707a1 1 0 111.414 1.414l-.707.707a1 1 0 01-1.414 0zM3 11a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" /></svg>
                    )}
                </button>
                <Button onClick={onClear} className="bg-red-600 hover:bg-red-700 text-white focus:ring-red-500" title="Clear editor content">
                    Clear
                </Button>
                <Button onClick={onCopy} className="bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500" title="Copy rendered HTML">
                    Copy HTML
                </Button>
            </div>
        </header>
    );
};
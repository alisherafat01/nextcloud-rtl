import React, { useState, useEffect, useCallback } from 'react';
import ToggleSwitch from './components/ToggleSwitch.tsx';

// Fix: Add a type declaration for the chrome global object to resolve TypeScript errors.
declare const chrome: any;

const STORAGE_KEY = 'rtlStylerEnabled';
const CSS_TO_INJECT = `p { direction: rtl !important; text-align: right !important; }`;
const TARGET_DOMAIN = 'https://nextcloud.apg-co.ir/*';

const App: React.FC = () => {
    const [isEnabled, setIsEnabled] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isApplicable, setIsApplicable] = useState<boolean>(false);
    const [activeTabId, setActiveTabId] = useState<number | null>(null);

    const applyStyling = useCallback((tabId: number, enable: boolean) => {
        if (typeof chrome !== 'undefined' && chrome.scripting) {
            const cssDetails = {
                target: { tabId },
                css: CSS_TO_INJECT,
            };
            if (enable) {
                chrome.scripting.insertCSS(cssDetails);
            } else {
                chrome.scripting.removeCSS(cssDetails);
            }
        }
    }, []);

    useEffect(() => {
        if (typeof chrome !== 'undefined' && chrome.tabs) {
            chrome.tabs.query({ active: true, currentWindow: true, url: TARGET_DOMAIN }, (tabs) => {
                const currentTab = tabs[0];
                if (currentTab && currentTab.id) {
                    setIsApplicable(true);
                    setActiveTabId(currentTab.id);
                    chrome.storage.sync.get([STORAGE_KEY], (result) => {
                        const savedState = result[STORAGE_KEY] ?? false;
                        setIsEnabled(savedState);
                        setIsLoading(false);
                    });
                } else {
                    setIsApplicable(false);
                    setIsLoading(false);
                }
            });
        } else {
            console.warn("Chrome APIs not found. Running in development mode.");
            setIsLoading(false);
            setIsApplicable(false);
        }
    }, []);

    const handleToggle = (newEnabledState: boolean) => {
        if (!isApplicable || !activeTabId) return;

        setIsEnabled(newEnabledState);
        
        if (typeof chrome !== 'undefined' && chrome.storage) {
            chrome.storage.sync.set({ [STORAGE_KEY]: newEnabledState });
        }
        applyStyling(activeTabId, newEnabledState);
    };

    const renderContent = () => {
        if (isLoading) {
            return <p className='text-center text-gray-400'>Loading...</p>;
        }
        if (!isApplicable) {
            return (
                <div className='text-center text-gray-400 p-2'>
                    <h2 className='font-bold text-lg text-yellow-400 mb-2'>Page Not Supported</h2>
                    <p className='text-sm'>This extension only works on the specified Nextcloud domain.</p>
                </div>
            );
        }
        return (
            <div className='flex flex-col items-center justify-center space-y-4'>
                <p className='text-gray-200'>Enable RTL styling for paragraphs.</p>
                <ToggleSwitch 
                    isEnabled={isEnabled}
                    onToggle={handleToggle}
                    label={isEnabled ? "Enabled" : "Disabled"}
                />
            </div>
        );
    };

    return (
        <div className='p-4 bg-gray-800 rounded-lg shadow-lg h-full flex flex-col justify-center'>
            <header className='text-center mb-4'>
                <h1 className='text-xl font-bold text-white'>Nextcloud RTL Styler</h1>
            </header>
            <main>{renderContent()}</main>
        </div>
    );
};

export default App;
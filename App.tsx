import React, { useState, useEffect, useCallback } from "react";
import ToggleSwitch from "./components/ToggleSwitch";

// Fix: Add a type declaration for the chrome global object to resolve TypeScript errors.
declare const chrome: any;

const STORAGE_KEY = "rtlStylerEnabled";
const TARGET_ORIGIN = "https://nextcloud.apg-co.ir";

const App: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isApplicable, setIsApplicable] = useState<boolean>(false);
  const [activeTabId, setActiveTabId] = useState<number | null>(null);

  const applyStyling = useCallback((tabId: number, enable: boolean) => {
    if (typeof chrome === "undefined" || !chrome.scripting) return;

    chrome.scripting.executeScript({
      // Apply in all frames so nested apps/iframes also get covered
      target: { tabId, allFrames: true },
      func: (shouldEnable: boolean) => {
        // Runs in the page context
        const win = window as unknown as {
          __nextcloudRtlObserver?: MutationObserver;
          __nextcloudRtlEnabled?: boolean;
        };

        const PERSIAN_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
        const MARK_ATTR = "data-rtl-applied";

        const applyToParagraph = (el: HTMLElement) => {
          if (!el) return;
          const hasPersian =
            PERSIAN_REGEX.test(el.textContent || "") ||
            Array.from(el.querySelectorAll("*")).some((node) =>
              PERSIAN_REGEX.test(node.textContent || "")
            );
          if (hasPersian) {
            el.style.direction = "rtl";
            el.style.textAlign = "right";
            el.setAttribute(MARK_ATTR, "1");
          } else {
            // If we previously applied, clean it
            if (el.getAttribute(MARK_ATTR) === "1") {
              el.style.removeProperty("direction");
              el.style.removeProperty("text-align");
              el.removeAttribute(MARK_ATTR);
            }
          }
        };

        const processAll = () => {
          document
            .querySelectorAll("p")
            .forEach((el) => applyToParagraph(el as HTMLElement));
        };

        const disconnect = () => {
          if (win.__nextcloudRtlObserver) {
            win.__nextcloudRtlObserver.disconnect();
          }
          // Cleanup styles we applied
          document.querySelectorAll(`p[${MARK_ATTR}="1"]`).forEach((el) => {
            (el as HTMLElement).style.removeProperty("direction");
            (el as HTMLElement).style.removeProperty("text-align");
            (el as HTMLElement).removeAttribute(MARK_ATTR);
          });
          win.__nextcloudRtlEnabled = false;
        };

        if (!shouldEnable) {
          disconnect();
          return;
        }

        // Enable: process existing and observe future changes
        processAll();
        if (!win.__nextcloudRtlObserver) {
          win.__nextcloudRtlObserver = new MutationObserver((mutations) => {
            for (const m of mutations) {
              if (m.type === "childList") {
                m.addedNodes.forEach((node) => {
                  if (node.nodeType === Node.ELEMENT_NODE) {
                    const el = node as HTMLElement;
                    if (el.tagName.toLowerCase() === "p") {
                      applyToParagraph(el);
                    } else {
                      el.querySelectorAll("p").forEach((p) =>
                        applyToParagraph(p as HTMLElement)
                      );
                    }
                  }
                });
              } else if (m.type === "characterData" && m.target.parentElement) {
                const parent = m.target.parentElement.closest("p");
                if (parent) applyToParagraph(parent as HTMLElement);
              }
            }
          });
        }
        win.__nextcloudRtlObserver.observe(document.documentElement, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        win.__nextcloudRtlEnabled = true;
      },
      args: [enable],
    });
  }, []);

  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.tabs) {
      chrome.tabs.query(
        { active: true, currentWindow: true },
        (tabs: chrome.tabs.Tab[]) => {
          const currentTab = tabs[0];
          const url = currentTab?.url || "";
          const matchesTarget = url.startsWith(TARGET_ORIGIN);
          if (currentTab && currentTab.id && matchesTarget) {
            setIsApplicable(true);
            setActiveTabId(currentTab.id);
            chrome.storage.sync.get(
              [STORAGE_KEY],
              (result: { [key: string]: any }) => {
                const savedState = result[STORAGE_KEY] ?? false;
                setIsEnabled(savedState);
                setIsLoading(false);
                // Auto-apply if previously enabled when popup opens
                if (savedState) {
                  applyStyling(currentTab.id as number, true);
                }
              }
            );
          } else {
            setIsApplicable(false);
            setIsLoading(false);
          }
        }
      );
    } else {
      console.warn("Chrome APIs not found. Running in development mode.");
      setIsLoading(false);
      setIsApplicable(false);
    }
  }, []);

  const handleToggle = (newEnabledState: boolean) => {
    if (!isApplicable || !activeTabId) return;

    setIsEnabled(newEnabledState);

    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.sync.set({ [STORAGE_KEY]: newEnabledState });
    }
    applyStyling(activeTabId, newEnabledState);
  };

  const renderContent = () => {
    if (isLoading) {
      return <p className="text-center text-gray-400">Loading...</p>;
    }
    if (!isApplicable) {
      return (
        <div className="text-center text-gray-400 p-2">
          <h2 className="font-bold text-lg text-yellow-400 mb-2">
            Page Not Supported
          </h2>
          <p className="text-sm">
            This extension only works on the specified Nextcloud domain.
          </p>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-center space-y-4">
        <p className="text-gray-200">Enable RTL styling for paragraphs.</p>
        <ToggleSwitch
          isEnabled={isEnabled}
          onToggle={handleToggle}
          label={isEnabled ? "Enabled" : "Disabled"}
        />
      </div>
    );
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-lg h-full flex flex-col justify-center">
      <header className="text-center mb-4">
        <h1 className="text-xl font-bold text-white">Nextcloud RTL Styler</h1>
      </header>
      <main>{renderContent()}</main>
    </div>
  );
};

export default App;

import { createContext, useContext, useState, ReactNode } from "react";
import { translateText, reverseTranslateText } from "@/utils/translations";

interface TranslationContextType {
  isTranslated: boolean;
  isTranslating: boolean;
  translate: () => Promise<void>;
  resetTranslation: () => void;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
};

interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider = ({ children }: TranslationProviderProps) => {
  const [isTranslated, setIsTranslated] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [originalTexts, setOriginalTexts] = useState<Map<string, string>>(new Map());

  // Helper to generate a unique key for a node (for storing original text)
  const getNodeKey = (node: Node) => {
    if (node.parentElement && node.parentElement.hasAttribute('data-translation-key')) {
      return node.parentElement.getAttribute('data-translation-key')!;
    }
    const key = Math.random().toString(36).substr(2, 9);
    if (node.parentElement) {
      node.parentElement.setAttribute('data-translation-key', key);
    }
    return key;
  };

  const translateElementsRecursively = async (element: Element, isReverse = false) => {
    // Skip script, style, and other non-text elements
    if (element.tagName === 'SCRIPT' || element.tagName === 'STYLE' || element.tagName === 'NOSCRIPT') {
      return;
    }

    // Process text nodes
    for (let i = 0; i < element.childNodes.length; i++) {
      const node = element.childNodes[i];

      if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
        const currentText = node.textContent.trim();

        // Skip if text is too short or contains only symbols/numbers
        if (currentText.length < 2 || /^[^\w\s]*$/.test(currentText)) {
          continue;
        }

        try {
          const translatedText = isReverse
            ? await reverseTranslateText(currentText)
            : await translateText(currentText);

          // Only update if translation is different
          if (translatedText !== currentText) {
            const nodeKey = getNodeKey(node);
            if (!isReverse) {
              setOriginalTexts(prev => {
                const newMap = new Map(prev);
                if (!newMap.has(nodeKey)) {
                  newMap.set(nodeKey, currentText);
                }
                return newMap;
              });
            }
            // Replace the text
            node.textContent = translatedText;
          } else if (isReverse) {
            // Restore original text if available
            const nodeKey = getNodeKey(node);
            if (originalTexts.has(nodeKey)) {
              node.textContent = originalTexts.get(nodeKey)!;
            }
          }
        } catch (error) {
          console.error('Failed to translate text:', currentText, error);
        }
      }
    }

    // Process child elements
    for (let i = 0; i < element.children.length; i++) {
      await translateElementsRecursively(element.children[i], isReverse);
    }
  };

  const translate = async () => {
    if (isTranslating) return;

    setIsTranslating(true);

    try {
      // Get all text elements on the page
      const mainContent = document.querySelector('main') || document.body;

      if (isTranslated) {
        // Reverse translation (back to original)
        await translateElementsRecursively(mainContent, true);
        setIsTranslated(false);
      } else {
        // Translate to target language
        await translateElementsRecursively(mainContent, false);
        setIsTranslated(true);
      }
    } catch (error) {
      console.error('Translation failed:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  const resetTranslation = () => {
    if (!isTranslated) return;
    translate(); // This will now toggle back to English
  };

  return (
    <TranslationContext.Provider value={{
      isTranslated,
      isTranslating,
      translate,
      resetTranslation,
    }}>
      {children}
    </TranslationContext.Provider>
  );
};

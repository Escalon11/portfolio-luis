import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init: () => void;
      destroy?: () => void;
    };
  }
}

const UNICORN_PROJECT_ID = 'ILgOO23w4wEyPQOKyLO4';
const UNICORN_SCRIPT_SRC =
  'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js';
const UNICORN_EMBED_URL = `https://www.unicorn.studio/embed/${UNICORN_PROJECT_ID}`;

export function UnicornBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  useEffect(() => {
    let fallbackTimer: number | undefined;
    let isCancelled = false;

    const initUnicorn = () => {
      if (isCancelled) return;
      if (window.UnicornStudio && typeof window.UnicornStudio.init === 'function') {
        try {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        } catch {
          setUseIframeFallback(true);
        }
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${UNICORN_SCRIPT_SRC}"]`
    );

    if (window.UnicornStudio?.isInitialized) {
      initUnicorn();
    } else if (existingScript) {
      existingScript.addEventListener('load', initUnicorn);
    } else {
      window.UnicornStudio = {
        isInitialized: false,
        init: () => {},
      };
      const script = document.createElement('script');
      script.src = UNICORN_SCRIPT_SRC;
      script.async = true;
      script.onload = () => {
        if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
          initUnicorn();
        }
      };
      script.onerror = () => {
        if (!isCancelled) {
          setUseIframeFallback(true);
        }
      };
      (document.head || document.body).appendChild(script);
    }

    fallbackTimer = window.setTimeout(() => {
      if (isCancelled) return;
      const hasCanvas = containerRef.current?.querySelector('canvas');
      if (!hasCanvas) {
        setUseIframeFallback(true);
      }
    }, 3500);

    return () => {
      isCancelled = true;
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
      }
      if (existingScript) {
        existingScript.removeEventListener('load', initUnicorn);
      }
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)',
      }}
      aria-hidden="true"
    >
      <div
        className="top-0 w-full z-0 absolute h-full"
        style={{
          filter: 'hue-rotate(-125deg) saturate(1.1) brightness(0.95)',
        }}
      >
        {!useIframeFallback ? (
          <div
            ref={containerRef}
            data-us-project={UNICORN_PROJECT_ID}
            className="absolute w-full h-full left-0 top-0"
          />
        ) : (
          <iframe
            src={UNICORN_EMBED_URL}
            title="Animated Background"
            className="absolute w-full h-full left-0 top-0 border-0 pointer-events-none"
            loading="eager"
          />
        )}
      </div>
    </div>
  );
}

import { Download, X } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { useEffect, useState } from 'react';
import { TranslationBundle } from '../data/translations';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface InstallAppButtonProps {
  t: TranslationBundle['install'];
}

export function InstallAppButton({ t }: InstallAppButtonProps) {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const isAndroid = /android/i.test(navigator.userAgent);

  useEffect(() => {
    const displayMode = window.matchMedia('(display-mode: standalone)');
    const updateInstalled = () => setIsInstalled(displayMode.matches);
    const captureInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setShowInstructions(false);
    };

    updateInstalled();
    displayMode.addEventListener('change', updateInstalled);
    window.addEventListener('beforeinstallprompt', captureInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      displayMode.removeEventListener('change', updateInstalled);
      window.removeEventListener('beforeinstallprompt', captureInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstructions((visible) => !visible);
      return;
    }

    const prompt = installPrompt;
    setInstallPrompt(null);

    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      } else {
        setShowInstructions(true);
      }
    } catch (error) {
      console.error('App installation prompt failed:', error);
      setShowInstructions(true);
    }
  };

  if (Capacitor.isNativePlatform() || (isInstalled && !isAndroid)) return null;

  if (isAndroid) {
    return (
      <a
        href="/downloads/suraksha-setu.apk"
        download="Suraksha-Setu.apk"
        aria-label={t.androidButton}
        title={t.androidButton}
        className="inline-flex items-center gap-2 rounded-md border border-forest-800 px-2.5 py-2 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span className="sm:hidden">APK</span>
        <span className="hidden sm:inline">{t.androidButton}</span>
      </a>
    );
  }

  const isIos =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={t.button}
        aria-expanded={showInstructions}
        onClick={() => void handleInstall()}
        className="inline-flex items-center gap-2 rounded-md border border-forest-800 px-2.5 py-2 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span className="hidden lg:inline">{t.button}</span>
      </button>

      {showInstructions && (
        <div
          role="status"
          className="absolute right-0 top-full z-50 mt-2 w-72 rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-800 shadow-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <p>{isIos ? t.iosInstructions : t.browserInstructions}</p>
            <button
              type="button"
              aria-label={t.dismiss}
              onClick={() => setShowInstructions(false)}
              className="shrink-0 rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

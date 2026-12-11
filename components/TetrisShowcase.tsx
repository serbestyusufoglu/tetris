'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Code2, Copy, Download, Gamepad2 } from 'lucide-react';

interface TetrisShowcaseProps {
  htmlCode: string;
}

export default function TetrisShowcase({ htmlCode }: TetrisShowcaseProps) {
  const [gorunum, setGorunum] = useState<'oyun' | 'kod'>('oyun');
  const [kopyalandi, setKopyalandi] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (gorunum === 'oyun') {
      const zamanlayici = window.setTimeout(() => {
        iframeRef.current?.contentWindow?.focus();
      }, 120);
      return () => window.clearTimeout(zamanlayici);
    }
  }, [gorunum]);

  async function koduKopyala() {
    try {
      await navigator.clipboard.writeText(htmlCode);
      setKopyalandi(true);
      window.setTimeout(() => setKopyalandi(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = htmlCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setKopyalandi(true);
      window.setTimeout(() => setKopyalandi(false), 2000);
    }
  }

  function dosyayiIndir() {
    const blob = new Blob([htmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const baglanti = document.createElement('a');
    baglanti.href = url;
    baglanti.download = 'tetris.html';
    document.body.appendChild(baglanti);
    baglanti.click();
    document.body.removeChild(baglanti);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14] text-slate-50">
      <header className="h-14 shrink-0 border-b border-slate-800/80 bg-[#0a101f]/95 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#oyun"
          onClick={(e) => {
            e.preventDefault();
            setGorunum('oyun');
          }}
          className="text-base sm:text-lg font-extrabold tracking-wider text-slate-50 whitespace-nowrap shrink-0"
        >
          Neon Tetris
        </a>

        <nav
          aria-label="Görünüm seçimi"
          className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/90 border border-slate-800"
        >
          <button
            type="button"
            onClick={() => setGorunum('oyun')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              gorunum === 'oyun'
                ? 'bg-cyan-400/15 text-cyan-300'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Oyna</span>
          </button>
          <button
            type="button"
            onClick={() => setGorunum('kod')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              gorunum === 'kod'
                ? 'bg-cyan-400/15 text-cyan-300'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Tek Dosya Kodu</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={dosyayiIndir}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-400 text-slate-950 text-xs sm:text-sm font-bold hover:bg-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">tetris.html İndir</span>
            <span className="sm:hidden">İndir</span>
          </button>
        </div>
      </header>

      <div className="flex-1 relative flex flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {gorunum === 'oyun' ? (
            <motion.div
              key="oyun"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex-1 flex flex-col"
            >
              <iframe
                ref={iframeRef}
                src="/tetris.html"
                title="Neon Tetris Tek Dosya HTML5 Oyunu"
                className="w-full flex-1 min-h-[calc(100vh-3.5rem)] border-0 bg-[#070b14]"
                onLoad={() => iframeRef.current?.contentWindow?.focus()}
              />
            </motion.div>
          ) : (
            <motion.section
              key="kod"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-50">
                    Bağımsız Tek Dosya Kaynak Kodu
                  </h1>
                  <p className="text-sm text-slate-400 mt-1">
                    Bu kodu <span className="font-mono text-slate-200">tetris.html</span> olarak kaydedip herhangi bir tarayıcıda doğrudan açabilirsiniz.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={koduKopyala}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-100 text-sm font-semibold hover:border-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {kopyalandi ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Kodu Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#050811] overflow-hidden">
                <pre className="p-4 sm:p-5 overflow-auto max-h-[calc(100vh-14rem)] text-xs sm:text-[13px] leading-relaxed font-mono text-slate-200 select-text">
                  <code>{htmlCode}</code>
                </pre>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

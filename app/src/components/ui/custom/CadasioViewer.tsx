import { useState, useRef, useCallback } from 'react';
import { Maximize2, Minimize2, Loader2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CadasioViewerProps {
  embedUrl: string;
  title?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1';
  allowFullscreen?: boolean;
  className?: string;
}

export function CadasioViewer({
  embedUrl,
  title = '3D Assembly Guide',
  aspectRatio = '16:9',
  allowFullscreen = true,
  className = '',
}: CadasioViewerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const aspectRatioClass = {
    '16:9': 'aspect-video',
    '4:3': 'aspect-[4/3]',
    '1:1': 'aspect-square',
  }[aspectRatio];

  const handleLoad = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setError('Failed to load 3D viewer. Please try again later.');
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;

    try {
      if (!isFullscreen) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
      // Fallback: just expand the container
      setIsFullscreen(!isFullscreen);
    }
  }, [isFullscreen]);

  // Listen for fullscreen change events
  // const handleFullscreenChange = useCallback(() => {
  //   setIsFullscreen(!!document.fullscreenElement);
  // }, []);

  // Add/remove fullscreen listener
  // useEffect(() => {
  //   document.addEventListener('fullscreenchange', handleFullscreenChange);
  //   return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  // }, [handleFullscreenChange]);

  const openInNewTab = useCallback(() => {
    window.open(embedUrl, '_blank', 'noopener,noreferrer');
  }, [embedUrl]);

  return (
    <div
      ref={containerRef}
      className={`
        relative rounded-2xl overflow-hidden bg-[#2A2E5F] border-2 border-[#4FACFE]
        ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1B1D3D] border-b border-[#2A2E5F]">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#4FACFE]" />
          <span className="font-['Space_Grotesk'] text-sm font-sem uppercase tracking-wider text-white">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {allowFullscreen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleFullscreen}
              className="h-8 w-8 text-[#B8C0FF] hover:text-white hover:bg-[#2A2E5F]"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={openInNewTab}
            className="h-8 w-8 text-[#B8C0FF] hover:text-white hover:bg-[#2A2E5F]"
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className={`relative ${aspectRatioClass} ${isFullscreen ? 'h-full' : ''}`}>
        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2A2E5F]">
            <Loader2 className="h-10 w-10 text-[#F6B93B] animate-spin mb-4" />
            <p className="text-[#B8C0FF] text-sm">Loading 3D assembly guide...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2A2E5F] p-6">
            <div className="w-16 h-16 rounded-full bg-[#FF6FA3]/20 flex items-center justify-center mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-white text-center mb-4">{error}</p>
            <Button
              onClick={() => {
                setError(null);
                setIsLoading(true);
                if (iframeRef.current) {
                  iframeRef.current.src = embedUrl;
                }
              }}
              className="bg-[#F6B93B] text-[#1B1D3D] hover:bg-[#F6B93B]/90"
            >
              Retry
            </Button>
          </div>
        )}

        {/* Iframe */}
        {!error && (
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title={title}
            className={`
              absolute inset-0 w-full h-full border-0
              ${isLoading ? 'opacity-0' : 'opacity-100'}
              transition-opacity duration-300
            `}
            onLoad={handleLoad}
            onError={handleError}
            allow="fullscreen"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-fullscreen"
          />
        )}

        {/* Placeholder Overlay (for demo) */}
        {!error && !isLoading && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-[#1B1D3D]/90 backdrop-blur-sm rounded-lg px-4 py-3 border border-[#4FACFE]/30">
              <p className="text-xs text-[#B8C0FF]">
                <span className="text-[#F6B93B] font-semibold">Note:</span> This is a placeholder viewer. 
                Replace the <code className="text-[#4FACFE]">embedUrl</code> prop with your actual CADASIO project URL.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Lazy-loaded version for performance
export function LazyCadasioViewer(props: CadasioViewerProps) {
  const [isVisible] = useState(true);
  // const [isVisible, setIsVisible] = useState(false);
  // const wrapperRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         setIsVisible(true);
  //         observer.disconnect();
  //       }
  //     },
  //     { rootMargin: '100px' }
  //   );

  //   if (wrapperRef.current) {
  //     observer.observe(wrapperRef.current);
  //   }

  //   return () => observer.disconnect();
  // }, []);

  return (
    <div>
      {isVisible ? (
        <CadasioViewer {...props} />
      ) : (
        <div className="aspect-video bg-[#2A2E5F] rounded-2xl border-2 border-[#4FACFE]/30 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <Loader2 className="h-8 w-8 text-[#F6B93B] animate-spin mb-2" />
            <span className="text-sm text-[#B8C0FF]">Loading viewer...</span>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { ZoomIn, ZoomOut, Download, ExternalLink, AlertCircle, FileText, Target, Eye } from './Icons';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.js?url';
import { findHighlightsOnPage } from '../utils/pdfHighlightMatcher';

// Configure the worker to use Vite's worker bundle with public fallback
try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker || `${import.meta.env.BASE_URL}pdf.worker.min.js`;
} catch (e) {
    console.warn("Could not set pdf workerSrc:", e);
}

export default function PdfViewer({
    url,
    title,
    downloadName,
    extraActions,
    initialPage = 1,
    compact = false,
    hideToolbar = false,
    preferCanvas = false,
    highlightQueries = [],
    jumpNonce = 0
}) {
    // Check if the browser natively supports inline PDF rendering (e.g. desktop Chrome, Edge, Safari, Firefox)
    const hasNativePdf = typeof navigator !== 'undefined' && Boolean(navigator.pdfViewerEnabled);

    // Default to canvas mode when preferCanvas is enabled (for source highlighting), otherwise native desktop iframe
    const [nativeOverride, setNativeOverride] = useState(null);
    const useNative = nativeOverride !== null ? nativeOverride : (preferCanvas ? false : hasNativePdf);

    const containerRef = useRef(null);
    const scrollContainerRef = useRef(null);
    const [pdfDoc, setPdfDoc] = useState(null);
    const [numPages, setNumPages] = useState(0);
    const [scale, setScale] = useState(1.0);
    const [fitWidthScale, setFitWidthScale] = useState(1.0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [renderedPages, setRenderedPages] = useState({});
    const [pageDimensions, setPageDimensions] = useState({});
    const [pageHighlights, setPageHighlights] = useState({});
    const [highlightCheckedKey, setHighlightCheckedKey] = useState('');
    const [pulseKey, setPulseKey] = useState(0);

    const canvasRefs = useRef({});
    const textLayerRefs = useRef({});
    const pageWrapperRefs = useRef({});
    const renderTasksRef = useRef({});
    const textLayerTasksRef = useRef({});
    const renderedPagesRef = useRef({});
    const renderingPagesRef = useRef(new Set());
    const visiblePagesRef = useRef(new Set());
    const renderQueueRef = useRef([]);
    const activeQueueSessionRef = useRef(0);
    const activeRenderSessionRef = useRef(0);
    const currentDocRef = useRef(null);
    const userZoomedRef = useRef(false);
    const basePageViewportRef = useRef({ width: 595, height: 842 });
    const lastAutoScrolledKeyRef = useRef('');

    // Safe encoded URL for fetching
    const getSafeUrl = (rawUrl) => {
        try {
            return encodeURI(decodeURI(rawUrl));
        } catch {
            return rawUrl;
        }
    };

    const safeUrl = getSafeUrl(url);
    const numericInitialPage = Math.max(1, Number(initialPage) || 1);
    const latestTargetPageRef = useRef(numericInitialPage);
    latestTargetPageRef.current = numericInitialPage;
    const pageDimensionsRef = useRef(pageDimensions);
    pageDimensionsRef.current = pageDimensions;
    const scaleRef = useRef(scale);
    scaleRef.current = scale;
    const normalizedQueriesKey = Array.isArray(highlightQueries) ? highlightQueries.join('|') : '';
    const currentJumpKey = `${safeUrl}#${numericInitialPage}#${jumpNonce}#${normalizedQueriesKey}`;

    // Cancel any running page render & textLayer tasks
    const cancelAllRenderTasks = useCallback(() => {
        activeRenderSessionRef.current += 1;
        activeQueueSessionRef.current = 0;
        renderQueueRef.current = [];
        renderingPagesRef.current.clear();

        Object.values(renderTasksRef.current).forEach(task => {
            try {
                if (task && task.cancel) task.cancel();
            } catch (e) {
                // ignore
            }
        });
        renderTasksRef.current = {};

        Object.values(textLayerTasksRef.current).forEach(task => {
            try {
                if (task && task.cancel) task.cancel();
            } catch (e) {
                // ignore
            }
        });
        textLayerTasksRef.current = {};
    }, []);

    // Calculate fit-width scale based on container width and pre-size all page placeholders
    const calculateFitScale = useCallback(async (doc, forceResetScale = true) => {
        if (!doc || doc !== currentDocRef.current || !containerRef.current) return;
        try {
            const page = await doc.getPage(1);
            if (doc !== currentDocRef.current || !containerRef.current) return;
            const baseViewport = page.getViewport({ scale: 1.0 });
            basePageViewportRef.current = { width: baseViewport.width, height: baseViewport.height };

            const padding = window.innerWidth < 640 ? 24 : 44;
            const containerWidth = Math.max(containerRef.current.clientWidth - padding, 260);

            if (baseViewport.width > 0) {
                const optimalScale = Math.min(Math.max(Number((containerWidth / baseViewport.width).toFixed(2)), 0.45), 1.6);
                setFitWidthScale(optimalScale);
                if (forceResetScale || !userZoomedRef.current) {
                    setScale(optimalScale);
                }
            }
        } catch (err) {
            if (doc !== currentDocRef.current) return;
            console.error("Error calculating auto scale:", err);
        }
    }, []);

    // Load document when in canvas mode
    useEffect(() => {
        if (useNative || !safeUrl) return;

        let isCancelled = false;
        currentDocRef.current = null;
        setLoading(true);
        setError(null);
        setPdfDoc(null);
        setNumPages(0);
        setRenderedPages({});
        renderedPagesRef.current = {};
        setPageDimensions({});
        setPageHighlights({});
        setHighlightCheckedKey('');
        userZoomedRef.current = false;
        lastAutoScrolledKeyRef.current = '';
        cancelAllRenderTasks();

        const loadingTask = pdfjsLib.getDocument({
            url: safeUrl,
            cMapPacked: true,
        });

        loadingTask.promise
            .then(async doc => {
                if (isCancelled) return;
                currentDocRef.current = doc;
                await calculateFitScale(doc, true);
                if (!isCancelled && currentDocRef.current === doc) {
                    setPdfDoc(doc);
                    setNumPages(doc.numPages);
                    setLoading(false);
                }
            })
            .catch(err => {
                if (!isCancelled) {
                    console.error("PDF loading error:", err);
                    setError("Dokumentet kunne ikke vises direkte i denne visning. Brug knapperne foroven til at åbne eller downloade PDF-filen.");
                    setLoading(false);
                }
            });

        return () => {
            isCancelled = true;
            currentDocRef.current = null;
            cancelAllRenderTasks();
            try {
                loadingTask.destroy();
            } catch (e) {
                // ignore
            }
        };
    }, [safeUrl, useNative, cancelAllRenderTasks, calculateFitScale]);

    // Refit smoothly on container width resize (e.g. toggling expanded SplitPdfPane) if user hasn't manually zoomed
    useEffect(() => {
        if (useNative || !pdfDoc || !containerRef.current || typeof ResizeObserver === 'undefined') return;
        let timer = null;
        let prevWidth = containerRef.current.clientWidth;

        const observer = new ResizeObserver((entries) => {
            const nextWidth = entries[0]?.contentRect?.width;
            if (!nextWidth || Math.abs(nextWidth - prevWidth) < 16) return;
            prevWidth = nextWidth;
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
                calculateFitScale(pdfDoc, false);
            }, 140);
        });

        observer.observe(containerRef.current);
        return () => {
            observer.disconnect();
            if (timer) clearTimeout(timer);
        };
    }, [useNative, pdfDoc, calculateFitScale]);

    // Keep uniform estimated pageDimensions for unrendered pages synced to current scale so deep pages scroll accurately
    useEffect(() => {
        if (useNative || numPages === 0) return;
        const estW = Math.floor(basePageViewportRef.current.width * scale);
        const estH = Math.floor(basePageViewportRef.current.height * scale);
        setPageDimensions(prev => {
            const next = {};
            for (let p = 1; p <= numPages; p++) {
                next[p] = prev[p]?.exactScale === scale
                    ? prev[p]
                    : { width: estW, height: estH, exactScale: null };
            }
            return next;
        });
    }, [useNative, numPages, scale]);

    // Render single page to canvas and textLayer overlay
    const renderSinglePage = useCallback(async (pageNum, doc, currentScale, sessionId) => {
        if (!doc || doc !== currentDocRef.current || sessionId !== activeRenderSessionRef.current) return;
        if (renderedPagesRef.current[pageNum] === currentScale) return;

        let canvas = canvasRefs.current[pageNum];
        if (!canvas) {
            await new Promise(r => setTimeout(r, 40));
            canvas = canvasRefs.current[pageNum];
        }
        if (!canvas || !doc || doc !== currentDocRef.current || sessionId !== activeRenderSessionRef.current) return;

        if (renderTasksRef.current[pageNum]) {
            try { renderTasksRef.current[pageNum].cancel(); } catch (e) {}
        }
        if (textLayerTasksRef.current[pageNum]) {
            try { textLayerTasksRef.current[pageNum].cancel(); } catch (e) {}
        }

        renderingPagesRef.current.add(pageNum);

        try {
            const page = await doc.getPage(pageNum);
            if (doc !== currentDocRef.current || sessionId !== activeRenderSessionRef.current) return;

            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
            const canvasViewport = page.getViewport({ scale: currentScale * pixelRatio });
            const textViewport = page.getViewport({ scale: currentScale });

            const cssWidth = Math.floor(textViewport.width);
            const cssHeight = Math.floor(textViewport.height);

            setPageDimensions(prev => ({
                ...prev,
                [pageNum]: { width: cssWidth, height: cssHeight, exactScale: currentScale }
            }));

            canvas.width = Math.floor(canvasViewport.width);
            canvas.height = Math.floor(canvasViewport.height);
            canvas.style.width = `${cssWidth}px`;
            canvas.style.height = `${cssHeight}px`;

            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const renderTask = page.render({
                canvasContext: ctx,
                viewport: canvasViewport,
            });
            renderTasksRef.current[pageNum] = renderTask;
            await renderTask.promise;
            delete renderTasksRef.current[pageNum];

            if (doc !== currentDocRef.current || sessionId !== activeRenderSessionRef.current) return;

            // Render TextLayer directly overlaid onto canvas
            const textLayerDiv = textLayerRefs.current[pageNum];
            if (textLayerDiv) {
                textLayerDiv.innerHTML = '';
                textLayerDiv.style.width = `${cssWidth}px`;
                textLayerDiv.style.height = `${cssHeight}px`;
                textLayerDiv.style.setProperty('--scale-factor', textViewport.scale);

                const textContent = await page.getTextContent();
                if (doc !== currentDocRef.current || sessionId !== activeRenderSessionRef.current) return;

                if (textContent && textContent.items && textContent.items.length > 0) {
                    const textTask = pdfjsLib.renderTextLayer({
                        textContentSource: textContent,
                        container: textLayerDiv,
                        viewport: textViewport,
                    });
                    textLayerTasksRef.current[pageNum] = textTask;
                    await textTask.promise;
                    delete textLayerTasksRef.current[pageNum];
                }
            }

            if (doc === currentDocRef.current && sessionId === activeRenderSessionRef.current) {
                renderedPagesRef.current[pageNum] = currentScale;
                setRenderedPages(prev => ({ ...prev, [pageNum]: true }));
            }
        } catch (err) {
            if (doc !== currentDocRef.current || err?.name === 'RenderingCancelledException') return;
            console.error(`Page ${pageNum} render error:`, err);
        } finally {
            renderingPagesRef.current.delete(pageNum);
        }
    }, []);

    // Sequential queue runner prioritizing initialPage and visible pages
    const processRenderQueue = useCallback(async (doc, currentScale, sessionId) => {
        if (!doc || doc !== currentDocRef.current) return;
        if (sessionId !== activeRenderSessionRef.current) return;
        if (activeQueueSessionRef.current === sessionId) return;

        activeQueueSessionRef.current = sessionId;
        try {
            while (
                renderQueueRef.current.length > 0 &&
                sessionId === activeRenderSessionRef.current &&
                doc === currentDocRef.current
            ) {
                const nextPage = renderQueueRef.current.shift();
                if (!nextPage || nextPage < 1 || nextPage > doc.numPages) continue;
                if (renderedPagesRef.current[nextPage] === currentScale) continue;
                await renderSinglePage(nextPage, doc, currentScale, sessionId);
            }
        } finally {
            if (activeQueueSessionRef.current === sessionId) {
                activeQueueSessionRef.current = 0;
            }
        }
    }, [renderSinglePage]);

    const enqueuePages = useCallback((pages, prioritize = false) => {
        if (!pdfDoc || pdfDoc !== currentDocRef.current || useNative) return;
        const sessionId = activeRenderSessionRef.current;
        const uniqueValid = pages.filter(
            p => p >= 1 && p <= pdfDoc.numPages && renderedPagesRef.current[p] !== scale && !renderingPagesRef.current.has(p)
        );
        if (uniqueValid.length > 0) {
            const existing = renderQueueRef.current.filter(p => !uniqueValid.includes(p));
            renderQueueRef.current = prioritize
                ? [...uniqueValid, ...existing]
                : [...existing, ...uniqueValid];
        }

        if (renderQueueRef.current.length > 0 && activeQueueSessionRef.current !== sessionId) {
            processRenderQueue(pdfDoc, scale, sessionId);
        }
    }, [pdfDoc, useNative, scale, processRenderQueue]);

    // When scale or pdfDoc changes, clear rendered state and immediately queue target + visible pages
    useEffect(() => {
        if (useNative || !pdfDoc || pdfDoc !== currentDocRef.current || numPages === 0) return;

        cancelAllRenderTasks();
        renderedPagesRef.current = {};
        setRenderedPages({});

        const targetPage = Math.min(latestTargetPageRef.current, numPages);
        const priorityBatch = [
            targetPage,
            targetPage + 1,
            targetPage - 1,
            ...Array.from(visiblePagesRef.current)
        ].filter((p, idx, arr) => p >= 1 && p <= numPages && arr.indexOf(p) === idx);

        const sessionId = activeRenderSessionRef.current;
        renderQueueRef.current = priorityBatch;
        processRenderQueue(pdfDoc, scale, sessionId);

        return () => {
            cancelAllRenderTasks();
        };
    }, [useNative, pdfDoc, numPages, scale, cancelAllRenderTasks, processRenderQueue]);

    // Lazy page rendering via IntersectionObserver
    useEffect(() => {
        if (useNative || loading || numPages === 0 || !scrollContainerRef.current) return;

        const rootEl = scrollContainerRef.current;
        const observer = new IntersectionObserver(
            (entries) => {
                const newlyVisible = [];
                for (const entry of entries) {
                    const pageNum = Number(entry.target.getAttribute('data-page-num'));
                    if (!pageNum) continue;
                    if (entry.isIntersecting) {
                        visiblePagesRef.current.add(pageNum);
                        newlyVisible.push(pageNum);
                    } else {
                        visiblePagesRef.current.delete(pageNum);
                    }
                }
                if (newlyVisible.length > 0) {
                    enqueuePages(newlyVisible, true);
                }
            },
            {
                root: rootEl,
                rootMargin: '650px 0px',
                threshold: 0.01
            }
        );

        for (let p = 1; p <= numPages; p++) {
            const el = pageWrapperRefs.current[p];
            if (el) observer.observe(el);
        }

        return () => observer.disconnect();
    }, [useNative, loading, numPages, scale, enqueuePages]);

    // Smoothly scroll directly to the highlighted region on targetPage (or top of targetPage)
    const scrollToTargetRegion = useCallback((targetPage, highlightObj) => {
        const scrollEl = scrollContainerRef.current;
        const wrapperEl = pageWrapperRefs.current[targetPage];
        if (!scrollEl || !wrapperEl) return;

        const containerRect = scrollEl.getBoundingClientRect();
        const wrapperRect = wrapperEl.getBoundingClientRect();
        const wrapperOffsetTop = (wrapperRect.top - containerRect.top) + scrollEl.scrollTop;

        if (highlightObj?.region) {
            const pageHeight =
                wrapperRect.height ||
                pageDimensionsRef.current[targetPage]?.height ||
                Math.floor(basePageViewportRef.current.height * scaleRef.current);
            const regionOffsetPx = (highlightObj.region.topPct / 100) * pageHeight;
            const comfortTopPad = Math.max(44, scrollEl.clientHeight * 0.22);
            const targetScrollTop = Math.max(0, wrapperOffsetTop + regionOffsetPx - comfortTopPad);
            scrollEl.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
        } else {
            scrollEl.scrollTo({ top: Math.max(0, wrapperOffsetTop - 10), behavior: 'smooth' });
        }
    }, []);

    // Extract text matches & compute highlights for initialPage, then auto-scroll to region
    useEffect(() => {
        if (useNative || loading || !pdfDoc || pdfDoc !== currentDocRef.current || numPages === 0) return;

        const doc = pdfDoc;
        const targetPage = Math.min(numericInitialPage, numPages);
        enqueuePages([targetPage, targetPage + 1, targetPage - 1], true);

        let isCancelled = false;

        const locateAndScroll = async () => {
            try {
                let match = null;
                if (Array.isArray(highlightQueries) && highlightQueries.length > 0) {
                    if (doc !== currentDocRef.current) return;
                    const page = await doc.getPage(targetPage);
                    if (isCancelled || doc !== currentDocRef.current) return;
                    const baseViewport = page.getViewport({ scale: 1.0 });
                    const textContent = await page.getTextContent();
                    if (isCancelled || doc !== currentDocRef.current) return;
                    match = findHighlightsOnPage(
                        textContent?.items || [],
                        baseViewport,
                        highlightQueries,
                        pdfjsLib.Util?.transform
                    );
                }

                if (isCancelled || doc !== currentDocRef.current) return;
                setPageHighlights(match ? { [targetPage]: match } : {});
                setHighlightCheckedKey(currentJumpKey);
                if (match) {
                    setPulseKey(k => k + 1);
                }

                requestAnimationFrame(() => {
                    if (isCancelled || doc !== currentDocRef.current) return;
                    lastAutoScrolledKeyRef.current = currentJumpKey;
                    scrollToTargetRegion(targetPage, match);
                });
            } catch (err) {
                if (doc !== currentDocRef.current || isCancelled) return;
                console.warn(`Highlight lookup failed on page ${targetPage}:`, err);
                setPageHighlights({});
                setHighlightCheckedKey(currentJumpKey);
                requestAnimationFrame(() => {
                    if (!isCancelled && doc === currentDocRef.current) scrollToTargetRegion(targetPage, null);
                });
            }
        };

        locateAndScroll();

        return () => {
            isCancelled = true;
        };
    }, [useNative, loading, pdfDoc, numPages, numericInitialPage, currentJumpKey, highlightQueries, enqueuePages, scrollToTargetRegion]);

    const handleZoomIn = () => {
        userZoomedRef.current = true;
        setScale(prev => Math.min(Number((prev + 0.15).toFixed(2)), 2.5));
    };

    const handleZoomOut = () => {
        userZoomedRef.current = true;
        setScale(prev => Math.max(Number((prev - 0.15).toFixed(2)), 0.4));
    };

    const handleResetZoom = () => {
        userZoomedRef.current = false;
        setScale(fitWidthScale);
    };

    const pageHref = numericInitialPage > 1 ? `${safeUrl}#page=${numericInitialPage}` : safeUrl;
    const activeTargetHighlight = pageHighlights[Math.min(numericInitialPage, Math.max(1, numPages))] || null;
    const hasFinishedHighlightCheck = highlightCheckedKey === currentJumpKey;

    // -------------------------------------------------------------
    // 1. Native Desktop PDF Viewer (Standard Chrome/Edge reader)
    // -------------------------------------------------------------
    if (useNative) {
        const iframeSrc = pageHref;
        const containerClasses = hideToolbar
            ? 'flex flex-col h-full w-full bg-white overflow-hidden'
            : `flex flex-col h-full w-full bg-white border border-[#E8E4D9] overflow-hidden shadow-sm ${compact ? 'rounded-xl' : 'rounded-2xl'}`;
        return (
            <div className={containerClasses}>
                {/* Header & Controls Toolbar */}
                {!hideToolbar && (
                    <div className="bg-white/95 backdrop-blur-sm border-b border-[#E8E4D9] px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3 shrink-0 z-10">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="text-xs font-bold text-[#3A4A40] uppercase tracking-wider flex items-center gap-1.5 truncate">
                                <FileText className="w-4 h-4 text-[#839788] shrink-0" />
                                <span className="truncate">{title || 'Dokument'}</span>
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                            {extraActions}

                            {/* Open in new tab */}
                            <a
                                href={pageHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 sm:px-3 py-1.5 bg-white border border-[#E8E4D9] text-[#3A4A40] hover:bg-[#F2F6F3] rounded-xl transition-colors shadow-2xs font-medium text-xs flex items-center gap-1.5 cursor-pointer"
                                title="Åbn PDF i ny browserfane"
                            >
                                <ExternalLink className="w-3.5 h-3.5 text-[#839788]" />
                                <span className="hidden sm:inline">Åbn i ny fane</span>
                            </a>

                            {/* Download button */}
                            <a
                                href={safeUrl}
                                download={downloadName || true}
                                className="px-2.5 sm:px-3 py-1.5 bg-[#839788] text-white hover:bg-[#6A7A6E] rounded-xl transition-colors shadow-2xs font-medium text-xs flex items-center gap-1.5 cursor-pointer"
                                title="Hent original PDF til din enhed"
                            >
                                <Download className="w-3.5 h-3.5" />
                                <span>Hent PDF</span>
                            </a>
                        </div>
                    </div>
                )}

                {/* Minimal fallback toggle bar when embedded via SplitPdfPane / SourcePdfDrawer */}
                {hideToolbar && (
                    <div className="bg-[#FBF9F4] border-b border-[#E8E4D9] px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] shrink-0">
                        <span className="text-[#6E6A60] font-medium truncate">
                            Browser-PDF (standardlæser · uden markering)
                        </span>
                        <button
                            type="button"
                            onClick={() => setNativeOverride(false)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-300 text-amber-900 hover:bg-amber-100 font-semibold transition-colors cursor-pointer shrink-0"
                            title="Skift tilbage til visning med tekstmarkering"
                        >
                            <Target className="w-3 h-3 text-amber-700" />
                            <span>Markeringsvisning</span>
                        </button>
                    </div>
                )}

                {/* Direct Native PDF Frame */}
                <div className={`flex-1 w-full h-full bg-white ${compact || hideToolbar ? 'min-h-0' : 'min-h-[600px]'}`}>
                    <iframe
                        key={iframeSrc}
                        src={iframeSrc}
                        className={`w-full h-full border-0 ${compact || hideToolbar ? 'min-h-0' : 'min-h-[600px]'}`}
                        title={title || "PDF Document"}
                    />
                </div>
            </div>
        );
    }

    // -------------------------------------------------------------
    // 2. Interactive Canvas Viewer (with lazy rendering + text layer + clinical highlight overlay)
    // -------------------------------------------------------------
    return (
        <div
            ref={containerRef}
            className={
                hideToolbar
                    ? 'flex flex-col h-full w-full bg-[#F4F2EB] overflow-hidden'
                    : `flex flex-col h-full w-full bg-[#F4F2EB] border border-[#E8E4D9] overflow-hidden shadow-sm ${compact ? 'rounded-xl' : 'rounded-2xl'}`
            }
        >
            {/* Scoped CSS to ensure textLayer stays above highlights and highlight animations pulse crisply */}
            <style>{`
                .pdf-page-wrapper {
                    position: relative !important;
                }
                @keyframes pdfHighlightPulse {
                    0% {
                        box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.45);
                        background-color: rgba(251, 191, 36, 0.28);
                    }
                    60% {
                        box-shadow: 0 0 0 8px rgba(217, 119, 6, 0);
                        background-color: rgba(251, 191, 36, 0.16);
                    }
                    100% {
                        box-shadow: 0 0 0 0 rgba(217, 119, 6, 0);
                        background-color: rgba(251, 191, 36, 0.12);
                    }
                }
                .pdf-highlight-region {
                    position: absolute;
                    background-color: rgba(251, 191, 36, 0.12);
                    border-left: 4px solid #D97706;
                    border-radius: 6px;
                    pointer-events: none;
                    animation: pdfHighlightPulse 1.4s ease-out 1;
                }
                .pdf-highlight-box {
                    position: absolute;
                    background-color: rgba(253, 224, 71, 0.45);
                    box-shadow: inset 0 -1.5px 0 rgba(217, 119, 6, 0.55);
                    border-radius: 3px;
                    mix-blend-mode: multiply;
                    pointer-events: none;
                }
                .pdf-page-wrapper .textLayer {
                    position: absolute !important;
                    text-align: initial !important;
                    left: 0 !important;
                    top: 0 !important;
                    right: 0 !important;
                    bottom: 0 !important;
                    overflow: hidden !important;
                    opacity: 1 !important;
                    line-height: 1 !important;
                    -webkit-text-size-adjust: none !important;
                    -moz-text-size-adjust: none !important;
                    text-size-adjust: none !important;
                    forced-color-adjust: none !important;
                    transform-origin: 0 0 !important;
                    z-index: 10 !important;
                    user-select: text !important;
                    -webkit-user-select: text !important;
                }
                .pdf-page-wrapper .textLayer :is(span, br) {
                    color: transparent !important;
                    position: absolute !important;
                    white-space: pre !important;
                    cursor: text !important;
                    transform-origin: 0% 0% !important;
                }
                .pdf-page-wrapper .textLayer span.markedContent {
                    top: 0 !important;
                    height: 0 !important;
                }
                .pdf-page-wrapper .textLayer ::selection {
                    background: rgba(59, 130, 246, 0.35) !important;
                    color: transparent !important;
                }
                .pdf-page-wrapper .textLayer ::-moz-selection {
                    background: rgba(59, 130, 246, 0.35) !important;
                    color: transparent !important;
                }
                .pdf-page-wrapper .textLayer .endOfContent {
                    display: block !important;
                    position: absolute !important;
                    inset: 100% 0 0 !important;
                    z-index: -1 !important;
                    cursor: default !important;
                    user-select: none !important;
                    -webkit-user-select: none !important;
                }
            `}</style>

            {/* Full Header & Controls Toolbar (when not embedded in SplitPdfPane / SourcePdfDrawer) */}
            {!hideToolbar && (
                <div className="bg-white/95 backdrop-blur-sm border-b border-[#E8E4D9] px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 sm:gap-3 shrink-0 z-10">
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs font-bold text-[#3A4A40] uppercase tracking-wider flex items-center gap-1.5 truncate">
                            <FileText className="w-4 h-4 text-[#839788] shrink-0" />
                            <span className="truncate">{title || 'Dokument'}</span>
                        </span>
                        {numPages > 0 && (
                            <span className="text-[11px] bg-[#E2E8DF] text-[#3A4A40] font-semibold px-2 py-0.5 rounded-full shrink-0">
                                {numPages} {numPages === 1 ? 'side' : 'sider'}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        {extraActions}

                        {/* Zoom controls */}
                        <div className="flex items-center bg-[#F9F8F6] border border-[#E8E4D9] rounded-xl p-0.5">
                            <button
                                onClick={handleZoomOut}
                                title="Zoom ud"
                                disabled={loading || !!error}
                                className="p-1.5 hover:bg-white text-[#3A4A40] rounded-lg transition-colors disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomOut className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleResetZoom}
                                title="Nulstil / Tilpas til bredde"
                                disabled={loading || !!error}
                                className="px-2 sm:px-2.5 py-1 text-xs font-bold text-[#3A4A40] hover:bg-white rounded-lg transition-colors disabled:opacity-40 cursor-pointer min-w-[48px] sm:min-w-[52px] text-center"
                            >
                                {Math.round(scale * 100)}%
                            </button>
                            <button
                                onClick={handleZoomIn}
                                title="Zoom ind"
                                disabled={loading || !!error}
                                className="p-1.5 hover:bg-white text-[#3A4A40] rounded-lg transition-colors disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomIn className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Open in new tab */}
                        <a
                            href={pageHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 sm:px-3 py-1.5 bg-white border border-[#E8E4D9] text-[#3A4A40] hover:bg-[#F2F6F3] rounded-xl transition-colors shadow-2xs font-medium text-xs flex items-center gap-1.5 cursor-pointer"
                            title="Åbn PDF i ny browserfane"
                        >
                            <ExternalLink className="w-3.5 h-3.5 text-[#839788]" />
                            <span className="hidden sm:inline">Åbn i ny fane</span>
                        </a>

                        {/* Download button */}
                        <a
                            href={safeUrl}
                            download={downloadName || true}
                            className="px-2.5 sm:px-3 py-1.5 bg-[#839788] text-white hover:bg-[#6A7A6E] rounded-xl transition-colors shadow-2xs font-medium text-xs flex items-center gap-1.5 cursor-pointer"
                            title="Hent original PDF til din enhed"
                        >
                            <Download className="w-3.5 h-3.5" />
                            <span>Hent PDF</span>
                        </a>
                    </div>
                </div>
            )}

            {/* Slim canvas sub-toolbar when embedded (SplitPdfPane / SourcePdfDrawer) */}
            {hideToolbar && (
                <div className="bg-[#FBF9F4] border-b border-[#E8E4D9] px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-1.5 text-[11px] shrink-0 z-10">
                    <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-white border border-[#E8E4D9] text-[#3A4A40] font-bold shrink-0">
                            Side {numericInitialPage}{numPages > 0 ? ` / ${numPages}` : ''}
                        </span>

                        {activeTargetHighlight && (
                            <button
                                type="button"
                                data-testid="pdf-highlight-pill"
                                onClick={() => scrollToTargetRegion(Math.min(numericInitialPage, Math.max(1, numPages)), activeTargetHighlight)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100/90 border border-amber-300 text-amber-950 hover:bg-amber-200/80 font-semibold transition-colors cursor-pointer max-w-[190px] sm:max-w-[240px]"
                                title={`Rul direkte til markering for "${activeTargetHighlight.matchedTerm}" på side ${numericInitialPage}`}
                            >
                                <Target className="w-3 h-3 text-amber-700 shrink-0" />
                                <span className="truncate">
                                    Markeret: &ldquo;{activeTargetHighlight.matchedTerm}&rdquo;
                                </span>
                            </button>
                        )}

                        {!activeTargetHighlight && hasFinishedHighlightCheck && (
                            <span
                                data-testid="pdf-highlight-fallback-note"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F2F6F3] border border-[#E8E4D9] text-[#6E6A60] font-medium truncate max-w-[210px] sm:max-w-[260px]"
                            >
                                <Eye className="w-3 h-3 text-[#839788] shrink-0" />
                                <span className="truncate">Side {numericInitialPage} · Se afsnit/diagram på siden</span>
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <div className="flex items-center bg-white border border-[#E8E4D9] rounded-lg p-0.5">
                            <button
                                type="button"
                                onClick={handleZoomOut}
                                title="Zoom ud"
                                disabled={loading || !!error}
                                className="p-1 hover:bg-[#F4F2EB] text-[#3A4A40] rounded transition-colors disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomOut className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={handleResetZoom}
                                title="Tilpas til bredde"
                                disabled={loading || !!error}
                                className="px-1.5 py-0.5 text-[11px] font-bold text-[#3A4A40] hover:bg-[#F4F2EB] rounded transition-colors disabled:opacity-40 cursor-pointer min-w-[40px] text-center"
                            >
                                {Math.round(scale * 100)}%
                            </button>
                            <button
                                type="button"
                                onClick={handleZoomIn}
                                title="Zoom ind"
                                disabled={loading || !!error}
                                className="p-1 hover:bg-[#F4F2EB] text-[#3A4A40] rounded transition-colors disabled:opacity-40 cursor-pointer"
                            >
                                <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        {hasNativePdf && (
                            <button
                                type="button"
                                onClick={() => setNativeOverride(true)}
                                className="px-2 py-1 rounded-lg bg-white border border-[#E8E4D9] text-[#3A4A40] hover:bg-[#F2F6F3] font-medium transition-colors cursor-pointer"
                                title="Skift til browserens indbyggede PDF-læser"
                            >
                                Browser-PDF
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Document display scroll container */}
            <div ref={scrollContainerRef} className="relative flex-1 overflow-auto p-3 sm:p-5 flex flex-col items-center">
                {loading && (
                    <div className="flex flex-col items-center justify-center py-24 text-[#839788] gap-3">
                        <div className="w-9 h-9 border-3 border-[#839788] border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-sm font-semibold">Indlæser PDF-dokument...</p>
                    </div>
                )}

                {error && (
                    <div className="p-6 bg-white border border-amber-200 rounded-2xl max-w-md text-center shadow-sm my-10">
                        <AlertCircle className="w-10 h-10 text-amber-600 mx-auto mb-3" />
                        <h4 className="font-bold text-[#3A4A40] text-base mb-1">Visning ikke tilgængelig direkte</h4>
                        <p className="text-xs text-[#839788] mb-4 leading-relaxed">{error}</p>
                        <div className="flex justify-center gap-3">
                            <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 bg-[#839788] text-white px-4 py-2 rounded-xl hover:bg-[#6A7A6E] transition-colors font-medium text-xs shadow-sm"
                            >
                                <ExternalLink className="w-3.5 h-3.5" /> Åbn PDF i ny fane
                            </a>
                            <a
                                href={safeUrl}
                                download={downloadName || true}
                                className="flex items-center gap-1.5 bg-white border border-[#E8E4D9] text-[#3A4A40] px-4 py-2 rounded-xl hover:bg-[#F2F6F3] transition-colors font-medium text-xs shadow-sm"
                            >
                                <Download className="w-3.5 h-3.5" /> Hent fil
                            </a>
                        </div>
                    </div>
                )}

                {!loading && !error && numPages > 0 && (
                    <div className="flex flex-col items-center w-full max-w-full">
                        {Array.from({ length: numPages }, (_, index) => {
                            const pageNum = index + 1;
                            const isRendered = renderedPages[pageNum];
                            const dimensions = pageDimensions[pageNum];
                            const pageHighlight = pageHighlights[pageNum];
                            return (
                                <div
                                    key={pageNum}
                                    data-page-num={pageNum}
                                    ref={el => (pageWrapperRefs.current[pageNum] = el)}
                                    className="pdf-page-wrapper mb-5 shadow-md rounded-xl overflow-hidden bg-white ring-1 ring-[#E8E4D9] shrink-0 min-h-[250px] select-text"
                                    style={{
                                        width: dimensions?.width ? `${dimensions.width}px` : undefined,
                                        height: dimensions?.height ? `${dimensions.height}px` : undefined,
                                    }}
                                >
                                    <div className="absolute top-2 right-2 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full pointer-events-none z-20">
                                        Side {pageNum} af {numPages}
                                    </div>
                                    {!isRendered && (
                                        <div className="absolute inset-0 p-8 flex items-center justify-center gap-2 text-xs text-[#839788] bg-white/90 z-1">
                                            <div className="w-4 h-4 border-2 border-[#839788] border-t-transparent rounded-full animate-spin"></div>
                                            <span>Gengiver side {pageNum}...</span>
                                        </div>
                                    )}
                                    <canvas
                                        ref={el => (canvasRefs.current[pageNum] = el)}
                                        className={`block transition-opacity duration-200 ${isRendered ? 'opacity-100' : 'opacity-0'}`}
                                    />

                                    {/* Clinical citation highlight overlay (underneath textLayer z-10) */}
                                    {pageHighlight && (
                                        <div
                                            key={`${pageNum}-${pulseKey}`}
                                            className="pdf-highlight-layer absolute top-0 left-0 pointer-events-none z-4"
                                            style={{
                                                width: dimensions?.width ? `${dimensions.width}px` : '100%',
                                                height: dimensions?.height ? `${dimensions.height}px` : '100%',
                                            }}
                                        >
                                            {pageHighlight.region && (
                                                <div
                                                    className="pdf-highlight-region"
                                                    style={{
                                                        left: `${pageHighlight.region.leftPct}%`,
                                                        top: `${pageHighlight.region.topPct}%`,
                                                        width: `${pageHighlight.region.widthPct}%`,
                                                        height: `${pageHighlight.region.heightPct}%`,
                                                    }}
                                                />
                                            )}
                                            {pageHighlight.boxes?.map((box, bIdx) => (
                                                <div
                                                    key={bIdx}
                                                    className="pdf-highlight-box"
                                                    style={{
                                                        left: `${box.leftPct}%`,
                                                        top: `${box.topPct}%`,
                                                        width: `${box.widthPct}%`,
                                                        height: `${box.heightPct}%`,
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}

                                    <div
                                        ref={el => (textLayerRefs.current[pageNum] = el)}
                                        className="textLayer"
                                        style={{
                                            width: dimensions?.width ? `${dimensions.width}px` : undefined,
                                            height: dimensions?.height ? `${dimensions.height}px` : undefined,
                                        }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

import React, { useEffect } from 'react';
import PdfViewer from './PdfViewer';
import { BookOpen, Download, ExternalLink, FileText, X } from './Icons';
import { resolvePdfUrl } from './SourceCitation';

export function SourcePdfDrawer({
    isOpen,
    onClose,
    pdfUrl,
    title,
    page = 1,
    sectionLabel = '',
    pdfs = [],
    onSelectPdf,
    highlightQueries = [],
    jumpNonce = 0
}) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !pdfUrl) return null;

    const resolvedUrl = resolvePdfUrl(pdfUrl);
    const numericPage = Number(page) > 0 ? Number(page) : 1;
    const encodedUrl = encodeURI(decodeURI(resolvedUrl));
    const directPageHref = numericPage > 1 ? `${encodedUrl}#page=${numericPage}` : encodedUrl;

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[1px] animate-in fade-in duration-150"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`Kildeverifikation: ${title || 'Originaldokument'}`}
        >
            <div
                className="w-full md:w-[75vw] lg:w-[60vw] max-w-4xl h-full bg-slate-100 shadow-2xl border-l border-slate-300 flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Matching Dark Clinical Topbar */}
                <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold font-mono shrink-0">
                            <BookOpen className="w-3 h-3" />
                            Side {numericPage}
                        </span>
                        <div className="min-w-0">
                            <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                                {title || 'Originalt kilde-dokument'}
                            </h3>
                            {sectionLabel && (
                                <p className="text-[11px] text-slate-300 truncate">{sectionLabel}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        <a
                            href={directPageHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold transition-colors"
                            title={`Åbn side ${numericPage} i ny fane`}
                        >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Åbn s. {numericPage}</span>
                        </a>
                        <a
                            href={encodedUrl}
                            download={true}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs font-semibold transition-colors"
                            title="Hent PDF"
                        >
                            <Download className="w-3.5 h-3.5" />
                        </a>
                        <button
                            type="button"
                            onClick={onClose}
                            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors cursor-pointer"
                            title="Luk kildevisning (Esc)"
                            aria-label="Luk kildevisning"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Multi-PDF Quick Switcher */}
                {pdfs && pdfs.length > 1 && (
                    <div className="bg-slate-200/80 border-b border-slate-300 px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 shrink-0 mr-1">
                            Kilder:
                        </span>
                        {pdfs.map((p, idx) => {
                            const pUrl = resolvePdfUrl(p.url);
                            const isActive = pUrl === resolvedUrl;
                            return (
                                <button
                                    key={p.id || idx}
                                    type="button"
                                    onClick={() => onSelectPdf && onSelectPdf(p)}
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors shrink-0 cursor-pointer ${
                                        isActive
                                            ? 'bg-white text-slate-950 border-slate-400'
                                            : 'bg-slate-100/80 text-slate-600 border-transparent hover:bg-white'
                                    }`}
                                >
                                    <FileText className="w-3 h-3 shrink-0" />
                                    <span>{p.shortTitle || p.title}</span>
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Embedded PDF Reader */}
                <div className="flex-1 min-h-0 flex flex-col bg-white">
                    <PdfViewer
                        url={resolvedUrl}
                        title={title}
                        initialPage={numericPage}
                        compact={true}
                        hideToolbar={true}
                        preferCanvas={true}
                        highlightQueries={highlightQueries}
                        jumpNonce={jumpNonce}
                    />
                </div>
            </div>
        </div>
    );
}

export default SourcePdfDrawer;

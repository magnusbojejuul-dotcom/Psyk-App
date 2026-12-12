import React from 'react';
import PdfViewer from './PdfViewer';
import { BookOpen, Download, ExternalLink, FileText, Maximize2, Minimize2, X } from './Icons';
import { resolvePdfUrl } from './SourceCitation';

export function SplitPdfPane({
    url,
    title,
    page = 1,
    sectionLabel = '',
    pdfs = [],
    onSelectPdf,
    onCollapse,
    isExpanded = false,
    onToggleExpand,
    highlightQueries = [],
    jumpNonce = 0
}) {
    if (!url) return null;

    const resolvedUrl = resolvePdfUrl(url);
    const numericPage = Number(page) > 0 ? Number(page) : 1;
    const encodedUrl = encodeURI(decodeURI(resolvedUrl));
    const directPageHref = numericPage > 1 ? `${encodedUrl}#page=${numericPage}` : encodedUrl;

    return (
        <aside
            className={`hidden lg:flex flex-col shrink-0 h-full border-l border-slate-300 bg-slate-100 transition-all duration-200 ${
                isExpanded ? 'lg:w-[56%] xl:w-[55%]' : 'lg:w-[43%] xl:w-[46%]'
            }`}
            aria-label="Synkroniseret original-PDF"
        >
            {/* Slim Dark Clinical Topbar */}
            <div className="bg-slate-900 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold font-mono shrink-0">
                        <BookOpen className="w-3 h-3 shrink-0" />
                        Side {numericPage}
                    </span>
                    <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate" title={title}>
                            {title || 'Originalkilde'}
                        </div>
                        {sectionLabel && (
                            <div className="text-[11px] text-slate-300 truncate" title={sectionLabel}>
                                {sectionLabel}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                    <a
                        href={directPageHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-[11px] font-semibold transition-colors"
                        title={`Åbn side ${numericPage} i ny browserfane`}
                    >
                        <ExternalLink className="w-3 h-3" />
                        <span className="hidden xl:inline">Ny fane (s. {numericPage})</span>
                    </a>
                    <a
                        href={encodedUrl}
                        download={true}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 text-[11px] font-semibold transition-colors"
                        title="Hent original PDF"
                    >
                        <Download className="w-3 h-3" />
                    </a>
                    {onToggleExpand && (
                        <button
                            type="button"
                            onClick={onToggleExpand}
                            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-colors cursor-pointer"
                            title={isExpanded ? 'Standard Split-View bredde' : 'Udvid PDF-panel'}
                            aria-label={isExpanded ? 'Standard bredde' : 'Udvid PDF-panel'}
                        >
                            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                        </button>
                    )}
                    {onCollapse && (
                        <button
                            type="button"
                            onClick={onCollapse}
                            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                            title="Skjul Split-View PDF"
                            aria-label="Skjul Split-View PDF"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Multi-PDF Switcher Tabs */}
            {pdfs && pdfs.length > 1 && (
                <div className="bg-slate-200/80 border-b border-slate-300 px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 shrink-0 mr-1">
                        Kilder ({pdfs.length}):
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
                                        ? 'bg-white text-slate-950 border-slate-400 shadow-2xs'
                                        : 'bg-slate-100/80 text-slate-600 border-transparent hover:bg-white hover:text-slate-900'
                                }`}
                            >
                                <FileText className="w-3 h-3 shrink-0" />
                                <span>{p.shortTitle || p.title}</span>
                                {p.pages ? <span className="text-[10px] text-slate-400 font-mono">({p.pages} s.)</span> : null}
                            </button>
                        );
                    })}
                </div>
            )}

            {/* Embedded Live Original PDF */}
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
        </aside>
    );
}

export default SplitPdfPane;

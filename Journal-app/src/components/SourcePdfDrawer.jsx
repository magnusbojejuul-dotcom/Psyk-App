import React, { useEffect } from 'react';
import PdfViewer from './PdfViewer';
import { BookOpen, ExternalLink, FileText, X } from './Icons';

export function SourcePdfDrawer({
    isOpen,
    onClose,
    pdfUrl,
    title,
    page = 1,
    sectionLabel = '',
    pdfs = [],
    onSelectPdf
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

    if (!isOpen) return null;

    const resolveUrl = (rawUrl) => {
        if (!rawUrl) return '';
        if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) return rawUrl;
        const base = import.meta.env.BASE_URL || '/';
        if (rawUrl.startsWith(base)) return rawUrl;
        const clean = rawUrl.startsWith('/') ? rawUrl.slice(1) : rawUrl;
        return `${base}${clean}`;
    };

    const resolvedUrl = resolveUrl(pdfUrl);
    const numericPage = Number(page) > 0 ? Number(page) : 1;
    const directPageHref = numericPage > 1 ? `${encodeURI(decodeURI(resolvedUrl))}#page=${numericPage}` : encodeURI(decodeURI(resolvedUrl));

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-[2px] animate-in fade-in duration-200"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={`Kildeverifikation: ${title || 'Originaldokument'}`}
        >
            <div
                className="w-full md:w-[68vw] lg:w-[56vw] xl:w-[50vw] max-w-4xl h-full bg-[#FAF9F6] shadow-2xl border-l border-[#E8E4D9] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top Header */}
                <div className="bg-white border-b border-[#E8E4D9] px-4 sm:px-5 py-3.5 shrink-0 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200 text-[11px] font-bold">
                                    <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                                    Originalkilde · Side {numericPage}
                                </span>
                                {sectionLabel && (
                                    <span className="text-[11px] font-semibold text-[#5C6B61] bg-[#F2F6F3] border border-[#D9E1DA] px-2.5 py-0.5 rounded-md truncate max-w-full">
                                        {sectionLabel}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-[#3A4A40] truncate">
                                {title || 'Originalt kilde-dokument'}
                            </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <a
                                href={directPageHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#D9E1DA] text-[#3A4A40] hover:bg-[#F2F6F3] text-xs font-semibold transition-colors shadow-2xs"
                                title={`Åbn side ${numericPage} i ny browserfane`}
                            >
                                <ExternalLink className="w-3.5 h-3.5 text-[#839788]" />
                                <span className="hidden sm:inline">Åbn s. {numericPage} i ny fane</span>
                                <span className="sm:hidden">Ny fane</span>
                            </a>
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-2 rounded-xl bg-[#F4F2EB] hover:bg-[#E8E4D9] text-[#3A4A40] transition-colors cursor-pointer"
                                title="Luk kildevisning (Esc)"
                                aria-label="Luk kildevisning"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Multi-PDF Quick Switcher */}
                    {pdfs && pdfs.length > 1 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#839788] shrink-0 mr-1">
                                Kilder:
                            </span>
                            {pdfs.map((p, idx) => {
                                const pUrl = resolveUrl(p.url);
                                const isActive = pUrl === resolvedUrl;
                                return (
                                    <button
                                        key={p.id || idx}
                                        type="button"
                                        onClick={() => onSelectPdf && onSelectPdf(p)}
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors shrink-0 cursor-pointer ${
                                            isActive
                                                ? 'bg-[#3A4A40] text-white border-[#3A4A40]'
                                                : 'bg-[#FAF9F6] text-[#506658] border-[#E8E4D9] hover:bg-white'
                                        }`}
                                    >
                                        <FileText className="w-3 h-3 shrink-0" />
                                        <span>{p.shortTitle || p.title}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Embedded PDF Reader */}
                <div className="flex-1 min-h-0 p-2 sm:p-3 flex flex-col">
                    <PdfViewer
                        url={resolvedUrl}
                        title={title}
                        initialPage={numericPage}
                        compact={true}
                    />
                </div>
            </div>
        </div>
    );
}

export default SourcePdfDrawer;

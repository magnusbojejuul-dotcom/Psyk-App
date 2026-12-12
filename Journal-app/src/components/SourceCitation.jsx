import React from 'react';
import { BookOpen, ExternalLink, FileText, AlertTriangle, Info, CheckCircle, ChevronRight } from './Icons';
import { buildHighlightQueries } from '../utils/pdfHighlightMatcher';

const EVIDENCE_STYLES = {
    strong_for: 'bg-emerald-50 text-emerald-950 border-emerald-300',
    weak_for: 'bg-sky-50 text-sky-950 border-sky-300',
    good_practice: 'bg-slate-100 text-slate-800 border-slate-300',
    weak_against: 'bg-amber-50 text-amber-950 border-amber-300',
    strong_against: 'bg-rose-50 text-rose-950 border-rose-300',
    supplementary: 'bg-slate-50 text-slate-700 border-dashed border-slate-400'
};

export function EvidenceBadge({ evidence, className = '' }) {
    if (!evidence || !evidence.label) return null;
    const style = EVIDENCE_STYLES[evidence.strength] || EVIDENCE_STYLES.good_practice;
    return (
        <span
            className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-semibold leading-tight ${style} ${className}`}
        >
            {evidence.label}
        </span>
    );
}

export function resolvePdfUrl(rawUrl) {
    if (!rawUrl) return '';
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) return rawUrl;
    const base = import.meta.env.BASE_URL || '/';
    if (rawUrl.startsWith(base)) return rawUrl;
    const clean = rawUrl.startsWith('/') ? rawUrl.slice(1) : rawUrl;
    return `${base}${clean}`;
}

export function isSourceRefActive(sourceRef, activeSource, pdfs = []) {
    if (!sourceRef || !activeSource) return false;
    const targetPage = Number(sourceRef.page) > 0 ? Number(sourceRef.page) : 1;
    if (Number(activeSource.page) !== targetPage) return false;
    if (sourceRef.pdfId && activeSource.pdfId) {
        return sourceRef.pdfId === activeSource.pdfId;
    }
    const matched = sourceRef.pdfId ? pdfs.find((p) => p.id === sourceRef.pdfId) : pdfs[0];
    const targetUrl = resolvePdfUrl(sourceRef.url || matched?.url || '');
    return targetUrl && targetUrl === resolvePdfUrl(activeSource.url || '');
}

export function SourcePill({
    sourceRef,
    pdfs = [],
    onOpenSource,
    supplementarySource,
    activeSource,
    highlightContext = null,
    className = ''
}) {
    if (!sourceRef && !supplementarySource) return null;

    const matchedPdf = sourceRef?.pdfId
        ? pdfs.find((p) => p.id === sourceRef.pdfId) || pdfs[0]
        : pdfs[0];

    const targetUrl = sourceRef?.url || matchedPdf?.url || '';
    const targetTitle = sourceRef?.title || matchedPdf?.title || 'Originalkilde';
    const targetPage = Number(sourceRef?.page) > 0 ? Number(sourceRef.page) : 1;
    const active = isSourceRefActive(sourceRef, activeSource, pdfs);

    const handleClick = (e) => {
        e.stopPropagation();
        if (!onOpenSource || !targetUrl) return;
        const queries = buildHighlightQueries({
            sourceRef,
            ...(highlightContext || {}),
            sectionLabel: sourceRef?.label || `Side ${targetPage}`
        });
        onOpenSource({
            pdfId: sourceRef?.pdfId || matchedPdf?.id,
            url: targetUrl,
            title: targetTitle,
            page: targetPage,
            sectionLabel: sourceRef?.label || `Side ${targetPage}`,
            highlightQueries: queries,
            pdfs
        });
    };

    return (
        <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
            {sourceRef && targetUrl && (
                <button
                    type="button"
                    onClick={handleClick}
                    className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-mono font-semibold border transition-colors cursor-pointer text-left ${
                        active
                            ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
                    }`}
                    title={`Vis ${targetTitle}, side ${targetPage} i PDF-panelet`}
                >
                    <BookOpen className={`w-3 h-3 shrink-0 ${active ? 'text-emerald-300' : 'text-slate-600'}`} />
                    <span>{sourceRef.label}</span>
                    <span className={`hidden lg:inline ${active ? 'text-emerald-300' : 'text-slate-500'}`}>→</span>
                </button>
            )}
            {supplementarySource && (
                <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-700 border border-dashed border-slate-400 rounded px-2 py-0.5 text-[11px] font-medium">
                    <Info className="w-3 h-3 text-slate-500 shrink-0" />
                    <span>Supplerende: {supplementarySource}</span>
                </span>
            )}
        </div>
    );
}

const CURRENCY_BADGE = {
    current: {
        label: 'Gældende officiel kilde',
        style: 'bg-emerald-50 text-emerald-950 border-emerald-300',
        Icon: CheckCircle
    },
    nkr_scope: {
        label: 'SST NKR · Punktnedslag',
        style: 'bg-sky-50 text-sky-950 border-sky-300',
        Icon: Info
    },
    older_with_note: {
        label: 'Ældre kilde · Se opdateringsnote',
        style: 'bg-amber-50 text-amber-950 border-amber-300',
        Icon: AlertTriangle
    }
};

export function SourceTrustHeader({
    title,
    subtitle,
    authority,
    publishedDate,
    currencyStatus = 'current',
    currencyNotice,
    pdfs = [],
    externalLinks = [],
    onOpenSource,
    activeSource
}) {
    const statusCfg = CURRENCY_BADGE[currencyStatus] || CURRENCY_BADGE.current;
    const StatusIcon = statusCfg.Icon;
    const activeResolvedUrl = resolvePdfUrl(activeSource?.url || '');
    const primaryPdf = pdfs && pdfs.length > 0 ? pdfs[0] : null;

    return (
        <div className="mb-5 bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3">
            {/* Document Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-600">
                    {authority && <span className="font-bold text-slate-950">{authority}</span>}
                    {authority && publishedDate && <span className="text-slate-300">|</span>}
                    {publishedDate && <span className="font-medium text-slate-700">{publishedDate}</span>}
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded border text-[11px] font-bold ${statusCfg.style}`}>
                    <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                    {statusCfg.label}
                </span>
            </div>

            {/* Title & Scope */}
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Scope / Currency Notice */}
            {currencyNotice && (
                <div
                    className={`border-l-4 px-3.5 py-2.5 text-xs leading-relaxed ${
                        currencyStatus === 'older_with_note'
                            ? 'border-amber-600 bg-amber-50/60 text-amber-950'
                            : 'border-slate-500 bg-slate-50 text-slate-800'
                    }`}
                >
                    {currencyNotice}
                </div>
            )}

            {/* Compact Source Strip + Mobile Open Button */}
            <div className="pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
                        Kilder:
                    </span>
                    {pdfs.map((pdf, idx) => {
                        const isSelected = activeResolvedUrl && activeResolvedUrl === resolvePdfUrl(pdf.url);
                        return (
                            <button
                                key={pdf.id || idx}
                                type="button"
                                onClick={() =>
                                    onOpenSource &&
                                    onOpenSource({
                                        pdfId: pdf.id,
                                        url: pdf.url,
                                        title: pdf.title,
                                        page: 1,
                                        sectionLabel: `${pdf.shortTitle || pdf.title} · Forside`,
                                        pdfs
                                    })
                                }
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-semibold transition-colors cursor-pointer ${
                                    isSelected
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                                }`}
                                title={`Vis ${pdf.title} i PDF-panelet`}
                            >
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                                <span>{pdf.shortTitle || pdf.title}</span>
                                {pdf.pages ? (
                                    <span className={`font-mono text-[11px] ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                                        ({pdf.pages} s.)
                                    </span>
                                ) : null}
                            </button>
                        );
                    })}
                    {externalLinks &&
                        externalLinks.map((link, lIdx) => (
                            <a
                                key={lIdx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-900 bg-white border border-slate-300 hover:bg-slate-50 px-2.5 py-1 rounded transition-colors"
                            >
                                <span>{link.title}</span>
                                <ExternalLink className="w-3 h-3" />
                            </a>
                        ))}
                </div>

                {/* Mobile/Tablet Prominent Trigger (hidden on lg where SplitPdfPane is visible) */}
                {primaryPdf && onOpenSource && (
                    <button
                        type="button"
                        onClick={() =>
                            onOpenSource({
                                pdfId: primaryPdf.id,
                                url: primaryPdf.url,
                                title: primaryPdf.title,
                                page: 1,
                                sectionLabel: `${primaryPdf.shortTitle || primaryPdf.title} · Forside`,
                                pdfs
                            })
                        }
                        className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 text-white text-xs font-bold cursor-pointer"
                    >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Åbn Original-PDF</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>
        </div>
    );
}

export default SourceTrustHeader;

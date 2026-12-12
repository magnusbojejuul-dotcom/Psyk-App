import React from 'react';
import { BookOpen, ExternalLink, FileText, AlertTriangle, Info, CheckCircle, ShieldAlert } from './Icons';

const EVIDENCE_STYLES = {
    strong_for: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    weak_for: 'bg-sky-50 text-sky-900 border-sky-300',
    good_practice: 'bg-slate-100 text-slate-800 border-slate-300',
    weak_against: 'bg-amber-50 text-amber-950 border-amber-300',
    strong_against: 'bg-rose-50 text-rose-900 border-rose-300',
    supplementary: 'bg-indigo-50/70 text-indigo-900 border-dashed border-indigo-300'
};

export function EvidenceBadge({ evidence, className = '' }) {
    if (!evidence || !evidence.label) return null;
    const style = EVIDENCE_STYLES[evidence.strength] || EVIDENCE_STYLES.good_practice;
    return (
        <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[11px] font-bold leading-tight ${style} ${className}`}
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

export function SourcePill({ sourceRef, pdfs = [], onOpenSource, supplementarySource, className = '' }) {
    if (!sourceRef && !supplementarySource) return null;

    const matchedPdf = sourceRef?.pdfId
        ? pdfs.find((p) => p.id === sourceRef.pdfId) || pdfs[0]
        : pdfs[0];

    const targetUrl = sourceRef?.url || matchedPdf?.url || '';
    const targetTitle = sourceRef?.title || matchedPdf?.title || 'Originalkilde';
    const targetPage = Number(sourceRef?.page) > 0 ? Number(sourceRef.page) : 1;

    const handleClick = () => {
        if (!onOpenSource || !targetUrl) return;
        onOpenSource({
            url: targetUrl,
            title: targetTitle,
            page: targetPage,
            sectionLabel: sourceRef?.label || `Side ${targetPage}`,
            pdfs
        });
    };

    return (
        <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
            {sourceRef && targetUrl && (
                <button
                    type="button"
                    onClick={handleClick}
                    className="inline-flex items-center gap-1.5 bg-[#F2F6F3] hover:bg-[#E2E8DF] text-[#2C3F34] border border-[#C8D6CB] rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer text-left"
                    title={`Åbn original PDF (${targetTitle}) på side ${targetPage}`}
                >
                    <BookOpen className="w-3.5 h-3.5 text-[#5D7262] shrink-0" />
                    <span>{sourceRef.label}</span>
                    <ExternalLink className="w-3 h-3 text-[#6E8273] shrink-0" />
                </button>
            )}
            {supplementarySource && (
                <span className="inline-flex items-center gap-1 bg-indigo-50/70 text-indigo-900 border border-dashed border-indigo-300 rounded-lg px-2.5 py-1 text-[11px] font-semibold">
                    <Info className="w-3 h-3 text-indigo-700 shrink-0" />
                    <span>Supplerende: {supplementarySource}</span>
                </span>
            )}
        </div>
    );
}

const CURRENCY_BADGE = {
    current: {
        label: 'Gældende officiel kilde',
        style: 'bg-emerald-50 text-emerald-900 border-emerald-200',
        Icon: CheckCircle
    },
    nkr_scope: {
        label: 'SST NKR · Udvalgte punktnedslag',
        style: 'bg-sky-50 text-sky-900 border-sky-200',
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
    onOpenSource
}) {
    const statusCfg = CURRENCY_BADGE[currencyStatus] || CURRENCY_BADGE.current;
    const StatusIcon = statusCfg.Icon;

    return (
        <div className="mb-8 bg-white border border-[#E8E4D9] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
            {/* Authority, Date & Currency Status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                    {authority && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F2F6F3] border border-[#D9E1DA] text-[#2C3F34] text-xs font-bold">
                            <FileText className="w-3.5 h-3.5 text-[#5D7262]" />
                            {authority}
                        </span>
                    )}
                    {publishedDate && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-[#E8E4D9] text-[#5C6B61] text-xs font-semibold">
                            {publishedDate}
                        </span>
                    )}
                </div>

                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold ${statusCfg.style}`}>
                    <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                    {statusCfg.label}
                </span>
            </div>

            {/* Title & Subtitle */}
            <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#3A4A40] tracking-tight">
                    {title}
                </h2>
                {subtitle && (
                    <p className="text-sm text-[#5C6B61] mt-1.5 leading-relaxed">
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Currency / Scope Notice */}
            {currencyNotice && (
                <div
                    className={`p-3.5 rounded-2xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                        currencyStatus === 'older_with_note'
                            ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                            : 'bg-sky-50/70 border-sky-200 text-sky-950'
                    }`}
                >
                    {currencyStatus === 'older_with_note' ? (
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    ) : (
                        <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    )}
                    <div>{currencyNotice}</div>
                </div>
            )}

            {/* Official Source Documents Grid */}
            <div className="bg-[#FAF9F6] border border-[#E8E4D9] rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-[#5C6B61]">
                        Kildegrundlag & Direkte Verifikation
                    </span>
                    <span className="text-[11px] text-[#839788]">
                        Klik på en sidereference under anbefalingerne for at åbne det eksakte opslag
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {pdfs.map((pdf, idx) => {
                        const resolved = resolvePdfUrl(pdf.url);
                        return (
                            <div
                                key={pdf.id || idx}
                                className="bg-white border border-[#E8E4D9] rounded-xl p-3 flex items-center justify-between gap-3"
                            >
                                <div className="min-w-0">
                                    <div className="text-xs font-bold text-[#3A4A40] truncate" title={pdf.title}>
                                        {pdf.title}
                                    </div>
                                    <div className="text-[11px] text-[#839788] mt-0.5 truncate">
                                        {[pdf.authority, pdf.year, pdf.pages ? `${pdf.pages} s.` : null]
                                            .filter(Boolean)
                                            .join(' · ')}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    {onOpenSource && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                onOpenSource({
                                                    url: pdf.url,
                                                    title: pdf.title,
                                                    page: 1,
                                                    sectionLabel: `${pdf.shortTitle || pdf.title} · Forside`,
                                                    pdfs
                                                })
                                            }
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3A4A40] hover:bg-[#2C3F34] text-white text-xs font-bold transition-colors cursor-pointer"
                                        >
                                            <BookOpen className="w-3.5 h-3.5" />
                                            Verificér i PDF
                                        </button>
                                    )}
                                    <a
                                        href={encodeURI(decodeURI(resolved))}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-1.5 rounded-lg border border-[#E8E4D9] text-[#5C6B61] hover:bg-[#FAF9F6] hover:text-[#3A4A40] transition-colors"
                                        title="Åbn PDF i ny fane"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {externalLinks && externalLinks.length > 0 && (
                    <div className="pt-2 border-t border-[#E8E4D9] flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold text-[#5C6B61]">Ekstern officiel opdatering:</span>
                        {externalLinks.map((link, lIdx) => (
                            <a
                                key={lIdx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2C3F34] bg-white border border-[#C8D6CB] hover:bg-[#F2F6F3] px-2.5 py-1 rounded-lg transition-colors"
                            >
                                <span>{link.title}</span>
                                <ExternalLink className="w-3 h-3 text-[#6E8273]" />
                            </a>
                        ))}
                    </div>
                )}

                <p className="text-[11px] text-[#6D7C72] pt-1 border-t border-[#E8E4D9]/70 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#839788] shrink-0" />
                    <span>
                        Stiplede mærkater med <em>Supplerende</em> markerer praksis- eller doseringsoplysninger fra f.eks. pro.medicin.dk / EMA, som ikke fremgår ordret af primær-PDF&apos;en.
                    </span>
                </p>
            </div>
        </div>
    );
}

export default SourceTrustHeader;

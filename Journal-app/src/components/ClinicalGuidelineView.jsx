import React, { useState } from 'react';
import {
    AlertTriangle, CheckCircle, Info, ShieldAlert,
    Activity, Users, ChevronDown, ChevronUp, Pill, ChevronRight
} from './Icons';
import { renderWithDrugLinks } from '../utils/linkifyDrugs';
import { GUIDELINES_RICH_DATA } from '../data/guidelinesRichData';
import { SourceTrustHeader, SourcePill, EvidenceBadge } from './SourceCitation';

function getDrugLineStyle(line = '') {
    const l = line.toLowerCase();
    if (l.includes('mod') || l.includes('frarådes') || l.includes('ikke rekommanderet') || l.includes('kontraindiceret')) {
        return 'bg-rose-50 text-rose-900 border-rose-200';
    }
    if (l.includes('1.') || (l.includes('rekommanderet') && !l.includes('særlige') && !l.includes('ikke'))) {
        return 'bg-emerald-50 text-emerald-900 border-emerald-200';
    }
    if (l.includes('2.') || l.includes('overvej')) {
        return 'bg-sky-50 text-sky-900 border-sky-200';
    }
    if (l.includes('supplerende')) {
        return 'bg-indigo-50 text-indigo-900 border-dashed border-indigo-300';
    }
    return 'bg-amber-50 text-amber-950 border-amber-200';
}

export function ClinicalGuidelineView({ guidelineKey, onNavigate, onOpenSource }) {
    const [activeTab, setActiveTab] = useState('algoritme');
    const [activeStepFilter, setActiveStepFilter] = useState('all');
    const [expandedSteps, setExpandedSteps] = useState({});

    const data = GUIDELINES_RICH_DATA[guidelineKey];

    if (!data) {
        return (
            <div className="p-8 text-center text-slate-500">
                <p>Vejledningsdata ikke fundet for {guidelineKey}.</p>
            </div>
        );
    }

    const toggleStep = (index) => {
        setExpandedSteps(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const displayedSteps = activeStepFilter === 'all'
        ? data.algorithm
        : data.algorithm.filter((_, idx) => idx === parseInt(activeStepFilter, 10));

    return (
        <div className="max-w-5xl mx-auto animate-in fade-in duration-300 pb-20">
            {/* Official Source & Provenance Header */}
            <SourceTrustHeader
                title={data.title}
                subtitle={data.subtitle}
                authority={data.authority}
                publishedDate={data.publishedDate}
                currencyStatus={data.currencyStatus}
                currencyNotice={data.currencyNotice}
                pdfs={data.pdfs}
                externalLinks={data.externalLinks}
                onOpenSource={onOpenSource}
            />

            {/* 3 Clinical Takeaways with direct citations */}
            {data.takeaways && data.takeaways.length >= 3 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {data.takeaways.map((tk, idx) => {
                        const palette =
                            idx === 0
                                ? { box: 'bg-emerald-50/70 border-emerald-200', title: 'text-emerald-900', Icon: CheckCircle, iconColor: 'text-emerald-700' }
                                : idx === 1
                                ? { box: 'bg-sky-50/70 border-sky-200', title: 'text-sky-900', Icon: Pill, iconColor: 'text-sky-700' }
                                : { box: 'bg-rose-50/70 border-rose-200', title: 'text-rose-900', Icon: ShieldAlert, iconColor: 'text-rose-700' };
                        const IconComp = palette.Icon;

                        return (
                            <div key={idx} className={`p-4 rounded-2xl border shadow-2xs flex flex-col justify-between gap-3 ${palette.box}`}>
                                <div>
                                    <div className={`flex items-center gap-2 font-black text-xs uppercase tracking-wider mb-1.5 ${palette.title}`}>
                                        <IconComp className={`w-4 h-4 shrink-0 ${palette.iconColor}`} />
                                        <span>{tk.title}</span>
                                    </div>
                                    <p className="text-xs text-[#3A4A40] leading-relaxed">
                                        {renderWithDrugLinks(tk.text, onNavigate)}
                                    </p>
                                </div>
                                {(tk.evidence || tk.sourceRef || tk.supplementarySource) && (
                                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
                                        <EvidenceBadge evidence={tk.evidence} />
                                        <SourcePill
                                            sourceRef={tk.sourceRef}
                                            supplementarySource={tk.supplementarySource}
                                            pdfs={data.pdfs}
                                            onOpenSource={onOpenSource}
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Main Navigation Tabs */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8E4D9] mb-8">
                <div className="flex border-b border-[#E8E4D9] bg-[#FAF9F6] overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveTab('algoritme')}
                        className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'algoritme'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Activity className="w-4 h-4" /> 1. Behandlingsalgoritme
                    </button>
                    {data.medications && data.medications.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('medicin')}
                            className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                                activeTab === 'medicin'
                                    ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                    : 'text-[#6D7C72] hover:bg-white/60'
                            }`}
                        >
                            <Pill className="w-4 h-4" /> 2. Præparatvalg &amp; Doseringer
                        </button>
                    )}
                    {data.monitoring && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('monitorering')}
                            className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                                activeTab === 'monitorering'
                                    ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                    : 'text-[#6D7C72] hover:bg-white/60'
                            }`}
                        >
                            <AlertTriangle className="w-4 h-4" /> 3. Paraklinik &amp; Monitorering
                        </button>
                    )}
                    {data.specialGroups && data.specialGroups.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('saerlige')}
                            className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                                activeTab === 'saerlige'
                                    ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                    : 'text-[#6D7C72] hover:bg-white/60'
                            }`}
                        >
                            <Users className="w-4 h-4" /> 4. Særlige Forholdsregler
                        </button>
                    )}
                </div>

                {/* Tab 1: Behandlingsalgoritme */}
                {activeTab === 'algoritme' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-6 animate-in fade-in duration-200">
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#6D7C72] mr-1 shrink-0">
                                Trin:
                            </span>
                            <button
                                type="button"
                                onClick={() => setActiveStepFilter('all')}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border cursor-pointer ${
                                    activeStepFilter === 'all'
                                        ? 'bg-[#3A4A40] text-white border-[#3A4A40] shadow-2xs'
                                        : 'bg-white text-[#506658] border-[#E2E8DF] hover:bg-slate-50'
                                }`}
                            >
                                Alle trin ({data.algorithm.length})
                            </button>
                            {data.algorithm.map((step, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveStepFilter(idx.toString())}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 border cursor-pointer ${
                                        activeStepFilter === idx.toString()
                                            ? 'bg-[#5D7262] text-white border-[#5D7262] shadow-2xs'
                                            : 'bg-white text-[#506658] border-[#E2E8DF] hover:bg-slate-50'
                                    }`}
                                >
                                    Trin {step.stepNumber || idx + 1}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-5">
                            {displayedSteps.map((step, idx) => {
                                const realIndex = activeStepFilter === 'all' ? idx : parseInt(activeStepFilter, 10);
                                const isExpanded = !!expandedSteps[realIndex];

                                return (
                                    <div
                                        key={realIndex}
                                        className="bg-white rounded-2xl border border-[#E8E4D9] shadow-2xs overflow-hidden"
                                    >
                                        <div className="p-5 sm:p-6">
                                            {/* Header row with Evidence + Direct PDF Citation */}
                                            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 mb-3">
                                                <div className="flex items-start gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-[#F2F6F3] border border-[#C8D6CB] flex items-center justify-center text-[#2C3F34] font-black text-sm shrink-0">
                                                        {step.stepNumber || realIndex + 1}
                                                    </div>
                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B61] bg-[#F2F6F3] px-2.5 py-0.5 rounded-md border border-[#E2E8DF]">
                                                                {step.badge}
                                                            </span>
                                                            <EvidenceBadge evidence={step.evidence} />
                                                        </div>
                                                        <h3 className="font-bold text-base sm:text-lg text-[#3A4A40] mt-1.5">
                                                            {renderWithDrugLinks(step.title, onNavigate)}
                                                        </h3>
                                                    </div>
                                                </div>

                                                <div className="shrink-0">
                                                    <SourcePill
                                                        sourceRef={step.sourceRef}
                                                        supplementarySource={step.supplementarySource}
                                                        pdfs={data.pdfs}
                                                        onOpenSource={onOpenSource}
                                                    />
                                                </div>
                                            </div>

                                            <p className="text-sm text-[#4A5A50] font-medium leading-relaxed mb-4">
                                                {renderWithDrugLinks(step.summary, onNavigate)}
                                            </p>

                                            {step.keyPoints && step.keyPoints.length > 0 && (
                                                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E8E4D9] mb-4">
                                                    <h4 className="text-[11px] font-black uppercase tracking-wider text-[#6D7C72] mb-2">
                                                        Kliniske hovedpunkter
                                                    </h4>
                                                    <ul className="space-y-2">
                                                        {step.keyPoints.map((point, pIdx) => (
                                                            <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#3A4A40] leading-relaxed">
                                                                <span className="text-[#5D7262] font-bold shrink-0 mt-0.5">•</span>
                                                                <span>{renderWithDrugLinks(point, onNavigate)}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {step.action && (
                                                <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-medium mb-3 flex items-start gap-2">
                                                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                                                    <div>
                                                        <span className="font-bold text-emerald-900">Anbefalet handling: </span>
                                                        <span>{renderWithDrugLinks(step.action, onNavigate)}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {step.warning && (
                                                <div className="p-3.5 bg-rose-50/80 rounded-xl border border-rose-200 text-xs sm:text-sm text-rose-950 font-medium mb-3 flex items-start gap-2">
                                                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                                                    <div>
                                                        <span className="font-bold text-rose-900">Sikkerhedsadvarsel: </span>
                                                        <span>{renderWithDrugLinks(step.warning, onNavigate)}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {step.internalNav && onNavigate && (
                                                <div className="mb-3">
                                                    <button
                                                        type="button"
                                                        onClick={() => onNavigate(step.internalNav.target)}
                                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#C8D6CB] hover:bg-[#F2F6F3] text-[#2C3F34] text-xs font-bold transition-colors cursor-pointer"
                                                    >
                                                        <span>{step.internalNav.label}</span>
                                                        <ChevronRight className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            )}

                                            {step.details && (
                                                <div className="pt-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleStep(realIndex)}
                                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5D7262] hover:text-[#2C3F34] transition-colors cursor-pointer"
                                                    >
                                                        {isExpanded ? (
                                                            <>
                                                                <ChevronUp className="w-3.5 h-3.5" />
                                                                Skjul uddybende baggrund
                                                            </>
                                                        ) : (
                                                            <>
                                                                <ChevronDown className="w-3.5 h-3.5" />
                                                                Vis uddybende baggrund &amp; evidens
                                                            </>
                                                        )}
                                                    </button>

                                                    {isExpanded && (
                                                        <div className="mt-3 p-4 bg-[#F2F6F3]/60 rounded-xl border border-[#E2E8DF] text-xs sm:text-sm text-[#3A4A40] leading-relaxed whitespace-pre-line animate-in fade-in duration-150">
                                                            {renderWithDrugLinks(step.details, onNavigate)}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Tab 2: Præparatvalg & Doseringer */}
                {activeTab === 'medicin' && data.medications && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-8 animate-in fade-in duration-200">
                        <div>
                            <h3 className="text-xl font-bold text-[#3A4A40] mb-1">
                                Præparatoversigt &amp; Doseringer
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5C6B61]">
                                Klik på et præparatnavn for at slå op i Psykofarmaka-kataloget, eller klik på sidereferencen for at kontrollere rekommandation og dosis direkte i originalkilden.
                            </p>
                        </div>

                        {data.medications.map((cat, cIdx) => (
                            <div key={cIdx} className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-2">
                                    <h4 className="text-sm font-black uppercase tracking-wider text-[#5C6B61] flex items-center gap-2">
                                        <Pill className="w-4 h-4 text-[#5D7262]" />
                                        {cat.category}
                                    </h4>
                                    {(cat.sourceRef || cat.supplementarySource) && (
                                        <SourcePill
                                            sourceRef={cat.sourceRef}
                                            supplementarySource={cat.supplementarySource}
                                            pdfs={data.pdfs}
                                            onOpenSource={onOpenSource}
                                        />
                                    )}
                                </div>

                                {cat.categoryNote && (
                                    <div className="p-3 rounded-xl bg-indigo-50/60 border border-dashed border-indigo-300 text-xs text-indigo-950 flex items-start gap-2">
                                        <Info className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                                        <span>{cat.categoryNote}</span>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {cat.drugs.map((drug, dIdx) => (
                                        <div
                                            key={dIdx}
                                            className="bg-white p-5 rounded-2xl border border-[#E8E4D9] shadow-2xs flex flex-col justify-between gap-3"
                                        >
                                            <div>
                                                <div className="flex items-start justify-between gap-2 mb-1.5">
                                                    <h5 className="font-bold text-base text-[#3A4A40]">
                                                        {renderWithDrugLinks(drug.name, onNavigate)}
                                                    </h5>
                                                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md uppercase border shrink-0 ${getDrugLineStyle(drug.line)}`}>
                                                        {drug.line}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-[#6D7C72] font-medium mb-3">
                                                    Klasse: {drug.class}
                                                </div>

                                                <div className="grid grid-cols-3 gap-2 p-3 bg-[#FAF9F6] rounded-xl border border-[#E8E4D9]/80 text-xs mb-3">
                                                    <div>
                                                        <span className="block text-[10px] uppercase font-bold text-[#6D7C72]">Start:</span>
                                                        <span className="font-medium text-[#3A4A40]">{drug.startDose}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-[10px] uppercase font-bold text-[#6D7C72]">Mål:</span>
                                                        <span className="font-medium text-[#3A4A40]">{drug.targetDose}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-[10px] uppercase font-bold text-[#6D7C72]">Maks:</span>
                                                        <span className="font-medium text-[#3A4A40]">{drug.maxDose}</span>
                                                    </div>
                                                </div>

                                                {drug.notes && (
                                                    <p className="text-xs text-[#4A5A50] leading-relaxed">
                                                        <span className="font-bold text-[#3A4A40]">Bemærkning: </span>
                                                        {renderWithDrugLinks(drug.notes, onNavigate)}
                                                    </p>
                                                )}
                                            </div>

                                            {(drug.evidence || drug.sourceRef || drug.supplementarySource) && (
                                                <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-[#E8E4D9]/60">
                                                    <EvidenceBadge evidence={drug.evidence} />
                                                    <SourcePill
                                                        sourceRef={drug.sourceRef}
                                                        supplementarySource={drug.supplementarySource}
                                                        pdfs={data.pdfs}
                                                        onOpenSource={onOpenSource}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Tab 3: Paraklinik & Monitorering */}
                {activeTab === 'monitorering' && data.monitoring && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-8 animate-in fade-in duration-200">
                        <div>
                            <h3 className="text-xl font-bold text-[#3A4A40] mb-1">
                                {data.monitoring.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5C6B61]">
                                Obligatoriske blodprøver, kardiologisk overvågning og kliniske scoringsskalaer med kildehenvisning.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.monitoring.items.map((item, mIdx) => (
                                <div key={mIdx} className="bg-white p-5 rounded-2xl border border-[#E8E4D9] shadow-2xs flex flex-col justify-between gap-3">
                                    <div>
                                        <h4 className="font-bold text-sm text-[#3A4A40] flex items-center gap-2 mb-2">
                                            <CheckCircle className="w-4 h-4 text-[#5D7262] shrink-0" />
                                            {item.title}
                                        </h4>
                                        <div className="inline-block text-[11px] font-bold text-[#2C3F34] bg-[#F2F6F3] px-2.5 py-0.5 rounded-md border border-[#C8D6CB] mb-2">
                                            Frekvens: {item.frequency}
                                        </div>
                                        <p className="text-xs text-[#4A5A50] leading-relaxed">
                                            {renderWithDrugLinks(item.description, onNavigate)}
                                        </p>
                                    </div>
                                    {(item.sourceRef || item.supplementarySource) && (
                                        <div className="pt-2 border-t border-[#E8E4D9]/60">
                                            <SourcePill
                                                sourceRef={item.sourceRef}
                                                supplementarySource={item.supplementarySource}
                                                pdfs={data.pdfs}
                                                onOpenSource={onOpenSource}
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {data.monitoring.ratingScales && data.monitoring.ratingScales.length > 0 && (
                            <div>
                                <h4 className="text-sm font-black uppercase tracking-wider text-[#5C6B61] mb-3 flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-[#5D7262]" />
                                    Psykometriske Scoringsskalaer &amp; Målværdier
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                    {data.monitoring.ratingScales.map((scale, sIdx) => (
                                        <div key={sIdx} className="p-4 rounded-xl bg-white border border-[#E8E4D9] shadow-2xs flex flex-col justify-between gap-2.5">
                                            <div>
                                                <span className="font-mono font-bold text-sm text-[#3A4A40] block mb-1">
                                                    {scale.name}
                                                </span>
                                                <span className="text-xs text-[#5C6B61] block mb-2">
                                                    {scale.indication}
                                                </span>
                                                <span className="inline-block text-[11px] font-bold text-[#2C3F34] bg-[#F2F6F3] px-2 py-0.5 rounded border border-[#C8D6CB]">
                                                    Mål: {scale.target}
                                                </span>
                                            </div>
                                            {(scale.sourceRef || scale.supplementarySource) && (
                                                <SourcePill
                                                    sourceRef={scale.sourceRef}
                                                    supplementarySource={scale.supplementarySource}
                                                    pdfs={data.pdfs}
                                                    onOpenSource={onOpenSource}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 4: Særlige Forholdsregler */}
                {activeTab === 'saerlige' && data.specialGroups && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-5 animate-in fade-in duration-200">
                        <div>
                            <h3 className="text-xl font-bold text-[#3A4A40] mb-1">
                                Særlige Grupper &amp; Kliniske Forholdsregler
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5C6B61]">
                                Særlige retningslinjer for gravide, børn/unge, ældre, rusmiddelmisbrug og somatiske risikosituationer.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {data.specialGroups.map((grp, gIdx) => {
                                const isWarning = grp.severity === 'warning' || grp.severity === 'critical';
                                return (
                                    <div
                                        key={gIdx}
                                        className={`p-5 rounded-2xl border shadow-2xs ${
                                            grp.severity === 'critical'
                                                ? 'bg-rose-50/70 border-rose-200'
                                                : isWarning
                                                ? 'bg-amber-50/60 border-amber-200'
                                                : 'bg-white border-[#E8E4D9]'
                                        }`}
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                            <h4 className="font-bold text-base text-[#3A4A40] flex items-center gap-2">
                                                {grp.severity === 'critical' ? (
                                                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                                                ) : isWarning ? (
                                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                                ) : (
                                                    <Info className="w-4 h-4 text-[#5D7262] shrink-0" />
                                                )}
                                                {grp.title}
                                            </h4>
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                <EvidenceBadge evidence={grp.evidence} />
                                                <SourcePill
                                                    sourceRef={grp.sourceRef}
                                                    supplementarySource={grp.supplementarySource}
                                                    pdfs={data.pdfs}
                                                    onOpenSource={onOpenSource}
                                                />
                                            </div>
                                        </div>
                                        <p className="text-xs sm:text-sm text-[#3A4A40] leading-relaxed">
                                            {renderWithDrugLinks(grp.content, onNavigate)}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClinicalGuidelineView;

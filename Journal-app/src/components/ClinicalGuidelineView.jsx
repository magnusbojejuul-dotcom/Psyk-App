import React, { useState } from 'react';
import {
    AlertTriangle, CheckCircle, Info, ShieldAlert,
    Activity, Users, ChevronDown, ChevronUp, Pill, ChevronRight
} from './Icons';
import { renderWithDrugLinks } from '../utils/linkifyDrugs';
import { GUIDELINES_RICH_DATA } from '../data/guidelinesRichData';
import { SourceTrustHeader, SourcePill, EvidenceBadge, isSourceRefActive } from './SourceCitation';

function getDrugLineStyle(line = '') {
    const l = line.toLowerCase();
    if (l.includes('mod') || l.includes('frarådes') || l.includes('ikke rekommanderet') || l.includes('kontraindiceret')) {
        return 'bg-rose-50 text-rose-950 border-rose-300';
    }
    if (l.includes('1.') || (l.includes('rekommanderet') && !l.includes('særlige') && !l.includes('ikke'))) {
        return 'bg-emerald-50 text-emerald-950 border-emerald-300';
    }
    if (l.includes('2.') || l.includes('overvej')) {
        return 'bg-sky-50 text-sky-950 border-sky-300';
    }
    if (l.includes('supplerende')) {
        return 'bg-slate-50 text-slate-700 border-dashed border-slate-400';
    }
    return 'bg-amber-50 text-amber-950 border-amber-300';
}

export function ClinicalGuidelineView({ guidelineKey, onNavigate, onOpenSource, activeSource }) {
    const [activeTab, setActiveTab] = useState('algoritme');
    const [activeStepFilter, setActiveStepFilter] = useState('all');
    const [expandedSteps, setExpandedSteps] = useState({});

    const data = GUIDELINES_RICH_DATA[guidelineKey];

    if (!data) {
        return (
            <div className="p-8 text-center text-slate-600 text-sm">
                <p>Vejledningsdata ikke fundet for {guidelineKey}.</p>
            </div>
        );
    }

    const toggleStep = (e, index) => {
        e.stopPropagation();
        setExpandedSteps(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const handleRowSync = (e, sourceRef, highlightContext = null) => {
        if (!sourceRef || !onOpenSource) return;
        if (e?.target?.closest('a, button')) return;
        const matched = sourceRef.pdfId
            ? data.pdfs?.find((p) => p.id === sourceRef.pdfId) || data.pdfs?.[0]
            : data.pdfs?.[0];
        onOpenSource({
            pdfId: sourceRef.pdfId || matched?.id,
            url: sourceRef.url || matched?.url,
            title: sourceRef.title || matched?.title,
            page: sourceRef.page || 1,
            sectionLabel: sourceRef.label || `Side ${sourceRef.page || 1}`,
            sourceRef,
            highlightContext,
            pdfs: data.pdfs || []
        });
    };

    const displayedSteps = activeStepFilter === 'all'
        ? data.algorithm
        : data.algorithm.filter((_, idx) => idx === parseInt(activeStepFilter, 10));

    return (
        <div className="max-w-4xl mx-auto pb-16 space-y-5">
            {/* Compact Official Source & Provenance Header */}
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
                activeSource={activeSource}
            />

            {/* Stram 3-punkts Klinisk Nøgle-oversigt (klikbar -> PDF-synk) */}
            {data.takeaways && data.takeaways.length >= 3 && (
                <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
                    <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                        <span>Klinisk nøgleoversigt</span>
                        <span className="hidden lg:inline font-medium normal-case text-slate-500">
                            Klik på et punkt for at slå op i original-PDF til højre →
                        </span>
                    </div>
                    {data.takeaways.map((tk, idx) => {
                        const borderAccent =
                            idx === 0 ? 'border-l-emerald-700' : idx === 1 ? 'border-l-slate-700' : 'border-l-rose-700';
                        const isActive = isSourceRefActive(tk.sourceRef, activeSource, data.pdfs);

                        return (
                            <div
                                key={idx}
                                onClick={(e) => tk.sourceRef && handleRowSync(e, tk.sourceRef, { title: tk.title, text: tk.text })}
                                className={`p-3.5 sm:px-4 border-l-4 ${borderAccent} transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                                    tk.sourceRef ? 'cursor-pointer hover:bg-slate-50' : ''
                                } ${isActive ? 'bg-slate-100/90' : 'bg-white'}`}
                            >
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-0.5">
                                        <span className="text-xs font-bold text-slate-950">{tk.title}</span>
                                        <EvidenceBadge evidence={tk.evidence} />
                                    </div>
                                    <p className="text-xs text-slate-700 leading-relaxed">
                                        {renderWithDrugLinks(tk.text, onNavigate)}
                                    </p>
                                </div>
                                {(tk.sourceRef || tk.supplementarySource) && (
                                    <div className="shrink-0">
                                        <SourcePill
                                            sourceRef={tk.sourceRef}
                                            supplementarySource={tk.supplementarySource}
                                            pdfs={data.pdfs}
                                            onOpenSource={onOpenSource}
                                            activeSource={activeSource}
                                            highlightContext={{ title: tk.title, text: tk.text }}
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Main Navigation Tabs */}
            <div className="bg-white rounded-lg overflow-hidden border border-slate-200">
                <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveTab('algoritme')}
                        className={`flex items-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'algoritme'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                        }`}
                    >
                        <Activity className="w-4 h-4" /> 1. Behandlingsalgoritme
                    </button>
                    {data.medications && data.medications.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('medicin')}
                            className={`flex items-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                                activeTab === 'medicin'
                                    ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                            }`}
                        >
                            <Pill className="w-4 h-4" /> 2. Præparatvalg &amp; Doseringer
                        </button>
                    )}
                    {data.monitoring && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('monitorering')}
                            className={`flex items-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                                activeTab === 'monitorering'
                                    ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                            }`}
                        >
                            <AlertTriangle className="w-4 h-4" /> 3. Monitorering
                        </button>
                    )}
                    {data.specialGroups && data.specialGroups.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setActiveTab('saerlige')}
                            className={`flex items-center gap-2 px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                                activeTab === 'saerlige'
                                    ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                            }`}
                        >
                            <Users className="w-4 h-4" /> 4. Særlige Forholdsregler
                        </button>
                    )}
                </div>

                {/* Tab 1: Behandlingsalgoritme */}
                {activeTab === 'algoritme' && (
                    <div className="p-4 sm:p-5 bg-slate-50/40 space-y-4">
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1 shrink-0">
                                Trin:
                            </span>
                            <button
                                type="button"
                                onClick={() => setActiveStepFilter('all')}
                                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors shrink-0 border cursor-pointer ${
                                    activeStepFilter === 'all'
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                }`}
                            >
                                Alle ({data.algorithm.length})
                            </button>
                            {data.algorithm.map((step, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveStepFilter(idx.toString())}
                                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors shrink-0 border cursor-pointer ${
                                        activeStepFilter === idx.toString()
                                            ? 'bg-slate-900 text-white border-slate-900'
                                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                                    }`}
                                >
                                    Trin {step.stepNumber || idx + 1}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-3.5">
                            {displayedSteps.map((step, idx) => {
                                const realIndex = activeStepFilter === 'all' ? idx : parseInt(activeStepFilter, 10);
                                const isExpanded = !!expandedSteps[realIndex];
                                const isActive = isSourceRefActive(step.sourceRef, activeSource, data.pdfs);

                                return (
                                    <div
                                        key={realIndex}
                                        onClick={(e) => step.sourceRef && handleRowSync(e, step.sourceRef, { title: step.title, text: `${step.badge || ''} ${step.summary || ''}` })}
                                        className={`bg-white rounded-lg border transition-all p-4 sm:p-5 space-y-3 ${
                                            step.sourceRef ? 'cursor-pointer' : ''
                                        } ${
                                            isActive
                                                ? 'border-slate-900 ring-1 ring-slate-900/20 bg-slate-50/50'
                                                : 'border-slate-200 hover:border-slate-300'
                                        }`}
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                                            <div className="flex items-start gap-3">
                                                <span className={`font-mono text-xs font-bold px-2 py-1 rounded shrink-0 ${
                                                    isActive ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900 border border-slate-300'
                                                }`}>
                                                    {step.stepNumber || realIndex + 1}
                                                </span>
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                                            {step.badge}
                                                        </span>
                                                        <EvidenceBadge evidence={step.evidence} />
                                                    </div>
                                                    <h3 className="font-bold text-sm sm:text-base text-slate-950 mt-1">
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
                                                    activeSource={activeSource}
                                                    highlightContext={{ title: step.title, text: `${step.badge || ''} ${step.summary || ''}` }}
                                                />
                                            </div>
                                        </div>

                                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                            {renderWithDrugLinks(step.summary, onNavigate)}
                                        </p>

                                        {step.keyPoints && step.keyPoints.length > 0 && (
                                            <ul className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-1.5">
                                                {step.keyPoints.map((point, pIdx) => (
                                                    <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-800 leading-relaxed">
                                                        <span className="text-slate-500 font-bold shrink-0 mt-0.5">•</span>
                                                        <span>{renderWithDrugLinks(point, onNavigate)}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {step.action && (
                                            <div className="border-l-4 border-emerald-700 bg-emerald-50/50 px-3.5 py-2 text-xs text-emerald-950 leading-relaxed flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="font-bold">Handling: </strong>
                                                    <span>{renderWithDrugLinks(step.action, onNavigate)}</span>
                                                </div>
                                            </div>
                                        )}

                                        {step.warning && (
                                            <div className="border-l-4 border-rose-700 bg-rose-50/50 px-3.5 py-2 text-xs text-rose-950 leading-relaxed flex items-start gap-2">
                                                <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="font-bold">Advarsel: </strong>
                                                    <span>{renderWithDrugLinks(step.warning, onNavigate)}</span>
                                                </div>
                                            </div>
                                        )}

                                        {step.internalNav && onNavigate && (
                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onNavigate(step.internalNav.target);
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
                                                >
                                                    <span>{step.internalNav.label}</span>
                                                    <ChevronRight className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        )}

                                        {step.details && (
                                            <div className="pt-1">
                                                <button
                                                    type="button"
                                                    onClick={(e) => toggleStep(e, realIndex)}
                                                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                                                >
                                                    {isExpanded ? (
                                                        <>
                                                            <ChevronUp className="w-3.5 h-3.5" /> Skjul uddybning
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ChevronDown className="w-3.5 h-3.5" /> Vis uddybende evidens &amp; baggrund
                                                        </>
                                                    )}
                                                </button>

                                                {isExpanded && (
                                                    <div className="mt-2 p-3 bg-slate-50 rounded border border-slate-200 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                                                        {renderWithDrugLinks(step.details, onNavigate)}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Tab 2: Præparatvalg & Doseringer — Stram Klinisk Sammenligningstabel */}
                {activeTab === 'medicin' && data.medications && (
                    <div className="p-4 sm:p-5 bg-white space-y-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-base font-bold text-slate-950">
                                Præparatoversigt &amp; Doseringer
                            </h3>
                            <span className="text-xs text-slate-500">
                                Klik på en række for at slå op i PDF · Klik på præparatnavn for Psykofarmaka-opslag
                            </span>
                        </div>

                        {data.medications.map((cat, cIdx) => (
                            <div key={cIdx} className="space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-300">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                                        {cat.category}
                                    </h4>
                                    {(cat.sourceRef || cat.supplementarySource) && (
                                        <SourcePill
                                            sourceRef={cat.sourceRef}
                                            supplementarySource={cat.supplementarySource}
                                            pdfs={data.pdfs}
                                            onOpenSource={onOpenSource}
                                            activeSource={activeSource}
                                            highlightContext={{ title: cat.category, text: cat.categoryNote || '' }}
                                        />
                                    )}
                                </div>

                                {cat.categoryNote && (
                                    <div className="p-2.5 rounded border border-dashed border-slate-400 bg-slate-50 text-xs text-slate-700 flex items-start gap-2">
                                        <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                                        <span>{cat.categoryNote}</span>
                                    </div>
                                )}

                                <div className="border border-slate-200 rounded-md overflow-hidden divide-y divide-slate-200">
                                    {cat.drugs.map((drug, dIdx) => {
                                        const rowActive = isSourceRefActive(drug.sourceRef, activeSource, data.pdfs);
                                        return (
                                            <div
                                                key={dIdx}
                                                onClick={(e) => drug.sourceRef && handleRowSync(e, drug.sourceRef, { name: drug.name, text: drug.notes || drug.targetDose || '' })}
                                                className={`p-3.5 sm:p-4 transition-colors space-y-2 ${
                                                    drug.sourceRef ? 'cursor-pointer' : ''
                                                } ${rowActive ? 'bg-slate-100/90 border-l-4 border-l-slate-900' : 'bg-white hover:bg-slate-50'}`}
                                            >
                                                <div className="flex flex-wrap items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="font-bold text-sm text-slate-950">
                                                                {renderWithDrugLinks(drug.name, onNavigate)}
                                                            </span>
                                                            <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border ${getDrugLineStyle(drug.line)}`}>
                                                                {drug.line}
                                                            </span>
                                                            {drug.evidence && <EvidenceBadge evidence={drug.evidence} />}
                                                        </div>
                                                        <div className="text-[11px] text-slate-500 mt-0.5">
                                                            {drug.class}
                                                        </div>
                                                    </div>
                                                    <SourcePill
                                                        sourceRef={drug.sourceRef}
                                                        supplementarySource={drug.supplementarySource}
                                                        pdfs={data.pdfs}
                                                        onOpenSource={onOpenSource}
                                                        activeSource={activeSource}
                                                        highlightContext={{ name: drug.name, text: drug.notes || drug.targetDose || '' }}
                                                    />
                                                </div>

                                                <div className="grid grid-cols-3 gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs tabular-nums">
                                                    <div>
                                                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Start</span>
                                                        <span className="font-medium text-slate-900">{drug.startDose}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Mål</span>
                                                        <strong className="text-slate-950">{drug.targetDose}</strong>
                                                    </div>
                                                    <div>
                                                        <span className="text-[10px] font-bold uppercase text-slate-500 block">Maks</span>
                                                        <span className="font-medium text-slate-900">{drug.maxDose}</span>
                                                    </div>
                                                </div>

                                                {drug.notes && (
                                                    <p className="text-xs text-slate-700 leading-relaxed">
                                                        {renderWithDrugLinks(drug.notes, onNavigate)}
                                                    </p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Tab 3: Paraklinik & Monitorering */}
                {activeTab === 'monitorering' && data.monitoring && (
                    <div className="p-4 sm:p-5 bg-slate-50/40 space-y-5">
                        <div>
                            <h3 className="text-base font-bold text-slate-950">
                                {data.monitoring.title}
                            </h3>
                            <p className="text-xs text-slate-600 mt-0.5">
                                Klik på et kontrolpunkt for at verificere grænser og intervaller i originaldokumentet.
                            </p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
                            {data.monitoring.items.map((item, mIdx) => {
                                const isActive = isSourceRefActive(item.sourceRef, activeSource, data.pdfs);
                                return (
                                    <div
                                        key={mIdx}
                                        onClick={(e) => item.sourceRef && handleRowSync(e, item.sourceRef, { title: item.title, text: item.description })}
                                        className={`p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 transition-colors ${
                                            item.sourceRef ? 'cursor-pointer hover:bg-slate-50' : ''
                                        } ${isActive ? 'bg-slate-100' : ''}`}
                                    >
                                        <div className="space-y-1 flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h4 className="font-bold text-xs sm:text-sm text-slate-950">{item.title}</h4>
                                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-800">
                                                    {item.frequency}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-700 leading-relaxed">
                                                {renderWithDrugLinks(item.description, onNavigate)}
                                            </p>
                                        </div>
                                        <div className="shrink-0">
                                            <SourcePill
                                                sourceRef={item.sourceRef}
                                                supplementarySource={item.supplementarySource}
                                                pdfs={data.pdfs}
                                                onOpenSource={onOpenSource}
                                                activeSource={activeSource}
                                                highlightContext={{ title: item.title, text: item.description }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {data.monitoring.ratingScales && data.monitoring.ratingScales.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Psykometriske Skalaer &amp; Målværdier
                                </h4>
                                <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
                                    <table className="w-full text-left text-xs border-collapse tabular-nums min-w-[460px]">
                                        <thead>
                                            <tr className="bg-slate-50 border-b border-slate-300 text-slate-700">
                                                <th className="py-2 px-3 font-semibold">Skala</th>
                                                <th className="py-2 px-3 font-semibold">Anvendelse</th>
                                                <th className="py-2 px-3 font-semibold">Målværdi / Grænse</th>
                                                <th className="py-2 px-3 font-semibold text-right">Kilde</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 text-slate-900">
                                            {data.monitoring.ratingScales.map((scale, sIdx) => (
                                                <tr
                                                    key={sIdx}
                                                    onClick={(e) => scale.sourceRef && handleRowSync(e, scale.sourceRef, { name: scale.name, text: `${scale.indication || ''} ${scale.target || ''}` })}
                                                    className={scale.sourceRef ? 'cursor-pointer hover:bg-slate-50' : ''}
                                                >
                                                    <td className="py-2 px-3 font-mono font-bold text-slate-950">{scale.name}</td>
                                                    <td className="py-2 px-3 text-slate-700">{scale.indication}</td>
                                                    <td className="py-2 px-3 font-semibold">{scale.target}</td>
                                                    <td className="py-2 px-3 text-right">
                                                        <SourcePill
                                                            sourceRef={scale.sourceRef}
                                                            supplementarySource={scale.supplementarySource}
                                                            pdfs={data.pdfs}
                                                            onOpenSource={onOpenSource}
                                                            activeSource={activeSource}
                                                            highlightContext={{ name: scale.name, text: `${scale.indication || ''} ${scale.target || ''}` }}
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 4: Særlige Forholdsregler */}
                {activeTab === 'saerlige' && data.specialGroups && (
                    <div className="p-4 sm:p-5 bg-slate-50/40 space-y-3">
                        {data.specialGroups.map((grp, gIdx) => {
                            const borderClass =
                                grp.severity === 'critical'
                                    ? 'border-l-4 border-l-rose-700'
                                    : grp.severity === 'warning'
                                    ? 'border-l-4 border-l-amber-600'
                                    : 'border-l-4 border-l-slate-600';
                            const isActive = isSourceRefActive(grp.sourceRef, activeSource, data.pdfs);

                            return (
                                <div
                                    key={gIdx}
                                    onClick={(e) => grp.sourceRef && handleRowSync(e, grp.sourceRef, { title: grp.title, text: grp.content })}
                                    className={`p-4 rounded-lg bg-white border ${borderClass} ${
                                        grp.sourceRef ? 'cursor-pointer' : ''
                                    } ${isActive ? 'border-slate-900 ring-1 ring-slate-900/15 bg-slate-50/60' : 'border-slate-200 hover:border-slate-300'}`}
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                                        <h4 className="font-bold text-sm text-slate-950 flex items-center gap-2">
                                            {grp.severity === 'critical' ? (
                                                <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                                            ) : grp.severity === 'warning' ? (
                                                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                            ) : (
                                                <Info className="w-4 h-4 text-slate-600 shrink-0" />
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
                                                activeSource={activeSource}
                                                highlightContext={{ title: grp.title, text: grp.content }}
                                            />
                                        </div>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                        {renderWithDrugLinks(grp.content, onNavigate)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClinicalGuidelineView;

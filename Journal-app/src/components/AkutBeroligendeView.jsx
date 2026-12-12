import React, { useState } from 'react';
import {
    AlertTriangle,
    Info,
    Users,
    User,
    ShieldAlert,
    Activity
} from './Icons';
import {
    AKUT_BEROLIGENDE_META,
    GUIDELINE_ADVARSLER,
    VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER,
    VOKSNE_MED_PSYKOTISKE_SYMPTOMER,
    BOERN_UNGE_BEHANDLING,
    IV_BEHANDLING_VOKSNE,
    DEMENS_BEHANDLING,
    MONITORERING_TABEL_5
} from '../data/guidelinesAkutBeroligende';
import { renderWithDrugLinks } from '../utils/linkifyDrugs';
import { SourceTrustHeader, SourcePill, EvidenceBadge, isSourceRefActive } from './SourceCitation';

export function AkutBeroligendeView({ onNavigate, onOpenSource, activeSource }) {
    const [activeTab, setActiveTab] = useState('voksne_med');

    const syncRef = (e, sourceRef, highlightContext = null) => {
        if (!sourceRef || !onOpenSource) return;
        if (e?.target?.closest('a, button')) return;
        const pdf = AKUT_BEROLIGENDE_META.pdfs[0];
        onOpenSource({
            pdfId: pdf.id,
            url: pdf.url,
            title: pdf.title,
            page: sourceRef.page || 1,
            sectionLabel: sourceRef.label || `Side ${sourceRef.page || 1}`,
            sourceRef,
            highlightContext,
            pdfs: AKUT_BEROLIGENDE_META.pdfs
        });
    };

    const renderDoseCard = (item, index) => {
        const isDanger = item.valg === 'OBS';
        const isNote = item.valg === 'Note';
        const isActive = isSourceRefActive(item.sourceRef, activeSource, AKUT_BEROLIGENDE_META.pdfs);

        return (
            <div
                key={index}
                onClick={(e) => item.sourceRef && syncRef(e, item.sourceRef, { name: item.praeparat, text: item.bemaerkning })}
                className={`p-4 rounded-lg border transition-colors mb-2.5 ${
                    item.sourceRef ? 'cursor-pointer' : ''
                } ${
                    isDanger
                        ? 'border-l-4 border-l-rose-700 bg-rose-50/40'
                        : isNote
                        ? 'border-l-4 border-l-amber-600 bg-amber-50/30'
                        : 'bg-white'
                } ${
                    isActive
                        ? 'border-slate-900 ring-1 ring-slate-900/20 bg-slate-50/70'
                        : 'border-slate-200 hover:border-slate-300'
                }`}
            >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span
                            className={`font-mono text-[11px] font-bold px-2 py-1 rounded border shrink-0 ${
                                isDanger
                                    ? 'bg-rose-100 border-rose-300 text-rose-950'
                                    : isNote
                                    ? 'bg-amber-100 border-amber-300 text-amber-950'
                                    : 'bg-slate-100 border-slate-300 text-slate-900'
                            }`}
                        >
                            {item.valg === '1' || item.valg === '2' || item.valg === '3'
                                ? `${item.valg}. valg`
                                : item.valg}
                        </span>
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-950 whitespace-pre-line text-sm">
                                {renderWithDrugLinks(item.praeparat, onNavigate)}
                            </h4>
                            <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                                {renderWithDrugLinks(item.bemaerkning, onNavigate)}
                            </p>
                        </div>
                    </div>
                    {item.sourceRef && (
                        <div className="shrink-0">
                            <SourcePill
                                sourceRef={item.sourceRef}
                                pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                onOpenSource={onOpenSource}
                                activeSource={activeSource}
                                highlightContext={{ name: item.praeparat, text: item.bemaerkning }}
                            />
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-4xl mx-auto pb-16 space-y-5">
            <SourceTrustHeader
                title={AKUT_BEROLIGENDE_META.title}
                subtitle={AKUT_BEROLIGENDE_META.subtitle}
                authority={AKUT_BEROLIGENDE_META.authority}
                publishedDate={AKUT_BEROLIGENDE_META.publishedDate}
                currencyStatus={AKUT_BEROLIGENDE_META.currencyStatus}
                currencyNotice={AKUT_BEROLIGENDE_META.currencyNotice}
                pdfs={AKUT_BEROLIGENDE_META.pdfs}
                onOpenSource={onOpenSource}
                activeSource={activeSource}
            />

            {/* Sikkerhedsadvarsler — Stramme venstrekantede rækker */}
            <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <span>Kritiske sikkerhedsregler (klik for kildeopslag)</span>
                </div>
                {GUIDELINE_ADVARSLER.map((adv, idx) => {
                    const isActive = isSourceRefActive(adv.sourceRef, activeSource, AKUT_BEROLIGENDE_META.pdfs);
                    const borderColor =
                        adv.type === 'critical'
                            ? 'border-l-rose-700'
                            : adv.type === 'warning'
                            ? 'border-l-amber-600'
                            : 'border-l-slate-600';

                    return (
                        <div
                            key={idx}
                            onClick={(e) => adv.sourceRef && syncRef(e, adv.sourceRef, { title: adv.title, text: adv.text })}
                            className={`p-3.5 sm:px-4 border-l-4 ${borderColor} flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 transition-colors cursor-pointer ${
                                isActive ? 'bg-slate-100' : 'hover:bg-slate-50'
                            }`}
                        >
                            <div className="flex items-start gap-2.5 flex-1 min-w-0">
                                {adv.type === 'critical' ? (
                                    <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                                ) : adv.type === 'warning' ? (
                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                ) : (
                                    <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                                )}
                                <div className="min-w-0">
                                    <h3 className="text-xs font-bold text-slate-950">{adv.title}</h3>
                                    <p className="text-xs text-slate-700 leading-relaxed mt-0.5">
                                        {renderWithDrugLinks(adv.text, onNavigate)}
                                    </p>
                                </div>
                            </div>
                            {adv.sourceRef && (
                                <div className="shrink-0">
                                    <SourcePill
                                        sourceRef={adv.sourceRef}
                                        pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                        onOpenSource={onOpenSource}
                                        activeSource={activeSource}
                                        highlightContext={{ title: adv.title, text: adv.text }}
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Faner */}
            <div className="bg-white rounded-lg overflow-hidden border border-slate-200">
                <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveTab('voksne_med')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'voksne_med'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Users className="w-4 h-4" /> Voksne (Med psykose)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('voksne_uden')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'voksne_uden'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <User className="w-4 h-4" /> Voksne (Uden psykose / Debuterende)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('boern_unge')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'boern_unge'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <User className="w-4 h-4" /> Børn &amp; Unge (≤ 17 år)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('aeldre')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'aeldre'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Users className="w-4 h-4" /> Ældre &amp; Demens
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('iv_monitorering')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'iv_monitorering'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Activity className="w-4 h-4" /> I.V. &amp; Tabel 5
                    </button>
                </div>

                <div className="p-4 sm:p-5 bg-slate-50/40">
                    {activeTab === 'voksne_med' && (
                        <div className="space-y-6">
                            <div
                                onClick={(e) => syncRef(e, { pdfId: 'rm_akut', page: 5, label: 'RM v19 · s. 4–5' }, { title: 'Debuterende psykose', text: 'benzodiazepin lorazepam diazepam' })}
                                className="p-3 rounded-md bg-white border border-slate-200 border-l-4 border-l-sky-700 text-xs text-slate-800 flex flex-wrap items-center justify-between gap-2 cursor-pointer hover:bg-slate-50"
                            >
                                <span>
                                    <strong>OBS:</strong> Patienter med <strong>debuterende psykose</strong> uden tidligere antipsykotisk behandling følger fanen <em>Uden psykose / Debuterende</em> (benzodiazepiner).
                                </span>
                                <SourcePill
                                    sourceRef={{ pdfId: 'rm_akut', page: 5, label: 'RM v19 · s. 4–5' }}
                                    pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                    onOpenSource={onOpenSource}
                                    activeSource={activeSource}
                                    highlightContext={{ title: 'Debuterende psykose', text: 'benzodiazepin lorazepam diazepam' }}
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 mb-2.5 uppercase tracking-wider text-xs">
                                    Peroral Behandling (≥ 18 år · Kendt psykotisk lidelse)
                                </h3>
                                {VOKSNE_MED_PSYKOTISKE_SYMPTOMER.peroral.map(renderDoseCard)}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 mb-2.5 uppercase tracking-wider text-xs">
                                    Intramuskulær (I.M.) Behandling
                                </h3>
                                {VOKSNE_MED_PSYKOTISKE_SYMPTOMER.im.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'voksne_uden' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-bold text-slate-800 mb-2.5 uppercase tracking-wider text-xs">
                                    Peroral Behandling (Uden psykose &amp; debuterende, behandlingsnaiv psykose)
                                </h3>
                                {VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER.peroral.map(renderDoseCard)}
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 mb-2.5 uppercase tracking-wider text-xs">
                                    Intramuskulær (I.M.) Behandling
                                </h3>
                                {VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER.im.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'boern_unge' && (
                        <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
                                <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
                                    Gældende for Børn og Unge (≤ 17 år)
                                </h3>
                                <EvidenceBadge evidence={{ strength: 'supplementary', label: 'Off-label indikationer · Konferer bagvagt' }} />
                            </div>
                            {BOERN_UNGE_BEHANDLING.map(renderDoseCard)}
                        </div>
                    )}

                    {activeTab === 'aeldre' && (
                        <div className="space-y-4">
                            <div
                                onClick={(e) => syncRef(e, { pdfId: 'rm_akut', page: 8, label: 'RM v19 · s. 8' }, { title: 'Ældre BPSD 1/4', text: 'voksendosis non-farmakologisk demens' })}
                                className="p-3.5 bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-50"
                            >
                                <p className="text-xs text-slate-800 leading-relaxed">
                                    Akutte psykiatriske symptomer hos ældre har ofte somatisk genese. Ældre patienter behandles som udgangspunkt med <strong>1/4–1/2 af voksendosis</strong>. BPSD behandles non-farmakologisk før medicin overvejes.
                                </p>
                                <SourcePill
                                    sourceRef={{ pdfId: 'rm_akut', page: 8, label: 'RM v19 · s. 8' }}
                                    pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                    onOpenSource={onOpenSource}
                                    activeSource={activeSource}
                                    highlightContext={{ title: 'Ældre BPSD 1/4', text: 'voksendosis non-farmakologisk demens' }}
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800 mb-2.5 uppercase tracking-wider text-xs">
                                    Tabel 4: Præparatvalg ved Demens (begge præparater er 1. valg)
                                </h3>
                                {DEMENS_BEHANDLING.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'iv_monitorering' && (
                        <div className="space-y-5">
                            <div>
                                <h3 className="font-bold text-rose-900 mb-2.5 uppercase tracking-wider text-xs flex items-center gap-1.5">
                                    <ShieldAlert className="w-4 h-4" /> Intravenøs (I.V.) Behandling (Konferer med bagvagt / overlæge)
                                </h3>
                                {IV_BEHANDLING_VOKSNE.map(renderDoseCard)}
                            </div>

                            <div
                                onClick={(e) => syncRef(e, MONITORERING_TABEL_5.sourceRef, { title: 'Tabel 5 Flumazenil', text: 'parenteral BZD monitorering respirationsfrekvens' })}
                                className={`bg-white rounded-lg border p-4 space-y-4 cursor-pointer transition-colors ${
                                    isSourceRefActive(MONITORERING_TABEL_5.sourceRef, activeSource, AKUT_BEROLIGENDE_META.pdfs)
                                        ? 'border-slate-900 ring-1 ring-slate-900/20'
                                        : 'border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                                    <h3 className="font-bold text-xs sm:text-sm text-slate-950 uppercase tracking-wider">
                                        Tabel 5: Monitorering efter parenteral BZD &amp; Flumazenil-protokol
                                    </h3>
                                    <SourcePill
                                        sourceRef={MONITORERING_TABEL_5.sourceRef}
                                        pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                        onOpenSource={onOpenSource}
                                        activeSource={activeSource}
                                        highlightContext={{ title: 'Tabel 5 Flumazenil', text: 'parenteral BZD monitorering respirationsfrekvens' }}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                    <div className="p-3.5 rounded bg-slate-50 border border-slate-200">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                                            Observation &amp; Beredskab (2 timer)
                                        </h4>
                                        <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                                            {MONITORERING_TABEL_5.observation.map((line, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className="font-bold text-slate-500">•</span>
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="p-3.5 rounded bg-rose-50/40 border border-rose-200 border-l-4 border-l-rose-700">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-rose-950 mb-2">
                                            Antidot-protokol (Flumazenil ved SAT &lt; 92%)
                                        </h4>
                                        <ul className="space-y-1.5 text-xs text-rose-950 leading-relaxed tabular-nums">
                                            {MONITORERING_TABEL_5.flumazenil.map((line, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className="font-bold text-rose-700">•</span>
                                                    <span>{renderWithDrugLinks(line, onNavigate)}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AkutBeroligendeView;

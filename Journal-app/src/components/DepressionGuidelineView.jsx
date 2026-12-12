import React, { useState } from 'react';
import {
    AlertTriangle, CheckCircle, ShieldAlert,
    Activity, Brain, Users, User, ChevronRight, ChevronDown, ChevronUp, Pill, AlertCircle
} from './Icons';
import { renderWithDrugLinks } from '../utils/linkifyDrugs';
import { SplitAlgorithmFlow } from './SplitAlgorithmFlow';
import { DEPRESSION_PREVIOUS_SPLIT_ALGORITHM } from '../data/guidelinesDepression';
import { SourceTrustHeader, SourcePill, EvidenceBadge, isSourceRefActive } from './SourceCitation';

export const DEPRESSION_PDFS = [
    {
        id: 'dmpg',
        title: 'DMPG: Farmakologisk behandling af unipolar depression',
        shortTitle: 'DMPG 2026',
        authority: 'DMPG & SundK',
        year: 'Juni 2026 (v1.0)',
        pages: 53,
        url: '/pdf/dmpg-farmakologisk-behandling-af-unipolar-depression-2026.pdf'
    },
    {
        id: 'arytmi',
        title: 'Arytmi-risiko ved anvendelse af psykofarmaka (v2)',
        shortTitle: 'DCS/DPS Arytmi 2023',
        authority: 'DCS, DPS, DSKF & BUP-DK',
        year: 'Feb 2023 (v2)',
        pages: 28,
        url: '/pdf/arytmi_og_antipsykotika.pdf'
    },
    {
        id: 'nonfarm',
        title: 'SST NKR: Non-farmakologisk behandling af unipolar depression',
        shortTitle: 'SST NKR Non-farm. 2019',
        authority: 'Sundhedsstyrelsen',
        year: '2019 (v1.1)',
        pages: 67,
        url: '/pdf/national-klinisk-retningslinje-non-fatmakologisk-behandling-af-unipolar-depression.pdf'
    },
    {
        id: 'sst_ref',
        title: 'SST Referenceprogram for unipolar depression hos voksne',
        shortTitle: 'SST Referenceprog. 2007',
        authority: 'Sundhedsstyrelsen',
        year: '2007 (historisk)',
        pages: 139,
        url: '/pdf/Referenceprogram_SST.pdf'
    }
];

export function DepressionGuidelineView({ onNavigate, guideline, onOpenSource, activeSource }) {
    const [activeTab, setActiveTab] = useState('algoritme');
    const [selectedWeek, setSelectedWeek] = useState('uge4');
    const [drugLineFilter, setDrugLineFilter] = useState('alle');
    const [populationTab, setPopulationTab] = useState('boern');
    const [isPreviousAlgFolded, setIsPreviousAlgFolded] = useState(false);

    const openRef = (pdfId, page, label, highlight) => ({
        pdfId,
        page,
        label,
        ...(highlight ? { highlight } : {})
    });

    const syncRef = (pdfId, page, label, e, highlightContext = null) => {
        if (!onOpenSource) return;
        if (e?.target?.closest('a, button')) return;
        const pdf = DEPRESSION_PDFS.find((p) => p.id === pdfId) || DEPRESSION_PDFS[0];
        onOpenSource({
            pdfId: pdf.id,
            url: pdf.url,
            title: pdf.title,
            page,
            sectionLabel: label,
            sourceRef: openRef(pdfId, page, label),
            highlightContext,
            pdfs: DEPRESSION_PDFS
        });
    };

    const keyTakeaways = [
        {
            title: 'Algoritmestyret forløb (HAM-D6)',
            text: 'Maks. 4 uger ved < 20% respons før skift til anden klasse. Effekt monitoreres systematisk med HAM-D6 (remission: score < 5).',
            evidence: { strength: 'strong_for', label: 'Anb. 4 · Evidens A' },
            ref: openRef('dmpg', 16, 'DMPG · Figur 1, s. 16'),
            border: 'border-l-emerald-700'
        },
        {
            title: 'Førstelinje monoterapi',
            text: 'Ingen klasse er dokumenteret overlegen; vælg ud fra bivirkningsprofil og patientpræference. Dosis øges som udgangspunkt kun én gang.',
            evidence: { strength: 'strong_for', label: 'Anb. 2 · Evidens A' },
            ref: openRef('dmpg', 12, 'DMPG · Tabel 1, s. 10–12'),
            border: 'border-l-slate-700'
        },
        {
            title: 'Sikkerhed & negativ evidens',
            text: 'Lamotrigin frarådes ved unipolar depression. Børn/unge: KUN Fluoxetin godkendt; Venlafaxin, Paroxetin og TCA frarådes generelt.',
            evidence: { strength: 'strong_against', label: 'Anb. 13 · Evidens A' },
            ref: openRef('dmpg', 31, 'DMPG · s. 22 & 31'),
            border: 'border-l-rose-700'
        }
    ];

    return (
        <div className="max-w-4xl mx-auto pb-16 space-y-5">
            <SourceTrustHeader
                title="Farmakologisk Behandling af Unipolar Depression"
                subtitle="Den nationale kliniske retningslinje fra Sundhedsvæsenets Kvalitetsinstitut & DMPG (Version 1.0, godkendt 04.06.2026 / adm. 15.06.2026) suppleret af DCS/DPS 2023 arytmivejledning."
                authority="SundK & DMPG"
                publishedDate="Juni 2026 · Version 1.0"
                currencyStatus="current"
                currencyNotice="Nyeste gældende nationale kliniske retningslinje. Tabel 1 i DMPG (s. 12) angiver rangordning uden mg-intervaller; viste standarddoser i præparatfanen er tydeligt markeret som supplerende fra pro.medicin.dk."
                pdfs={DEPRESSION_PDFS}
                onOpenSource={onOpenSource}
                activeSource={activeSource}
            />

            {/* Stram 3-punkts Klinisk Nøgleoversigt */}
            <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    <span>Klinisk nøgleoversigt</span>
                    <span className="hidden lg:inline font-medium normal-case text-slate-500">
                        Klik på et punkt for at slå op i original-PDF til højre →
                    </span>
                </div>
                {keyTakeaways.map((tk, idx) => {
                    const isActive = isSourceRefActive(tk.ref, activeSource, DEPRESSION_PDFS);
                    return (
                        <div
                            key={idx}
                            onClick={(e) => syncRef(tk.ref.pdfId, tk.ref.page, tk.ref.label, e, { title: tk.title, text: tk.text })}
                            className={`p-3.5 sm:px-4 border-l-4 ${tk.border} transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-pointer ${
                                isActive ? 'bg-slate-100' : 'bg-white hover:bg-slate-50'
                            }`}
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
                            <div className="shrink-0">
                                <SourcePill sourceRef={tk.ref} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: tk.title, text: tk.text }} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Main Navigation Tabs */}
            <div className="bg-white rounded-lg overflow-hidden border border-slate-200">
                <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveTab('algoritme')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'algoritme'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Activity className="w-4 h-4" /> 1. Algoritme (Figur 1)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('medicin')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'medicin'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Pill className="w-4 h-4" /> 2. Præparatvalg (1.–3. Linje)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('populationer')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'populationer'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Users className="w-4 h-4" /> 3. Børn, Ældre &amp; Gravide
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('sikkerhed')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'sikkerhed'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <AlertTriangle className="w-4 h-4" /> 4. EKG, Udtrapning &amp; CYP
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('tidligere_algoritme')}
                        className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            activeTab === 'tidligere_algoritme'
                                ? 'text-slate-950 border-b-2 border-slate-900 bg-white'
                                : 'text-slate-600 hover:bg-white/70'
                        }`}
                    >
                        <Brain className="w-4 h-4" /> 5. SST 2007 (Historisk)
                    </button>
                </div>

                {/* Tab 1: Behandlingsalgoritme (Figur 1) */}
                {activeTab === 'algoritme' && (
                    <div className="p-4 sm:p-5 bg-slate-50/40 space-y-5">
                        <div className="bg-white p-3.5 rounded-md border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                            <div>
                                <div className="text-xs font-bold text-slate-900">Historisk reference: SST Referenceprogram (2007)</div>
                                <div className="text-xs text-slate-600">Opdeling på ikke-hospitaliserede vs. hospitaliserede patienter før DMPG 2026.</div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActiveTab('tidligere_algoritme')}
                                className="px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 text-xs font-bold whitespace-nowrap flex items-center gap-1 cursor-pointer"
                            >
                                Se SST 2007 <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anbefaling 1 & 4 · Evidensgrad A' }} />
                                    <span className="text-xs font-bold uppercase text-slate-600 tracking-wider">Figur 1 (DMPG 2026)</span>
                                </div>
                                <h3 className="text-base sm:text-lg font-bold text-slate-950">
                                    Standardalgoritme for justering, skift og kombinationsbehandling
                                </h3>
                                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                                    Opstart med laveste potentielt effektive dosis. Effekt evalueres ud fra ændring i <strong>HAM-D6 score</strong> fra baseline.
                                </p>
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 16, 'DMPG · Figur 1, s. 16')}
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                                activeSource={activeSource}
                            />
                        </div>

                        {/* Interactive Timeline Selector */}
                        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                            {[
                                { id: 'uge2', label: 'Uge 2', sub: 'Første opfølgning' },
                                { id: 'uge4', label: 'Uge 4', sub: 'Beslutning (<20%)' },
                                { id: 'uge6', label: 'Uge 6', sub: 'Beslutning (20–50%)' },
                                { id: 'uge8', label: 'Uge 8', sub: 'Fortsat ej remission' },
                                { id: 'uge12', label: 'Uge 12', sub: 'Slutevaluering' },
                            ].map(w => (
                                <button
                                    key={w.id}
                                    type="button"
                                    onClick={() => setSelectedWeek(w.id)}
                                    className={`flex-1 min-w-[115px] p-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                                        selectedWeek === w.id
                                            ? 'bg-slate-900 text-white border-slate-900'
                                            : 'bg-white border-slate-300 hover:bg-slate-50 text-slate-700'
                                    }`}
                                >
                                    <span className={`block text-[10px] font-bold uppercase tracking-wider ${selectedWeek === w.id ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {w.label}
                                    </span>
                                    <span className="block text-xs font-bold mt-0.5">{w.sub}</span>
                                </button>
                            ))}
                        </div>

                        {/* Decision Cards for the Selected Week (Exact DMPG Figur 1 s. 16) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className={`p-4 rounded-md border border-l-4 border-l-rose-700 ${
                                (selectedWeek === 'uge2' || selectedWeek === 'uge4') ? 'bg-white border-slate-200' : 'bg-slate-100/70 border-slate-200 opacity-75'
                            }`}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-900">&lt; 20% Respons</span>
                                    <AlertCircle className="w-4 h-4 text-rose-600" />
                                </div>
                                <div className="text-xs text-slate-800 leading-relaxed">
                                    {selectedWeek === 'uge2' && <p><strong>Øg dosis</strong> (dosis øges som udgangspunkt kun én gang pr. præparat).</p>}
                                    {selectedWeek === 'uge4' && <p><strong className="text-rose-950">Skift til AD fra anden klasse.</strong> Algoritmen starter forfra efter præparatskift.</p>}
                                    {(selectedWeek === 'uge6' || selectedWeek === 'uge8' || selectedWeek === 'uge12') && (
                                        <p className="italic text-slate-600">Tom celle i Figur 1 (s. 16): Ved &lt; 20% respons skulle præparatet være skiftet ved <strong>uge 4</strong>.</p>
                                    )}
                                </div>
                            </div>

                            <div className={`p-4 rounded-md border border-l-4 border-l-amber-600 ${
                                (selectedWeek === 'uge2' || selectedWeek === 'uge4' || selectedWeek === 'uge6') ? 'bg-white border-slate-200' : 'bg-slate-100/70 border-slate-200 opacity-75'
                            }`}>
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900">20–50% Respons</span>
                                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                                </div>
                                <div className="text-xs text-slate-800 leading-relaxed">
                                    {selectedWeek === 'uge2' && <p><strong>Øg dosis</strong>, hvis toleransen er god.</p>}
                                    {selectedWeek === 'uge4' && (
                                        <p><strong>Overvej skift til AD fra anden klasse eller kombinationsbehandling</strong> ({renderWithDrugLinks('Aripiprazol', onNavigate)}, {renderWithDrugLinks('Quetiapin', onNavigate)}, {renderWithDrugLinks('Lithium', onNavigate)} el. {renderWithDrugLinks('Mirtazapin', onNavigate)}).</p>
                                    )}
                                    {selectedWeek === 'uge6' && <p><strong className="text-amber-950">Skift til AD fra anden klasse.</strong> Algoritmen starter forfra efter skift.</p>}
                                    {(selectedWeek === 'uge8' || selectedWeek === 'uge12') && (
                                        <p className="italic text-slate-600">Tom celle i Figur 1 (s. 16): Ved vedvarende &lt; 50% respons skulle præparatet være skiftet senest ved <strong>uge 6</strong>.</p>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 rounded-md border border-slate-200 border-l-4 border-l-emerald-700 bg-white">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">&gt; 50% Respons (ej remission)</span>
                                    <CheckCircle className="w-4 h-4 text-emerald-700" />
                                </div>
                                <div className="text-xs text-slate-800 leading-relaxed">
                                    {selectedWeek === 'uge2' && <p><strong>Afvent yderligere respons</strong> på uændret dosis.</p>}
                                    {selectedWeek === 'uge4' && <p><strong>Øg dosis</strong> (hvis fuld remission endnu ikke er nået).</p>}
                                    {(selectedWeek === 'uge6' || selectedWeek === 'uge8') && (
                                        <p><strong>Overvej kombinationsbehandling</strong> (augmentation) med {renderWithDrugLinks('Aripiprazol', onNavigate)}, {renderWithDrugLinks('Quetiapin', onNavigate)}, {renderWithDrugLinks('Lithium', onNavigate)} el. {renderWithDrugLinks('Mirtazapin', onNavigate)}.</p>
                                    )}
                                    {selectedWeek === 'uge12' && <p><strong>Overvej skift til AD fra anden klasse eller kombinationsbehandling.</strong></p>}
                                </div>
                            </div>

                            <div className="p-4 rounded-md border border-slate-200 border-l-4 border-l-slate-900 bg-white">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900">Remission (HAM-D6 &lt; 5)</span>
                                    <CheckCircle className="w-4 h-4 text-slate-900" />
                                </div>
                                <div className="text-xs text-slate-800 leading-relaxed">
                                    <p><strong>Fortsæt behandling som vedligeholdelsesbehandling</strong> ved den effektive dosis i min. 6–9 mdr. (≥ 12 mdr. ved risikofaktorer).</p>
                                </div>
                            </div>
                        </div>

                        {/* Full Algorithm Table View (VERBATIM DMPG 2026 Figur 1, p. 16) */}
                        <div
                            onClick={(e) => syncRef('dmpg', 16, 'DMPG · Figur 1, s. 16', e, { title: 'Figur 1 HAM-D6 algoritme', text: 'skift til antidepressivum anden klasse' })}
                            className={`bg-white p-4 rounded-md border cursor-pointer overflow-x-auto ${
                                isSourceRefActive(openRef('dmpg', 16), activeSource, DEPRESSION_PDFS)
                                    ? 'border-slate-900 ring-1 ring-slate-900/20'
                                    : 'border-slate-200 hover:border-slate-300'
                            }`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                                    Figur 1: Komplet beslutningstabel (DMPG 2026, s. 16)
                                </h4>
                                <SourcePill
                                    sourceRef={openRef('dmpg', 16, 'DMPG · Figur 1, s. 16')}
                                    pdfs={DEPRESSION_PDFS}
                                    onOpenSource={onOpenSource}
                                    activeSource={activeSource}
                                    highlightContext={{ title: 'Figur 1 HAM-D6 algoritme', text: 'skift til antidepressivum anden klasse' }}
                                />
                            </div>
                            <table className="w-full text-left text-xs border-collapse tabular-nums min-w-[540px]">
                                <thead>
                                    <tr className="border-y border-slate-300 bg-slate-50 text-slate-800 font-bold">
                                        <th className="py-2 px-2.5">Tidspunkt</th>
                                        <th className="py-2 px-2.5 text-rose-900">&lt; 20% respons</th>
                                        <th className="py-2 px-2.5 text-amber-900">20–50% respons</th>
                                        <th className="py-2 px-2.5 text-emerald-900">&gt; 50% respons</th>
                                        <th className="py-2 px-2.5 text-slate-950">Remission (&lt; 5)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 text-slate-800">
                                    <tr>
                                        <td className="py-2 px-2.5 font-bold">Uge 2</td>
                                        <td className="py-2 px-2.5">Øg dosis</td>
                                        <td className="py-2 px-2.5">Øg dosis</td>
                                        <td className="py-2 px-2.5">Afvent yderligere respons</td>
                                        <td className="py-2 px-2.5 font-semibold text-emerald-900">Fortsæt som vedligeholdelse</td>
                                    </tr>
                                    <tr className="bg-slate-50/50">
                                        <td className="py-2 px-2.5 font-bold">Uge 4</td>
                                        <td className="py-2 px-2.5 text-rose-900 font-bold">Skift til AD fra anden klasse*</td>
                                        <td className="py-2 px-2.5">Overvej skift el. kombination</td>
                                        <td className="py-2 px-2.5 font-semibold">Øg dosis</td>
                                        <td className="py-2 px-2.5 font-semibold text-emerald-900">Fortsæt som vedligeholdelse</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-2.5 font-bold">Uge 6</td>
                                        <td className="py-2 px-2.5 text-slate-400">— (skiftet uge 4)</td>
                                        <td className="py-2 px-2.5 text-amber-950 font-bold">Skift til AD fra anden klasse*</td>
                                        <td className="py-2 px-2.5">Overvej kombinationsbehandling</td>
                                        <td className="py-2 px-2.5 font-semibold text-emerald-900">Fortsæt som vedligeholdelse</td>
                                    </tr>
                                    <tr className="bg-slate-50/50">
                                        <td className="py-2 px-2.5 font-bold">Uge 8</td>
                                        <td className="py-2 px-2.5 text-slate-400">—</td>
                                        <td className="py-2 px-2.5 text-slate-400">— (skiftet uge 6)</td>
                                        <td className="py-2 px-2.5">Overvej kombinationsbehandling</td>
                                        <td className="py-2 px-2.5 font-semibold text-emerald-900">Fortsæt som vedligeholdelse</td>
                                    </tr>
                                    <tr>
                                        <td className="py-2 px-2.5 font-bold">Uge 12</td>
                                        <td className="py-2 px-2.5 text-slate-400">—</td>
                                        <td className="py-2 px-2.5 text-slate-400">—</td>
                                        <td className="py-2 px-2.5">Overvej skift el. kombination</td>
                                        <td className="py-2 px-2.5 font-semibold text-emerald-900">Fortsæt som vedligeholdelse</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="mt-2 text-[11px] text-slate-500">
                                * Ved skift til antidepressivum (AD) fra anden klasse starter algoritmen forfra (DMPG s. 16).
                            </div>
                        </div>

                        {/* Psychotic Depression */}
                        <div
                            onClick={(e) => syncRef('dmpg', 13, 'DMPG · Anb. 3, s. 13–14 & 24', e, { title: 'Psykotisk depression ECT Anbefaling 3', text: 'antidepressivum antipsykotisk' })}
                            className="bg-white border border-slate-200 border-l-4 border-l-amber-600 rounded-md p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 cursor-pointer hover:bg-slate-50"
                        >
                            <div className="text-xs text-slate-800 leading-relaxed">
                                <strong className="block font-bold text-slate-950 mb-0.5">Psykotisk Depression (Anbefaling 3 · Evidensgrad A)</strong>
                                Kombinér antidepressivum med antipsykotikum i <em>antipsykotisk dosis</em>. <strong>ECT bør altid overvejes som førstevalg</strong> (især ved akut selvmordsfare, svær hæmning el. spise-/drikkevægring). Vedligeholdelse mindst 12 måneder efter remission.
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 13, 'DMPG · Anb. 3, s. 13')}
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                                activeSource={activeSource}
                                highlightContext={{ title: 'Psykotisk depression ECT Anbefaling 3', text: 'antidepressivum antipsykotisk' }}
                                className="shrink-0"
                            />
                        </div>
                    </div>
                )}

                {/* Tab 2: Præparatvalg */}
                {activeTab === 'medicin' && (
                    <div className="p-4 sm:p-5 bg-white space-y-5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                                <h3 className="text-base font-bold text-slate-950">Første-, anden- og tredjelinjebehandlinger</h3>
                                <p className="text-xs text-slate-600 mt-0.5">
                                    DMPG Tabel 1 (s. 12) angiver rangordning; mg-intervaller er supplerende fra pro.medicin.dk.
                                </p>
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 12')}
                                supplementarySource="mg-doser: pro.medicin.dk"
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                                activeSource={activeSource}
                                highlightContext={{ title: 'Tabel 1 SSRI SNRI Sertralin', text: 'rangordning antidepressiva' }}
                            />
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {[
                                { id: 'alle', label: 'Alle linjer' },
                                { id: '1', label: '1. linje' },
                                { id: '2', label: '2. linje (TCA & Augmentation)' },
                                { id: '3', label: '3. linje (TRD)' }
                            ].map(f => (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => setDrugLineFilter(f.id)}
                                    className={`px-3 py-1 rounded border text-xs font-semibold cursor-pointer ${
                                        drugLineFilter === f.id
                                            ? 'bg-slate-900 text-white border-slate-900'
                                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                                    }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        {(drugLineFilter === 'alle' || drugLineFilter === '1') && (
                            <div className="border border-slate-200 rounded-md overflow-hidden">
                                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">1. Linje · Monoterapi (Anb. 2 · Evidens A)</span>
                                    <SourcePill sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 12')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Tabel 1 Sertralin Escitalopram', text: 'SSRI SNRI Mirtazapin' }} />
                                </div>
                                <div className="divide-y divide-slate-200 text-xs">
                                    <div className="p-3.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2">
                                        <div className="font-bold text-slate-950">SSRI</div>
                                        <div className="text-slate-800 leading-relaxed">
                                            <strong>1. rang:</strong> {renderWithDrugLinks('Sertralin', onNavigate)} (50–100 mg*), {renderWithDrugLinks('Escitalopram', onNavigate)} (10–20 mg*), {renderWithDrugLinks('Citalopram', onNavigate)} (20–40 mg*).{' '}
                                            <strong>2. rang:</strong> {renderWithDrugLinks('Fluoxetin', onNavigate)} (20–40 mg*), {renderWithDrugLinks('Fluvoxamin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)}.
                                        </div>
                                    </div>
                                    <div className="p-3.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2">
                                        <div className="font-bold text-slate-950">SNRI</div>
                                        <div className="text-slate-800 leading-relaxed">
                                            <strong>1. rang:</strong> {renderWithDrugLinks('Duloxetin', onNavigate)} (60–120 mg*). <strong>2. rang:</strong> {renderWithDrugLinks('Venlafaxin', onNavigate)} (75–225 mg* — Rødt præparat i DCS/DPS 2023).
                                        </div>
                                    </div>
                                    <div className="p-3.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2">
                                        <div className="font-bold text-slate-950">NaSSA</div>
                                        <div className="text-slate-800 leading-relaxed">
                                            <strong>1. rang:</strong> {renderWithDrugLinks('Mirtazapin', onNavigate)} (15–45 mg*). <strong>2. rang:</strong> {renderWithDrugLinks('Mianserin', onNavigate)} (30–90 mg*). Velegnet ved komorbid insomni/vægttab.
                                        </div>
                                    </div>
                                    <div className="p-3.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2">
                                        <div className="font-bold text-slate-950">Øvrige 1. linje</div>
                                        <div className="text-slate-800 leading-relaxed">
                                            {renderWithDrugLinks('Vortioxetin', onNavigate)} (10–20 mg*, Grøn EKG) og {renderWithDrugLinks('Agomelatin', onNavigate)} (25–50 mg*, Grøn EKG — husk ALAT uge 3, 6, 12, 24; kontraindiceret m. fluvoxamin).
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(drugLineFilter === 'alle' || drugLineFilter === '2') && (
                            <div className="border border-slate-200 rounded-md overflow-hidden">
                                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">2. Linje · TCA-skift &amp; Augmentation</span>
                                    <SourcePill sourceRef={openRef('dmpg', 20, 'DMPG · s. 19–21')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Nortriptylin', text: 'tricykliske antidepressiva TDM' }} />
                                </div>
                                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                    <div className="space-y-1.5 border border-slate-200 rounded p-3.5 bg-slate-50/50">
                                        <div className="flex items-center justify-between">
                                            <strong className="text-slate-950">TCA (Skift · Rødt EKG)</strong>
                                            <SourcePill sourceRef={openRef('dmpg', 20, 's. 20')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Nortriptylin', text: '50 mg TDM 10 døgn langsom metabolizer' }} />
                                        </div>
                                        <p className="text-slate-800"><strong>1. rang:</strong> {renderWithDrugLinks('Nortriptylin', onNavigate)} (initialt 50 mg, s. 20). <strong>2. rang:</strong> {renderWithDrugLinks('Amitriptylin', onNavigate)}, {renderWithDrugLinks('Clomipramin', onNavigate)}. <strong>3. rang:</strong> {renderWithDrugLinks('Imipramin', onNavigate)}, {renderWithDrugLinks('Dosulepin', onNavigate)}.</p>
                                        <p className="text-slate-700"><strong>TDM:</strong> Ca. 5 døgn efter opstart/øgning; ved mistanke om langsom metabolizer gentages <strong>10 døgn efter dosisreduktion</strong> (s. 20). <em>Supplerende (pro.medicin.dk): 200–600 nmol/L.</em></p>
                                    </div>
                                    <div className="space-y-1.5 border border-slate-200 rounded p-3.5 bg-slate-50/50">
                                        <div className="flex items-center justify-between">
                                            <strong className="text-slate-950">Augmentation (Tillæg)</strong>
                                            <SourcePill sourceRef={openRef('dmpg', 21, 's. 21')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Aripiprazol Quetiapin Lithium', text: '3,25 augmentation tillægsbehandling' }} />
                                        </div>
                                        <p className="text-slate-800"><strong>{renderWithDrugLinks('Aripiprazol', onNavigate)}* (A):</strong> 3,25–15 mg (s. 21). <strong>{renderWithDrugLinks('Quetiapin', onNavigate)} (A):</strong> 150–300 mg. <strong>{renderWithDrugLinks('Lithium', onNavigate)}* (A):</strong> 0,4–0,8 mmol/L. <strong>{renderWithDrugLinks('Mirtazapin', onNavigate)} (B):</strong> 7,5–45 mg.</p>
                                        <p className="text-slate-500 italic">* Off-label i DK som depression-augmentation.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(drugLineFilter === 'alle' || drugLineFilter === '3') && (
                            <div className="border border-slate-200 rounded-md overflow-hidden">
                                <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">3. Linje · TRD &amp; Negativ Anbefaling</span>
                                    <SourcePill sourceRef={openRef('dmpg', 22, 'DMPG · s. 22–23')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Esketamin', text: 'quetiapin XR remission lamotrigin' }} />
                                </div>
                                <div className="p-4 space-y-3 text-xs">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div className="p-3 border border-slate-200 rounded">
                                            <strong className="block text-slate-950 mb-1">Esketamin næsespray (A)</strong>
                                            <p className="text-slate-700">Altid m. SSRI/SNRI. Ved TRD bedre end quetiapin XR til remission uge 8 (s. 22); særskilt indikation ved akut selvmordsrisiko (s. 23).</p>
                                        </div>
                                        <div className="p-3 border border-slate-200 rounded">
                                            <strong className="block text-slate-950 mb-1">{renderWithDrugLinks('Isocarboxazid', onNavigate)} (MAO-I)</strong>
                                            <p className="text-slate-700">Irreversibel MAO-hæmmer ved svær resistens. Kræver tyraminfattig diæt og streng wash-out.</p>
                                        </div>
                                        <div className="p-3 border border-slate-200 rounded">
                                            <strong className="block text-slate-950 mb-1">Sekundær augmentation (B)</strong>
                                            <p className="text-slate-700">{renderWithDrugLinks('Olanzapin', onNavigate)}*, {renderWithDrugLinks('Pramipexol', onNavigate)}*, {renderWithDrugLinks('Methylphenidat', onNavigate)}*, {renderWithDrugLinks('Levothyroxin', onNavigate)}* (Tabel 1, s. 12).</p>
                                        </div>
                                    </div>
                                    <div
                                        onClick={(e) => syncRef('dmpg', 22, 'DMPG · Lamotrigin s. 22', e, { name: 'Lamotrigin', text: 'anbefales ikke tillæg unipolar' })}
                                        className="border-l-4 border-l-rose-700 bg-rose-50/40 p-3 flex flex-wrap items-center justify-between gap-2 cursor-pointer"
                                    >
                                        <span className="text-rose-950"><strong>Negativ anbefaling (B):</strong> {renderWithDrugLinks('Lamotrigin', onNavigate)} anbefales IKKE som tillæg ved unipolar depression (24 RCT-metaanalyse uden sikker effekt).</span>
                                        <SourcePill sourceRef={openRef('dmpg', 22, 's. 22')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Lamotrigin', text: 'anbefales ikke tillæg unipolar' }} />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 3: Særlige Populationer */}
                {activeTab === 'populationer' && (
                    <div className="p-4 sm:p-5 bg-white space-y-4">
                        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
                            {[
                                { id: 'boern', label: 'Børn og Unge (< 18 år)', icon: User },
                                { id: 'aeldre', label: 'Ikke-demente Ældre (> 65 år)', icon: Users },
                                { id: 'gravide', label: 'Gravide og Ammende', icon: Activity }
                            ].map(p => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setPopulationTab(p.id)}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-bold cursor-pointer ${
                                        populationTab === p.id
                                            ? 'bg-slate-900 text-white border-slate-900'
                                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                                    }`}
                                >
                                    <p.icon className="w-3.5 h-3.5" /> {p.label}
                                </button>
                            ))}
                        </div>

                        {populationTab === 'boern' && (
                            <div className="space-y-4 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anb. 11 · Evidens A' }} />
                                        <h4 className="text-sm font-bold text-slate-950 mt-1">{renderWithDrugLinks('Fluoxetin', onNavigate)} er eneste godkendte præparat (8–17 år)</h4>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 29, 'DMPG · Tabel 3, s. 27–31')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Fluoxetin', text: 'Tabel 3 børn unge 10 mg 20 mg' }} />
                                </div>
                                <p className="text-slate-700 leading-relaxed">KAT/IPT først (4–8 uger moderat; 2–3 uger svær). Tabel 3 (s. 29): Start <strong>10 mg × 1</strong> i 1 uge → <strong>20 mg × 1</strong> i 2–3 uger → evt. <strong>30 mg × 1</strong> (maks, off-label). Udtrapning: <strong>-10 mg hver 2.–3. uge</strong>.</p>
                                <div
                                    onClick={(e) => syncRef('dmpg', 31, 'DMPG · Anb. 13, s. 31', e, { title: 'Anbefaling 13 Venlafaxin Paroxetin TCA', text: 'børn og unge' })}
                                    className="border-l-4 border-l-rose-700 bg-rose-50/40 p-3 flex flex-wrap items-center justify-between gap-2 cursor-pointer"
                                >
                                    <span className="text-rose-950"><strong>Anb. 13 (Evidens A):</strong> Generel anbefaling IMOD anvendelse af {renderWithDrugLinks('Venlafaxin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)} og TCA til børn og unge. Baseline EKG altid før opstart samt ved ≥ 50% dosisøgning fra måldosis (s. 27).</span>
                                    <SourcePill sourceRef={openRef('dmpg', 31, 's. 31')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Anbefaling 13 Venlafaxin Paroxetin TCA', text: 'børn og unge' }} />
                                </div>
                            </div>
                        )}

                        {populationTab === 'aeldre' && (
                            <div className="space-y-3 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="text-sm font-bold text-slate-950">{renderWithDrugLinks('Sertralin', onNavigate)} som 1. valg hos ikke-demente ældre (&gt; 65 år)</h4>
                                    <SourcePill sourceRef={openRef('dmpg', 31, 'DMPG · Anb. 14–15, s. 6 & 31–34')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Sertralin', text: 'ældre Anbefaling 14 Anbefaling 15' }} />
                                </div>
                                <p className="text-slate-800 leading-relaxed">&quot;Start Low – Go Slow&quot; (typisk halv startdosis, fx 25 mg sertralin). Kontrol efter 1 uge (tolerans); 4–6 uger mellem effektvurderinger. Undgå TCA og paroxetin (antikolinerg belastning/fald). Mål P-natrium.</p>
                            </div>
                        )}

                        {populationTab === 'gravide' && (
                            <div className="space-y-3 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="text-sm font-bold text-slate-950">{renderWithDrugLinks('Sertralin', onNavigate)} er 1. valg ved nyopstart under graviditet &amp; amning</h4>
                                    <SourcePill sourceRef={openRef('dmpg', 24, 'DMPG · Anb. 9–10, s. 24–25')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ name: 'Sertralin', text: 'graviditet amning Anbefaling 9' }} />
                                </div>
                                <p className="text-slate-800 leading-relaxed">Minimal overgang i modermælk; ingen overhyppighed af alvorlige misdannelser i store registerstudier. Skift ikke velfungerende behandling unødigt. Konferer med speciallæge / perinatal klinik (Anb. 10, D).</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 4: EKG, Udtrapning & CYP */}
                {activeTab === 'sikkerhed' && (
                    <div className="p-4 sm:p-5 bg-white space-y-5 text-xs">
                        <div className="border border-slate-200 rounded-md overflow-hidden">
                            <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold uppercase tracking-wider text-slate-900">EKG før opstart hos voksne (DCS/DPS 2023 Tabel 3)</span>
                                <SourcePill sourceRef={openRef('arytmi', 15, 'DCS/DPS · Tabel 3, s. 2 & 15')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Tabel 3 Antidepressiva', text: 'Agomelatin Vortioxetin Sertralin Citalopram Escitalopram' }} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                                <div className="p-3 bg-emerald-50/40">
                                    <strong className="block text-emerald-950 mb-1">Grøn · Ikke nødvendigt</strong>
                                    <div className="text-slate-800">{renderWithDrugLinks('Agomelatin', onNavigate)}, {renderWithDrugLinks('Vortioxetin', onNavigate)}</div>
                                </div>
                                <div className="p-3 bg-amber-50/40">
                                    <strong className="block text-amber-950 mb-1">Gul · Kan udskydes*</strong>
                                    <div className="text-slate-800">{renderWithDrugLinks('Sertralin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)}, {renderWithDrugLinks('Mirtazapin', onNavigate)}, {renderWithDrugLinks('Mianserin', onNavigate)}, {renderWithDrugLinks('Duloxetin', onNavigate)}, {renderWithDrugLinks('Reboxetin', onNavigate)}, {renderWithDrugLinks('Bupropion', onNavigate)}</div>
                                </div>
                                <div className="p-3 bg-amber-100/50">
                                    <strong className="block text-amber-950 mb-1">Gul · Baseline EKG anbefales</strong>
                                    <div className="text-slate-900">{renderWithDrugLinks('Fluoxetin', onNavigate)}, {renderWithDrugLinks('Fluvoxamin', onNavigate)} (*Børn &lt; 18 år: udskydes aldrig, s. 18)</div>
                                </div>
                                <div className="p-3 bg-rose-50/50">
                                    <strong className="block text-rose-950 mb-1">Rød · Baseline + Ktr. 1–2 uger</strong>
                                    <div className="text-rose-950">{renderWithDrugLinks('Citalopram', onNavigate)}, {renderWithDrugLinks('Escitalopram', onNavigate)}, {renderWithDrugLinks('Venlafaxin', onNavigate)}, alle TCA, {renderWithDrugLinks('Isocarboxazid', onNavigate)}</div>
                                </div>
                            </div>
                            <div
                                onClick={(e) => syncRef('arytmi', 14, 'DCS/DPS · Figur 3, s. 13–14', e, { title: 'Figur 3 QTc 480 500 550', text: 'telemetri kardiolog' })}
                                className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 cursor-pointer tabular-nums"
                            >
                                <span><strong>QTc-grænser:</strong> &gt; 480 ms (før start) → kardiolog · &gt; 500 ms el. +60 ms → overvej skift/reduktion · &gt; 550 ms → telemetri.</span>
                                <SourcePill sourceRef={openRef('arytmi', 14, 'DCS/DPS · Figur 3, s. 14')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Figur 3 QTc 480 500 550', text: 'telemetri kardiolog' }} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            <div
                                onClick={(e) => syncRef('dmpg', 17, 'DMPG · Anb. 5–6, s. 17–18', e, { title: 'Anbefaling 5 Anbefaling 6 vedligeholdelse udtrapning', text: '6-9 måneder nedtrapning seponering' })}
                                className="p-4 border border-slate-200 rounded-md space-y-1.5 cursor-pointer hover:bg-slate-50"
                            >
                                <div className="flex justify-between items-center gap-2">
                                    <strong className="text-slate-950">Vedligeholdelse &amp; Udtrapning</strong>
                                    <SourcePill sourceRef={openRef('dmpg', 17, 's. 17–18')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Anbefaling 5 Anbefaling 6 vedligeholdelse udtrapning', text: '6-9 måneder nedtrapning seponering' }} />
                                </div>
                                <p className="text-slate-700 leading-relaxed">6–9 mdr. (≥ 12 mdr. ved risikofaktorer). Halvér dosis hver 2. uge ned til laveste styrke; ved svære seponeringssymptomer evt. skift til {renderWithDrugLinks('Fluoxetin', onNavigate)} 20 mg i 1 uge.</p>
                            </div>
                            <div
                                onClick={(e) => syncRef('dmpg', 50, 'DMPG · Bilag 2, s. 50–51', e, { title: 'Bilag 2 CYP2D6 CYP1A2 TDM', text: 'Fluoxetin Paroxetin Agomelatin de nouveau' })}
                                className="p-4 border border-slate-200 rounded-md space-y-1.5 cursor-pointer hover:bg-slate-50"
                            >
                                <div className="flex justify-between items-center gap-2">
                                    <strong className="text-slate-950">CYP450 &amp; TDM &quot;de nouveau&quot;</strong>
                                    <SourcePill sourceRef={openRef('dmpg', 50, 's. 50–51')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} highlightContext={{ title: 'Bilag 2 CYP2D6 CYP1A2 TDM', text: 'Fluoxetin Paroxetin Agomelatin de nouveau' }} />
                                </div>
                                <p className="text-slate-700 leading-relaxed">{renderWithDrugLinks('Fluoxetin', onNavigate)}/{renderWithDrugLinks('Paroxetin', onNavigate)} hæmmer CYP2D6 markant. Rygning inducerer CYP1A2 ({renderWithDrugLinks('Agomelatin', onNavigate)}). TDM &quot;de nouveau&quot;: mål før og efter tillæg af interagerende præparat (s. 51).</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab 5: Historisk SST Referenceprogram */}
                {activeTab === 'tidligere_algoritme' && (
                    <div className="p-4 sm:p-5 bg-white space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-500">Historisk Reference · SST Referenceprogram (2007)</div>
                                <h3 className="text-base font-bold text-slate-950">Tidligere behandlingsalgoritme (ikke-hospitaliserede vs. hospitaliserede)</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <SourcePill sourceRef={openRef('sst_ref', 1, 'SST Referenceprogram · s. 1')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} activeSource={activeSource} />
                                <button
                                    type="button"
                                    onClick={() => setIsPreviousAlgFolded(!isPreviousAlgFolded)}
                                    className="flex items-center gap-1 bg-slate-100 border border-slate-300 text-slate-900 px-3 py-1.5 rounded text-xs font-bold cursor-pointer"
                                >
                                    {isPreviousAlgFolded ? <>Fold ud <ChevronDown className="w-3.5 h-3.5" /></> : <>Fold sammen <ChevronUp className="w-3.5 h-3.5" /></>}
                                </button>
                            </div>
                        </div>
                        {!isPreviousAlgFolded && (
                            <SplitAlgorithmFlow data={guideline?.splitAlgorithm || DEPRESSION_PREVIOUS_SPLIT_ALGORITHM} onNavigate={onNavigate} />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DepressionGuidelineView;

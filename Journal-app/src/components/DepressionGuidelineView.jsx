import React, { useState } from 'react';
import {
    AlertTriangle, CheckCircle, ShieldAlert,
    Activity, Brain, Users, User, ChevronRight, ChevronDown, ChevronUp, Pill, AlertCircle
} from './Icons';
import { renderWithDrugLinks } from '../utils/linkifyDrugs';
import { SplitAlgorithmFlow } from './SplitAlgorithmFlow';
import { DEPRESSION_PREVIOUS_SPLIT_ALGORITHM } from '../data/guidelinesDepression';
import { SourceTrustHeader, SourcePill, EvidenceBadge } from './SourceCitation';

const DEPRESSION_PDFS = [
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

export function DepressionGuidelineView({ onNavigate, guideline, onOpenSource }) {
    const [activeTab, setActiveTab] = useState('algoritme');
    const [selectedWeek, setSelectedWeek] = useState('uge4');
    const [drugLineFilter, setDrugLineFilter] = useState('alle');
    const [populationTab, setPopulationTab] = useState('boern');
    const [isPreviousAlgFolded, setIsPreviousAlgFolded] = useState(false);

    const openRef = (pdfId, page, label) => ({ pdfId, page, label });

    return (
        <div className="max-w-5xl mx-auto animate-in fade-in duration-300 pb-20">
            <SourceTrustHeader
                title="Farmakologisk Behandling af Unipolar Depression"
                subtitle="Den nationale kliniske retningslinje fra Sundhedsvæsenets Kvalitetsinstitut & DMPG (Version 1.0, godkendt 04.06.2026 / adm. 15.06.2026) suppleret af DCS/DPS 2023 arytmivejledning."
                authority="SundK & DMPG"
                publishedDate="Juni 2026 · Version 1.0"
                currencyStatus="current"
                currencyNotice="Nyeste gældende nationale kliniske retningslinje. Tabel 1 i DMPG (s. 12) angiver rangordning uden mg-intervaller; viste standarddoser i præparatfanen er tydeligt markeret som supplerende fra pro.medicin.dk."
                pdfs={DEPRESSION_PDFS}
                onOpenSource={onOpenSource}
            />

            {/* 3 Quick Clinical Takeaway Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 shadow-2xs flex flex-col justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 text-emerald-900 font-black text-xs uppercase tracking-wider mb-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" /> Algoritmestyret Forløb
                        </div>
                        <p className="text-xs text-[#3A4A40] leading-relaxed">
                            Maks. <strong>4 uger</strong> ved &lt; 20% respons før skift til anden klasse. Effekt monitoreres systematisk med <strong>HAM-D6</strong> (remission: score &lt; 5).
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anb. 4 · Evidens A' }} />
                        <SourcePill sourceRef={openRef('dmpg', 16, 'DMPG · Figur 1, s. 16')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                    </div>
                </div>

                <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-200 shadow-2xs flex flex-col justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 text-sky-900 font-black text-xs uppercase tracking-wider mb-1.5">
                            <Pill className="w-4 h-4 text-sky-700 shrink-0" /> Førstelinje Monoterapi
                        </div>
                        <p className="text-xs text-[#3A4A40] leading-relaxed">
                            Ingen klasse er dokumenteret overlegen; vælg ud fra bivirkningsprofil og patientpræference. Dosis øges som udgangspunkt <strong>kun én gang</strong>.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anb. 2 · Evidens A' }} />
                        <SourcePill sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 10–12')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                    </div>
                </div>

                <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 shadow-2xs flex flex-col justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 text-rose-900 font-black text-xs uppercase tracking-wider mb-1.5">
                            <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" /> Sikkerhed &amp; Negativ Evidens
                        </div>
                        <p className="text-xs text-[#3A4A40] leading-relaxed">
                            <strong>{renderWithDrugLinks('Lamotrigin', onNavigate)} frarådes</strong> ved unipolar depression. Børn/unge: KUN <strong>{renderWithDrugLinks('Fluoxetin', onNavigate)}</strong> godkendt; {renderWithDrugLinks('Venlafaxin', onNavigate)}/{renderWithDrugLinks('Paroxetin', onNavigate)}/TCA frarådes generelt.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-black/5">
                        <EvidenceBadge evidence={{ strength: 'strong_against', label: 'Anb. 13 · Evidens A' }} />
                        <SourcePill sourceRef={openRef('dmpg', 31, 'DMPG · s. 22 & 31')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                    </div>
                </div>
            </div>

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
                        <Activity className="w-4 h-4" /> 1. Behandlingsalgoritme (Figur 1)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('medicin')}
                        className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'medicin'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Pill className="w-4 h-4" /> 2. Præparatvalg (1., 2. &amp; 3. Linje)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('populationer')}
                        className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'populationer'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Users className="w-4 h-4" /> 3. Børn, Ældre &amp; Gravide
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('sikkerhed')}
                        className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'sikkerhed'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <AlertTriangle className="w-4 h-4" /> 4. EKG, Udtrapning &amp; CYP
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('tidligere_algoritme')}
                        className={`flex items-center gap-2 px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'tidligere_algoritme'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Brain className="w-4 h-4" /> 5. SST Referenceprogram (2007)
                    </button>
                </div>

                {/* Tab 1: Behandlingsalgoritme (Figur 1) */}
                {activeTab === 'algoritme' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-7 animate-in fade-in duration-200">
                        <div className="bg-white p-4 rounded-2xl border border-[#D9E1DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-xl bg-[#F2F6F3] text-[#3A4A40] shrink-0">
                                    <Brain className="w-5 h-5 text-[#5D7262]" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-[#3A4A40]">Historisk Reference: SST Referenceprogram (2007)</h4>
                                    <p className="text-xs text-[#6D7C72]">
                                        Søger du den tidligere algoritme opdelt på ikke-hospitaliserede vs. hospitaliserede?
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActiveTab('tidligere_algoritme')}
                                className="px-4 py-2 rounded-xl bg-[#FAF9F6] border border-[#D9E1DA] hover:bg-[#F2F6F3] text-[#2C3F34] text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
                            >
                                Se tidligere algoritme <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anbefaling 1 & 4 · Evidensgrad A' }} />
                                    <span className="text-xs font-bold uppercase text-[#6D7C72] tracking-wider">Figur 1 (DMPG 2026)</span>
                                </div>
                                <h3 className="text-xl font-bold text-[#3A4A40]">
                                    Standardalgoritme for justering, præparatskifte og kombinationsbehandling
                                </h3>
                                <p className="text-sm text-[#5C6B61] mt-1 leading-relaxed">
                                    Opstart sker altid med laveste potentielt effektive dosis. Effekt evalueres systematisk ud fra ændring i <strong>HAM-D6 score</strong> fra baseline.
                                </p>
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 16, 'DMPG · Figur 1, s. 16')}
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                            />
                        </div>

                        {/* Interactive Timeline Selector */}
                        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                            {[
                                { id: 'uge2', label: 'Uge 2', sub: 'Første opfølgning' },
                                { id: 'uge4', label: 'Uge 4', sub: 'Beslutningspunkt (<20%)' },
                                { id: 'uge6', label: 'Uge 6', sub: 'Beslutningspunkt (20–50%)' },
                                { id: 'uge8', label: 'Uge 8', sub: 'Fortsat udeblevet remission' },
                                { id: 'uge12', label: 'Uge 12', sub: 'Slutevaluering (>50%)' },
                            ].map(w => (
                                <button
                                    key={w.id}
                                    type="button"
                                    onClick={() => setSelectedWeek(w.id)}
                                    className={`flex-1 min-w-[130px] p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                        selectedWeek === w.id
                                            ? 'bg-white border-[#3A4A40] shadow-xs ring-2 ring-[#3A4A40]/15'
                                            : 'bg-white/60 border-[#E8E4D9] hover:bg-white text-[#5C6B61]'
                                    }`}
                                >
                                    <span className={`block text-xs font-black uppercase tracking-wider ${selectedWeek === w.id ? 'text-[#2C3F34]' : 'text-[#839788]'}`}>
                                        {w.label}
                                    </span>
                                    <span className="block text-xs sm:text-sm font-bold text-[#3A4A40] mt-0.5">{w.sub}</span>
                                </button>
                            ))}
                        </div>

                        {/* Decision Cards for the Selected Week (Exact DMPG Figur 1 s. 16) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* <20% respons */}
                            <div className={`p-5 rounded-2xl border shadow-2xs flex flex-col justify-between ${
                                (selectedWeek === 'uge2' || selectedWeek === 'uge4')
                                    ? 'bg-white border-rose-200'
                                    : 'bg-slate-50/80 border-slate-200 opacity-85'
                            }`}>
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-rose-800 bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-200">
                                            &lt; 20% Respons
                                        </span>
                                        <AlertCircle className="w-4 h-4 text-rose-500" />
                                    </div>
                                    <h4 className="font-bold text-[#3A4A40] text-sm sm:text-base mb-2">Ingen eller minimal effekt</h4>
                                    <div className="text-xs sm:text-sm text-[#4A5A50] leading-relaxed">
                                        {selectedWeek === 'uge2' && (
                                            <p><strong>Øg dosis</strong> (som udgangspunkt øges dosis kun én gang for det givne præparat).</p>
                                        )}
                                        {selectedWeek === 'uge4' && (
                                            <div className="bg-rose-50/70 p-3 rounded-xl border border-rose-200 mt-1">
                                                <strong className="text-rose-950 block mb-1">Skift til AD fra anden klasse</strong>
                                                <p className="text-xs text-rose-900 leading-relaxed">
                                                    Algoritmen starter forfra efter skift til antidepressivum fra anden klasse.
                                                </p>
                                            </div>
                                        )}
                                        {(selectedWeek === 'uge6' || selectedWeek === 'uge8' || selectedWeek === 'uge12') && (
                                            <p className="text-xs text-slate-600 italic">
                                                Tom celle i Figur 1 (s. 16): Ved &lt; 20% respons skulle præparatet allerede være skiftet i <strong>uge 4</strong>, hvorefter algoritmen starter forfra.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* 20-50% respons */}
                            <div className={`p-5 rounded-2xl border shadow-2xs flex flex-col justify-between ${
                                (selectedWeek === 'uge2' || selectedWeek === 'uge4' || selectedWeek === 'uge6')
                                    ? 'bg-white border-amber-200'
                                    : 'bg-slate-50/80 border-slate-200 opacity-85'
                            }`}>
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                                            20–50% Respons
                                        </span>
                                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <h4 className="font-bold text-[#3A4A40] text-sm sm:text-base mb-2">Partielt respons</h4>
                                    <div className="text-xs sm:text-sm text-[#4A5A50] leading-relaxed">
                                        {selectedWeek === 'uge2' && (
                                            <p><strong>Øg dosis</strong>, hvis toleransen er god.</p>
                                        )}
                                        {selectedWeek === 'uge4' && (
                                            <p>
                                                <strong>Overvej skift til AD fra anden klasse eller kombinationsbehandling</strong> ({renderWithDrugLinks('Aripiprazol', onNavigate)}, {renderWithDrugLinks('Quetiapin', onNavigate)}, {renderWithDrugLinks('Lithium', onNavigate)} el. {renderWithDrugLinks('Mirtazapin', onNavigate)}).
                                            </p>
                                        )}
                                        {selectedWeek === 'uge6' && (
                                            <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200 mt-1">
                                                <strong className="text-amber-950 block mb-1">Skift til AD fra anden klasse</strong>
                                                <p className="text-xs text-amber-900">Ved fortsat kun 20–50% respons i uge 6 anbefales præparatskifte (algoritmen starter forfra).</p>
                                            </div>
                                        )}
                                        {(selectedWeek === 'uge8' || selectedWeek === 'uge12') && (
                                            <p className="text-xs text-slate-600 italic">
                                                Tom celle i Figur 1 (s. 16): Ved vedvarende &lt; 50% respons skulle præparatet være skiftet senest i <strong>uge 6</strong>, hvorefter algoritmen starter forfra.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* >50% respons */}
                            <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-2xs flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                                            &gt; 50% Respons
                                        </span>
                                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                                    </div>
                                    <h4 className="font-bold text-[#3A4A40] text-sm sm:text-base mb-2">Godt respons (ej remission)</h4>
                                    <div className="text-xs sm:text-sm text-[#4A5A50] leading-relaxed">
                                        {selectedWeek === 'uge2' && (
                                            <p><strong>Afvent yderligere respons</strong> på uændret dosis.</p>
                                        )}
                                        {selectedWeek === 'uge4' && (
                                            <p><strong>Øg dosis</strong> (hvis fuld remission ikke er opnået endnu).</p>
                                        )}
                                        {(selectedWeek === 'uge6' || selectedWeek === 'uge8') && (
                                            <p>
                                                <strong>Overvej kombinationsbehandling</strong> (augmentation) med {renderWithDrugLinks('Aripiprazol', onNavigate)}, {renderWithDrugLinks('Quetiapin', onNavigate)}, {renderWithDrugLinks('Lithium', onNavigate)} eller {renderWithDrugLinks('Mirtazapin', onNavigate)}.
                                            </p>
                                        )}
                                        {selectedWeek === 'uge12' && (
                                            <p>
                                                <strong>Overvej skift til AD fra anden klasse eller kombinationsbehandling</strong> ved manglende remission efter 12 uger.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Remission */}
                            <div className="bg-[#F2F6F3]/80 p-5 rounded-2xl border border-[#C8D6CB] shadow-2xs flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-[#2C3F34] bg-[#E2E8DF] px-2.5 py-0.5 rounded-md border border-[#C8D6CB]">
                                            Remission (HAM-D6 &lt; 5)
                                        </span>
                                        <CheckCircle className="w-4 h-4 text-[#5D7262]" />
                                    </div>
                                    <h4 className="font-bold text-[#3A4A40] text-sm sm:text-base mb-2">Fuld remission opnået</h4>
                                    <div className="text-xs sm:text-sm text-[#4A5A50] leading-relaxed">
                                        <p>
                                            <strong>Fortsæt behandling som vedligeholdelsesbehandling</strong> med den effektive dosis.
                                        </p>
                                        <p className="text-xs text-[#5C6B61] mt-2">
                                            Mindst 6–9 mdr. (≥ 12 mdr. ved tidligere episoder, svær depression, residualsymptomer eller traumebaggrund).
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Full Algorithm Table View (VERBATIM DMPG 2026 Figur 1, p. 16) */}
                        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs overflow-x-auto">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <h4 className="text-sm font-black uppercase tracking-wider text-[#3A4A40] flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-[#5D7262]" /> Figur 1: Komplet algoritmeoversigt (eksakt efter DMPG 2026, s. 16)
                                </h4>
                                <SourcePill
                                    sourceRef={openRef('dmpg', 16, 'Verificér Figur 1 i PDF (s. 16)')}
                                    pdfs={DEPRESSION_PDFS}
                                    onOpenSource={onOpenSource}
                                />
                            </div>
                            <table className="w-full text-left text-xs border-collapse min-w-[620px]">
                                <thead>
                                    <tr className="border-b border-[#E8E4D9] text-[#5C6B61] font-black uppercase tracking-wider">
                                        <th className="py-3 px-3">Tidspunkt</th>
                                        <th className="py-3 px-3 text-rose-900 bg-rose-50/50">&lt; 20% respons</th>
                                        <th className="py-3 px-3 text-amber-900 bg-amber-50/50">20–50% respons</th>
                                        <th className="py-3 px-3 text-emerald-900 bg-emerald-50/50">&gt; 50% respons</th>
                                        <th className="py-3 px-3 text-[#2C3F34] bg-[#F2F6F3]">Remission (HAM-D6 &lt; 5)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E8E4D9]/70 font-medium text-[#3A4A40]">
                                    <tr>
                                        <td className="py-3 px-3 font-bold">Uge 2</td>
                                        <td className="py-3 px-3">Øg dosis</td>
                                        <td className="py-3 px-3">Øg dosis</td>
                                        <td className="py-3 px-3">Afvent yderligere respons</td>
                                        <td className="py-3 px-3 bg-[#F2F6F3]/60 font-bold text-emerald-900">Fortsæt behandling som vedligeholdelse</td>
                                    </tr>
                                    <tr className="bg-slate-50/40">
                                        <td className="py-3 px-3 font-bold">Uge 4</td>
                                        <td className="py-3 px-3 text-rose-800 font-bold">Skift til AD fra anden klasse*</td>
                                        <td className="py-3 px-3">Overvej skift til AD fra anden klasse eller kombinationsbehandling</td>
                                        <td className="py-3 px-3 font-semibold">Øg dosis</td>
                                        <td className="py-3 px-3 bg-[#F2F6F3]/60 font-bold text-emerald-900">Fortsæt behandling som vedligeholdelse</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-3 font-bold">Uge 6</td>
                                        <td className="py-3 px-3 text-slate-400 italic">— (skiftet uge 4)</td>
                                        <td className="py-3 px-3 text-amber-900 font-bold">Skift til AD fra anden klasse*</td>
                                        <td className="py-3 px-3">Overvej kombinationsbehandling</td>
                                        <td className="py-3 px-3 bg-[#F2F6F3]/60 font-bold text-emerald-900">Fortsæt behandling som vedligeholdelse</td>
                                    </tr>
                                    <tr className="bg-slate-50/40">
                                        <td className="py-3 px-3 font-bold">Uge 8</td>
                                        <td className="py-3 px-3 text-slate-400 italic">—</td>
                                        <td className="py-3 px-3 text-slate-400 italic">— (skiftet uge 6)</td>
                                        <td className="py-3 px-3">Overvej kombinationsbehandling</td>
                                        <td className="py-3 px-3 bg-[#F2F6F3]/60 font-bold text-emerald-900">Fortsæt behandling som vedligeholdelse</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 px-3 font-bold">Uge 12</td>
                                        <td className="py-3 px-3 text-slate-400 italic">—</td>
                                        <td className="py-3 px-3 text-slate-400 italic">—</td>
                                        <td className="py-3 px-3">Overvej skift til AD fra anden klasse eller kombinationsbehandling</td>
                                        <td className="py-3 px-3 bg-[#F2F6F3]/60 font-bold text-emerald-900">Fortsæt behandling som vedligeholdelse</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="mt-3 text-[11px] text-[#6D7C72] italic">
                                * Ved skift til antidepressivum (AD) fra anden klasse starter algoritmen forfra. Modificeret fra Adli et al. og Bauer et al. (DMPG s. 16).
                            </div>
                        </div>

                        {/* Psychotic Depression */}
                        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                                    <strong className="block font-bold mb-1">Psykotisk Depression (Anbefaling 3 · Evidensgrad A):</strong>
                                    Kræver kombination af et antidepressivum og et antipsykotikum i <em>antipsykotisk dosis</em> (højere end ved augmentering). <strong>ECT bør altid overvejes som førstevalg</strong>, særligt ved akut selvmordsfare, svær hæmning eller manglende væske-/fødeindtag. Fortsæt kombinationsbehandlingen i mindst 12 måneder efter remission.
                                </div>
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 13, 'DMPG · Anb. 3, s. 13–14 & 24')}
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                                className="shrink-0"
                            />
                        </div>
                    </div>
                )}

                {/* Tab 2: Præparatvalg (Tabel 1: 1., 2. & 3. linje) */}
                {activeTab === 'medicin' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-6 animate-in fade-in duration-200">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div>
                                <div className="text-xs font-black uppercase text-[#6D7C72] tracking-wider mb-1">
                                    Tabel 1: Præparatoversigt for voksne (DMPG 2026)
                                </div>
                                <h3 className="text-xl font-bold text-[#3A4A40]">
                                    Første-, anden- og tredjelinjebehandlinger
                                </h3>
                                <p className="text-xs sm:text-sm text-[#5C6B61] mt-1">
                                    DMPG Tabel 1 (s. 12) angiver klasse- og rangordning; vedlagte mg-intervaller er markeret som supplerende fra pro.medicin.dk.
                                </p>
                            </div>
                            <SourcePill
                                sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 12')}
                                supplementarySource="Standarddoser i mg fra pro.medicin.dk"
                                pdfs={DEPRESSION_PDFS}
                                onOpenSource={onOpenSource}
                            />
                        </div>

                        <div className="flex flex-wrap gap-2 pb-1">
                            {[
                                { id: 'alle', label: 'Alle behandlingslinjer' },
                                { id: '1', label: '1. linje (Monoterapi)' },
                                { id: '2', label: '2. linje (Skift & Augmentation)' },
                                { id: '3', label: '3. linje (TRD & Øvrige)' }
                            ].map(f => (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => setDrugLineFilter(f.id)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        drugLineFilter === f.id
                                            ? 'bg-[#3A4A40] text-white shadow-2xs'
                                            : 'bg-white text-[#5C6B61] border border-[#E8E4D9] hover:bg-[#FAF9F6]'
                                    }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        {/* 1. Linje */}
                        {(drugLineFilter === 'alle' || drugLineFilter === '1') && (
                            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E4D9] shadow-2xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-900 font-black text-xs flex items-center justify-center">1</span>
                                        <h4 className="text-base font-bold text-[#3A4A40]">Førstelinjebehandlinger (Monoterapi)</h4>
                                    </div>
                                    <SourcePill
                                        sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 12')}
                                        supplementarySource="mg-doser: pro.medicin.dk"
                                        pdfs={DEPRESSION_PDFS}
                                        onOpenSource={onOpenSource}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-extrabold text-sm text-[#3A4A40]">SSRI</span>
                                            <EvidenceBadge evidence={{ strength: 'strong_for', label: '1. linje · Anb. 2 (A)' }} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-1.5 leading-relaxed">
                                            <p><strong>1. rang:</strong> {renderWithDrugLinks('Sertralin', onNavigate)} (50–100 mg*), {renderWithDrugLinks('Escitalopram', onNavigate)} (10–20 mg*), {renderWithDrugLinks('Citalopram', onNavigate)} (20–40 mg*).</p>
                                            <p><strong>2. rang:</strong> {renderWithDrugLinks('Fluoxetin', onNavigate)} (20–40 mg*), {renderWithDrugLinks('Fluvoxamin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)}.</p>
                                            <p className="text-[#6D7C72] text-[11px] mt-1">
                                                * Citalopram og escitalopram har højere QTc-risiko (Røde i DCS/DPS 2023). Sertralin har færre CYP-interaktioner end fluoxetin/paroxetin.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-extrabold text-sm text-[#3A4A40]">SNRI</span>
                                            <EvidenceBadge evidence={{ strength: 'strong_for', label: '1. linje · Anb. 2 (A)' }} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-1.5 leading-relaxed">
                                            <p><strong>1. rang:</strong> {renderWithDrugLinks('Duloxetin', onNavigate)} (60–120 mg*).</p>
                                            <p><strong>2. rang:</strong> {renderWithDrugLinks('Venlafaxin', onNavigate)} (75–225 mg*).</p>
                                            <p className="text-[#6D7C72] text-[11px] mt-1">
                                                OBS: Venlafaxin kategoriseres nu som <strong>Rødt præparat</strong> i DCS/DPS 2023 (baseline + kontrol-EKG, BT-monitorering).
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-extrabold text-sm text-[#3A4A40]">NaSSA</span>
                                            <EvidenceBadge evidence={{ strength: 'strong_for', label: '1. linje · Anb. 2 (A)' }} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-1.5 leading-relaxed">
                                            <p><strong>1. rang:</strong> {renderWithDrugLinks('Mirtazapin', onNavigate)} (15–45 mg*).</p>
                                            <p><strong>2. rang:</strong> {renderWithDrugLinks('Mianserin', onNavigate)} (30–90 mg*).</p>
                                            <p className="text-[#6D7C72] text-[11px] mt-1">
                                                Ofte velegnet ved komorbid insomni eller vægttab. OBS sedation og vægtøgning.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-extrabold text-sm text-[#3A4A40]">Serotoninmodulator &amp; Melatonin</span>
                                            <EvidenceBadge evidence={{ strength: 'strong_for', label: '1. linje · Grønne EKG' }} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-1.5 leading-relaxed">
                                            <p><strong>Serotoninmodulator:</strong> {renderWithDrugLinks('Vortioxetin', onNavigate)} (10–20 mg*). Færre seksuelle bivirkninger, effekt på kognition.</p>
                                            <p><strong>Melatoninagonist:</strong> {renderWithDrugLinks('Agomelatin', onNavigate)} (25–50 mg*). Kontraindiceret med fluvoxamin; <strong>monitorér ALAT uge 3, 6, 12, 24</strong>.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 2. Linje */}
                        {(drugLineFilter === 'alle' || drugLineFilter === '2') && (
                            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E4D9] shadow-2xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center">2</span>
                                        <h4 className="text-base font-bold text-[#3A4A40]">Andenlinjebehandlinger (Skift til TCA el. Kombination)</h4>
                                    </div>
                                    <SourcePill
                                        sourceRef={openRef('dmpg', 20, 'DMPG · s. 12 & 19–21')}
                                        pdfs={DEPRESSION_PDFS}
                                        onOpenSource={onOpenSource}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                                    <div className="p-4 rounded-xl bg-amber-50/40 border border-amber-200/80 space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <h5 className="font-extrabold text-sm text-[#3A4A40]">TCA (Skift)</h5>
                                            <EvidenceBadge evidence={{ strength: 'weak_for', label: '2. linje · Rødt EKG' }} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-1.5 leading-relaxed">
                                            <p><strong>1. rang:</strong> {renderWithDrugLinks('Nortriptylin', onNavigate)} (initialt 50 mg jf. DMPG s. 20).</p>
                                            <p><strong>2. rang:</strong> {renderWithDrugLinks('Amitriptylin', onNavigate)}, {renderWithDrugLinks('Clomipramin', onNavigate)}.</p>
                                            <p><strong>3. rang:</strong> {renderWithDrugLinks('Imipramin', onNavigate)}, {renderWithDrugLinks('Dosulepin', onNavigate)}.</p>
                                            <div className="bg-white p-2.5 rounded-lg border border-amber-200 text-[11px] text-amber-950 mt-2 space-y-1">
                                                <p><strong>TDM (DMPG s. 20):</strong> Plasmakoncentration måles ca. 5 døgn efter opstart/dosisøgning. Ved mistanke om langsom metabolizer gentages måling ca. <strong>10 døgn efter dosisreduktion</strong>.</p>
                                                <p className="text-indigo-900"><em>Supplerende (pro.medicin.dk / lokal lab):</em> Vejledende terapeutisk interval for nortriptylin ofte 200–600 nmol/L.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9] space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <h5 className="font-extrabold text-sm text-[#3A4A40]">Kombinationsbehandling (Augmentation)</h5>
                                            <SourcePill sourceRef={openRef('dmpg', 21, 'DMPG · s. 21')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                        </div>
                                        <div className="text-xs text-[#3A4A40] space-y-2 leading-relaxed">
                                            <p><strong>{renderWithDrugLinks('Aripiprazol', onNavigate)}* (Evidens A):</strong> 3,25–15 mg (DMPG s. 21). Aktiverende profil; obs. akatisi og CYP2D6-interaktion (fx fluoxetin).</p>
                                            <p><strong>{renderWithDrugLinks('Quetiapin', onNavigate)} (Evidens A):</strong> 150–300 mg. Beroligende profil; kræver metabolisk monitorering og EKG.</p>
                                            <p><strong>{renderWithDrugLinks('Lithium', onNavigate)}* (Evidens A):</strong> Målniveau 0,4–0,8 mmol/L; kræver nyre/TSH/Ca²⁺/EKG og fast TDM.</p>
                                            <p><strong>{renderWithDrugLinks('Mirtazapin', onNavigate)} (Evidens B):</strong> 7,5–45 mg til natten som tillæg til SSRI/SNRI.</p>
                                            <p className="text-[#6D7C72] text-[11px] italic">
                                                * Off-label i Danmark som augmentation ved unipolar depression — kræver informeret samtykke.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. Linje */}
                        {(drugLineFilter === 'alle' || drugLineFilter === '3') && (
                            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E4D9] shadow-2xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div className="flex items-center gap-2">
                                        <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-900 font-black text-xs flex items-center justify-center">3</span>
                                        <h4 className="text-base font-bold text-[#3A4A40]">Tredjelinjebehandlinger (Terapiresistens — TRD)</h4>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 22, 'DMPG · s. 12 & 22–23')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                                    <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200 flex flex-col justify-between gap-2">
                                        <div>
                                            <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Evidensgrad A · TRD' }} className="mb-2" />
                                            <h5 className="font-bold text-sm text-[#3A4A40] mb-1">Esketamin Næsespray</h5>
                                            <p className="text-xs text-[#3A4A40] leading-relaxed">
                                                Altid i kombination med SSRI eller SNRI. Ved TRD (N=676, Reif 2023) var esketamin bedre end quetiapin XR til remission i uge 8 (s. 22). Også godkendt ved akut selvmordsrisiko (s. 23; Medicinrådet nov. 2025).
                                            </p>
                                        </div>
                                        <SourcePill sourceRef={openRef('dmpg', 22, 'DMPG · s. 22–23')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9] flex flex-col justify-between gap-2">
                                        <div>
                                            <EvidenceBadge evidence={{ strength: 'weak_for', label: 'MAO-hæmmer · Rødt EKG' }} className="mb-2" />
                                            <h5 className="font-bold text-sm text-[#3A4A40] mb-1">{renderWithDrugLinks('Isocarboxazid', onNavigate)}</h5>
                                            <p className="text-xs text-[#3A4A40] leading-relaxed">
                                                Irreversibel MAO-hæmmer ved svær terapiresistens. Kræver tyraminfattig diæt og wash-out før/efter serotonerge midler (hypertensiv krise/serotoninsyndrom).
                                            </p>
                                        </div>
                                        <SourcePill sourceRef={openRef('dmpg', 12, 'DMPG · Tabel 1, s. 12')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9] flex flex-col justify-between gap-2">
                                        <div>
                                            <EvidenceBadge evidence={{ strength: 'weak_for', label: 'Sekundær Augmentation (B)' }} className="mb-2" />
                                            <h5 className="font-bold text-sm text-[#3A4A40] mb-1">Øvrige off-label muligheder</h5>
                                            <p className="text-xs text-[#3A4A40] leading-relaxed">
                                                {renderWithDrugLinks('Olanzapin', onNavigate)}*, {renderWithDrugLinks('Pramipexol', onNavigate)}* (op til 2,5 mg), {renderWithDrugLinks('Methylphenidat', onNavigate)}* eller {renderWithDrugLinks('Levothyroxin', onNavigate)}* (Tabel 1, s. 12).
                                            </p>
                                        </div>
                                        <SourcePill sourceRef={openRef('dmpg', 22, 'DMPG · s. 22')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div className="flex items-start gap-2.5">
                                        <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="block font-bold mb-0.5">Negativ anbefaling (Evidensgrad B):</strong>
                                            <strong>{renderWithDrugLinks('Lamotrigin', onNavigate)} anbefales IKKE</strong> som tillægsbehandling ved unipolar depression (metaanalyse af 24 RCT-studier viser ingen sikker effekt over placebo, DMPG s. 22).
                                        </div>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 22, 'DMPG · s. 22')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} className="shrink-0" />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 3: Særlige Populationer */}
                {activeTab === 'populationer' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-6 animate-in fade-in duration-200">
                        <div>
                            <div className="text-xs font-black uppercase text-[#6D7C72] tracking-wider mb-1">
                                Anbefaling 9–15 (DMPG 2026)
                            </div>
                            <h3 className="text-xl font-bold text-[#3A4A40]">
                                Særlige patientpopulationer
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5C6B61] mt-1">
                                Specifikke anbefalinger for børn og unge (&lt; 18 år), ikke-demente ældre (&gt; 65 år) samt gravide og ammende.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 border-b border-[#E8E4D9] pb-3">
                            {[
                                { id: 'boern', label: 'Børn og Unge (< 18 år)', icon: User },
                                { id: 'aeldre', label: 'Ikke-demente Ældre (> 65 år)', icon: Users },
                                { id: 'gravide', label: 'Gravide og Ammende', icon: Activity }
                            ].map(p => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setPopulationTab(p.id)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        populationTab === p.id
                                            ? 'bg-white text-[#2C3F34] border border-[#3A4A40]/40 shadow-2xs'
                                            : 'text-[#6D7C72] hover:bg-white/60'
                                    }`}
                                >
                                    <p.icon className="w-4 h-4" /> {p.label}
                                </button>
                            ))}
                        </div>

                        {populationTab === 'boern' && (
                            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-4 animate-in fade-in duration-200">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div>
                                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anbefaling 11 · Evidensgrad A' }} className="mb-1.5" />
                                        <h4 className="text-base font-bold text-[#3A4A40]">
                                            {renderWithDrugLinks('Fluoxetin', onNavigate)} er eneste godkendte præparat (8–17 år)
                                        </h4>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 29, 'DMPG · Anb. 11–13 & Tabel 3, s. 25–31')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                </div>

                                <p className="text-xs sm:text-sm text-[#3A4A40] leading-relaxed">
                                    Non-farmakologisk behandling (KAT eller IPT) er altid førstevalg. Ved manglende effekt efter 4–8 uger (moderat) eller 2–3 uger (svær) er <strong>fluoxetin</strong> eneste præparat med godkendt indikation for 8–17-årige med depression.
                                </p>

                                <div className="bg-[#FAF9F6] p-4 rounded-xl border border-[#E8E4D9]">
                                    <h5 className="font-extrabold text-xs text-[#3A4A40] uppercase tracking-wider mb-3">
                                        Tabel 3 (DMPG s. 29): Optrapnings- og udtrapningsplan for Fluoxetin
                                    </h5>
                                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                                        <div className="bg-white p-3 rounded-lg border border-[#E8E4D9]">
                                            <span className="text-[#6D7C72] text-[10px] font-bold uppercase block">Opstart</span>
                                            <strong className="text-sm text-[#3A4A40]">10 mg × 1 dgl.</strong>
                                            <span className="text-[11px] text-slate-600 block mt-0.5">i 1 uge</span>
                                        </div>
                                        <div className="bg-white p-3 rounded-lg border border-[#E8E4D9]">
                                            <span className="text-[#6D7C72] text-[10px] font-bold uppercase block">1. kontrol (uge 1)</span>
                                            <strong className="text-sm text-[#3A4A40]">20 mg × 1 dgl.</strong>
                                            <span className="text-[11px] text-slate-600 block mt-0.5">i 2–3 uger (måldosis)</span>
                                        </div>
                                        <div className="bg-white p-3 rounded-lg border border-[#E8E4D9]">
                                            <span className="text-[#6D7C72] text-[10px] font-bold uppercase block">2. kontrol (uge 3–4)</span>
                                            <strong className="text-sm text-[#3A4A40]">Evt. 30 mg × 1 dgl.</strong>
                                            <span className="text-[11px] text-amber-800 block mt-0.5">Maks. dosis (off-label)</span>
                                        </div>
                                        <div className="bg-white p-3 rounded-lg border border-[#E8E4D9]">
                                            <span className="text-[#6D7C72] text-[10px] font-bold uppercase block">Udtrapning</span>
                                            <strong className="text-sm text-[#3A4A40]">-10 mg / 2–3 uger</strong>
                                            <span className="text-[11px] text-slate-600 block mt-0.5">gradvis reduktion</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 space-y-1.5">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="flex items-center gap-2 font-bold text-rose-900 text-sm">
                                            <ShieldAlert className="w-4 h-4 text-rose-600" /> Generel anbefaling IMOD anvendelse (Anbefaling 13 · Evidensgrad A)
                                        </span>
                                        <SourcePill sourceRef={openRef('dmpg', 31, 'DMPG · Anb. 13, s. 31')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                    </div>
                                    <p className="leading-relaxed">
                                        <strong>{renderWithDrugLinks('Venlafaxin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)} og TCA frarådes generelt</strong> hos børn og unge (svag eller manglende effekt mod placebo og øget risiko for suicidaltanker/-adfærd).
                                    </p>
                                </div>

                                <div className="text-xs text-[#4A5A50] leading-relaxed bg-[#F2F6F3] p-3.5 rounded-xl border border-[#C8D6CB]">
                                    <strong>EKG-krav &lt; 18 år (DMPG s. 27; DCS/DPS s. 18):</strong> Baseline EKG anbefales før opstart hos alle børn og unge (undtagelse om udskudt EKG gælder IKKE &lt; 18 år), samt kontrol-EKG ved dosisøgning ≥ 50% efter opnået initial måldosis.
                                </div>
                            </div>
                        )}

                        {populationTab === 'aeldre' && (
                            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-4 animate-in fade-in duration-200">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div>
                                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anb. 14 & 15 · Evidens A & D' }} className="mb-1.5" />
                                        <h4 className="text-base font-bold text-[#3A4A40]">
                                            {renderWithDrugLinks('Sertralin', onNavigate)} som 1. valg hos ikke-demente ældre (&gt; 65 år)
                                        </h4>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 31, 'DMPG · Anb. 14–15, s. 6 & 31–34')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9] text-xs text-[#3A4A40] space-y-2">
                                        <strong className="block text-sm">Doseringsprincip: &quot;Start Low – Go Slow&quot;</strong>
                                        <p className="leading-relaxed">Startdosis typisk halvdelen af normal voksen startdosis (fx 25 mg sertralin). Første kontrol efter 1 uge (bivirkninger/tolerans); derefter 4–6 uger før effektvurdering og dosisjustering.</p>
                                    </div>

                                    <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 text-xs text-rose-950 space-y-2">
                                        <strong className="block text-sm text-rose-900">Undgå TCA &amp; Paroxetin · OBS Hyponatriæmi &amp; Fald</strong>
                                        <p className="leading-relaxed">Undgå TCA og paroxetin pga. antikolinerg belastning, ortostatisk hypotension, konfusion og fald. Kontrollér P-natrium før og under SSRI/SNRI (især ved thiazid/NSAID).</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {populationTab === 'gravide' && (
                            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-4 animate-in fade-in duration-200">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <div>
                                        <EvidenceBadge evidence={{ strength: 'strong_for', label: 'Anb. 9 & 10 · Evidens A & D' }} className="mb-1.5" />
                                        <h4 className="text-base font-bold text-[#3A4A40]">
                                            {renderWithDrugLinks('Sertralin', onNavigate)} er førstevalg ved opstart under graviditet &amp; amning
                                        </h4>
                                    </div>
                                    <SourcePill sourceRef={openRef('dmpg', 24, 'DMPG · Anb. 9–10, s. 24–25')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                </div>

                                <div className="text-xs sm:text-sm text-[#3A4A40] space-y-2.5 leading-relaxed">
                                    <p>Ved nyopstart af farmakologisk behandling hos gravide/ammende vælges <strong>{renderWithDrugLinks('Sertralin', onNavigate)}</strong> (minimal overgang i modermælk; ingen øget risiko for alvorlige misdannelser i store registerstudier).</p>
                                    <p>Allerede velfungerende behandling bør som udgangspunkt <strong>ikke</strong> skiftes unødigt. Konferer med speciallæge i psykiatri / regional perinatal klinik (Anb. 10, Evidens D).</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Tab 4: EKG, Udtrapning & CYP */}
                {activeTab === 'sikkerhed' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-6 animate-in fade-in duration-200">
                        <div>
                            <div className="text-xs font-black uppercase text-[#6D7C72] tracking-wider mb-1">
                                DCS/DPS 2023 Tabel 3 &amp; Figur 3 · DMPG Anb. 5–6 &amp; Bilag 2
                            </div>
                            <h3 className="text-xl font-bold text-[#3A4A40]">
                                EKG-krav, QTc-handlingsgrænser, Udtrapning &amp; CYP450
                            </h3>
                        </div>

                        {/* EKG 4-category matrix matching DCS/DPS 2023 s. 2, 13-15, 18 */}
                        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-sm font-black uppercase tracking-wider text-[#3A4A40] flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-[#5D7262]" /> EKG før opstart af antidepressiva hos voksne (DCS/DPS 2023)
                                </h4>
                                <SourcePill sourceRef={openRef('arytmi', 15, 'DCS/DPS 2023 · Tabel 3, s. 2 & 14–15')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                                    <span className="font-extrabold text-emerald-900 block mb-1.5">Grøn — Ikke nødvendigt</span>
                                    <p className="text-emerald-900 leading-relaxed">
                                        • {renderWithDrugLinks('Agomelatin', onNavigate)}<br />
                                        • {renderWithDrugLinks('Vortioxetin', onNavigate)}
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                                    <span className="font-extrabold text-amber-950 block mb-1.5">Gul — Kan udskydes (voksne u. risikofaktorer)</span>
                                    <p className="text-amber-900 leading-relaxed">
                                        • {renderWithDrugLinks('Sertralin', onNavigate)}, {renderWithDrugLinks('Paroxetin', onNavigate)}<br />
                                        • {renderWithDrugLinks('Mirtazapin', onNavigate)}, {renderWithDrugLinks('Mianserin', onNavigate)}<br />
                                        • {renderWithDrugLinks('Duloxetin', onNavigate)}, {renderWithDrugLinks('Reboxetin', onNavigate)}<br />
                                        • {renderWithDrugLinks('Bupropion', onNavigate)} (ej godk. som AD i DK)
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-amber-100/70 border border-amber-300">
                                    <span className="font-extrabold text-amber-950 block mb-1.5">Gul — Baseline EKG anbefales (udskydes ikke)</span>
                                    <p className="text-amber-950 leading-relaxed">
                                        • {renderWithDrugLinks('Fluoxetin', onNavigate)}<br />
                                        • {renderWithDrugLinks('Fluvoxamin', onNavigate)}<br />
                                        <span className="block mt-1 text-[11px]">OBS: Alle børn &lt; 18 år kræver baseline EKG før gule/røde præparater (s. 18).</span>
                                    </p>
                                </div>

                                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                                    <span className="font-extrabold text-rose-900 block mb-1.5">Rød — Risikoprofil + Baseline + Kontrol-EKG (1–2 uger)</span>
                                    <p className="text-rose-950 leading-relaxed">
                                        • {renderWithDrugLinks('Citalopram', onNavigate)}, {renderWithDrugLinks('Escitalopram', onNavigate)}<br />
                                        • {renderWithDrugLinks('Venlafaxin', onNavigate)}<br />
                                        • Alle TCA ({renderWithDrugLinks('Nortriptylin', onNavigate)}, {renderWithDrugLinks('Amitriptylin', onNavigate)}, {renderWithDrugLinks('Clomipramin', onNavigate)} m.fl.)<br />
                                        • MAO-hæmmere ({renderWithDrugLinks('Isocarboxazid', onNavigate)})
                                    </p>
                                </div>
                            </div>

                            <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9] text-xs text-[#3A4A40] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <span>
                                    <strong>QTc-handlingsgrænser (DCS/DPS s. 13–14):</strong> Udgangs-EKG <strong>&gt; 480 ms</strong> (uden grenblok) → kardiolog før opstart. Under behandling: <strong>QTc &gt; 500 ms eller stigning &gt; 60 ms</strong> → overvej seponering/dosisreduktion/skift. <strong>QTc &gt; 550 ms</strong> → straks kardiolog mhp. telemetri.
                                </span>
                                <SourcePill sourceRef={openRef('arytmi', 14, 'DCS/DPS · Figur 3, s. 13–14')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} className="shrink-0" />
                            </div>
                        </div>

                        {/* Udtrapning & Seponering */}
                        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-sm font-black uppercase tracking-wider text-[#3A4A40] flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-[#5D7262]" /> Vedligeholdelse &amp; Udtrapning (Anbefaling 5 &amp; 6)
                                </h4>
                                <SourcePill sourceRef={openRef('dmpg', 17, 'DMPG · Anb. 5–6, s. 17–18')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#3A4A40] leading-relaxed">
                                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                    <strong className="block text-sm mb-1">Varighed af vedligeholdelse</strong>
                                    <p>Efter remission fortsættes uændret dosis i <strong>mindst 6–9 måneder</strong> (≥ 12 mdr. ved tidligere episoder, svær depression, residualsymptomer eller traumebaggrund).</p>
                                </div>
                                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                    <strong className="block text-sm mb-1">Udtrapningsstrategi</strong>
                                    <p>Initialt forsøges halvering af dosis hver 2. uge ned til laveste styrke før seponering. Ved svære seponeringssymptomer: langsommere nedtrapning eller skift til {renderWithDrugLinks('Fluoxetin', onNavigate)} 20 mg i 1 uge før seponering.</p>
                                </div>
                            </div>
                        </div>

                        {/* Interaktioner & TDM */}
                        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="text-sm font-black uppercase tracking-wider text-[#3A4A40] flex items-center gap-2">
                                    <ShieldAlert className="w-4 h-4 text-[#5D7262]" /> CYP450-interaktioner &amp; TDM (Bilag 2)
                                </h4>
                                <SourcePill sourceRef={openRef('dmpg', 50, 'DMPG · Bilag 2, s. 50–51')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                            </div>
                            <div className="text-xs text-[#3A4A40] space-y-2 leading-relaxed">
                                <p>• <strong>CYP2D6-hæmning:</strong> {renderWithDrugLinks('Fluoxetin', onNavigate)} og {renderWithDrugLinks('Paroxetin', onNavigate)} øger plasmaniveauet af bl.a. aripiprazol, risperidon og nortriptylin.</p>
                                <p>• <strong>CYP1A2 &amp; Rygning:</strong> {renderWithDrugLinks('Agomelatin', onNavigate)} omsættes via CYP1A2 (rygestop kan give markant stigning; fluvoxamin er kontraindiceret).</p>
                                <p>• <strong>TDM &quot;de nouveau&quot;:</strong> Mål plasmakoncentration før og efter tillæg af interagerende præparat (fx aripiprazol før og efter opstart af fluoxetin, s. 51).</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Tab 5: Tidligere Algoritme (Referenceprogram) */}
                {activeTab === 'tidligere_algoritme' && (
                    <div className="p-5 sm:p-7 bg-[#FAF9F6]/60 space-y-6 animate-in fade-in duration-200">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8E4D9]">
                            <div>
                                <div className="text-xs font-black uppercase text-[#6D7C72] tracking-wider mb-1">
                                    Historisk Reference · SST Referenceprogram (2007)
                                </div>
                                <h3 className="text-xl font-bold text-[#3A4A40]">
                                    Tidligere behandlingsalgoritme for unipolar depression
                                </h3>
                                <p className="text-xs sm:text-sm text-[#5C6B61] mt-1 leading-relaxed">
                                    Erstatter ikke DMPG 2026, men bevares som historisk opslag vedr. tidligere opdeling på ikke-hospitaliserede vs. hospitaliserede.
                                </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                                <SourcePill sourceRef={openRef('sst_ref', 1, 'Åbn SST Referenceprogram')} pdfs={DEPRESSION_PDFS} onOpenSource={onOpenSource} />
                                <button
                                    type="button"
                                    onClick={() => setIsPreviousAlgFolded(!isPreviousAlgFolded)}
                                    className="flex items-center gap-1.5 bg-white border border-[#E8E4D9] text-[#3A4A40] px-3.5 py-2 rounded-xl hover:bg-[#FAF9F6] transition-all text-xs font-bold shadow-2xs cursor-pointer"
                                >
                                    {isPreviousAlgFolded ? (
                                        <>Fold ud <ChevronDown className="w-3.5 h-3.5" /></>
                                    ) : (
                                        <>Fold sammen <ChevronUp className="w-3.5 h-3.5" /></>
                                    )}
                                </button>
                            </div>
                        </div>

                        {!isPreviousAlgFolded && (
                            <div className="bg-white p-4 md:p-6 rounded-2xl border border-[#E8E4D9] shadow-2xs animate-in fade-in duration-200">
                                <SplitAlgorithmFlow
                                    data={guideline?.splitAlgorithm || DEPRESSION_PREVIOUS_SPLIT_ALGORITHM}
                                    onNavigate={onNavigate}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DepressionGuidelineView;

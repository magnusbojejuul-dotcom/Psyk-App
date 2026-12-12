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
import { SourceTrustHeader, SourcePill, EvidenceBadge } from './SourceCitation';

export function AkutBeroligendeView({ onNavigate, onOpenSource }) {
    const [activeTab, setActiveTab] = useState('voksne_med');

    const getAlertIcon = (type) => {
        switch (type) {
            case 'critical':
                return <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />;
            case 'warning':
                return <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />;
            default:
                return <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />;
        }
    };

    const getAlertStyle = (type) => {
        switch (type) {
            case 'critical':
                return 'bg-red-50/90 border-red-200 text-red-950';
            case 'warning':
                return 'bg-amber-50/90 border-amber-200 text-amber-950';
            default:
                return 'bg-sky-50/80 border-sky-200 text-sky-950';
        }
    };

    const renderDoseCard = (item, index) => {
        const isDanger = item.valg === 'OBS';
        const isNote = item.valg === 'Note';
        return (
            <div
                key={index}
                className={`flex flex-col p-4 rounded-xl border shadow-xs mb-3 transition-shadow hover:shadow-sm ${
                    isDanger
                        ? 'bg-rose-50/70 border-rose-200'
                        : isNote
                        ? 'bg-amber-50/50 border-amber-200/80'
                        : 'bg-white border-[#E8E4D9]'
                }`}
            >
                <div className="flex items-start gap-3">
                    <div
                        className={`flex items-center justify-center shrink-0 min-w-[2.25rem] h-9 px-2 rounded-lg border font-bold text-xs ${
                            isDanger
                                ? 'bg-rose-100 border-rose-300 text-rose-900'
                                : isNote
                                ? 'bg-amber-100 border-amber-300 text-amber-900'
                                : 'bg-[#F2F6F3] border-[#C8D6CB] text-[#2C3F34]'
                        }`}
                    >
                        {item.valg === '1' || item.valg === '2' || item.valg === '3'
                            ? `${item.valg}. valg`
                            : item.valg}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#3A4A40] whitespace-pre-line text-sm sm:text-base">
                            {renderWithDrugLinks(item.praeparat, onNavigate)}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#4A5A50] mt-1.5 leading-relaxed">
                            {renderWithDrugLinks(item.bemaerkning, onNavigate)}
                        </p>
                        {item.sourceRef && (
                            <div className="mt-2.5">
                                <SourcePill
                                    sourceRef={item.sourceRef}
                                    pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                    onOpenSource={onOpenSource}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="max-w-5xl mx-auto animate-in fade-in duration-300 pb-16">
            <SourceTrustHeader
                title={AKUT_BEROLIGENDE_META.title}
                subtitle={AKUT_BEROLIGENDE_META.subtitle}
                authority={AKUT_BEROLIGENDE_META.authority}
                publishedDate={AKUT_BEROLIGENDE_META.publishedDate}
                currencyStatus={AKUT_BEROLIGENDE_META.currencyStatus}
                currencyNotice={AKUT_BEROLIGENDE_META.currencyNotice}
                pdfs={AKUT_BEROLIGENDE_META.pdfs}
                onOpenSource={onOpenSource}
            />

            {/* Sikkerhedsadvarsler */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-8">
                {GUIDELINE_ADVARSLER.map((adv, idx) => (
                    <div
                        key={idx}
                        className={`flex items-start gap-3 p-4 rounded-2xl border shadow-2xs ${getAlertStyle(adv.type)}`}
                    >
                        {getAlertIcon(adv.type)}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider mb-1">
                                {adv.title}
                            </h3>
                            <p className="text-xs sm:text-sm leading-relaxed">
                                {renderWithDrugLinks(adv.text, onNavigate)}
                            </p>
                            {adv.sourceRef && (
                                <div className="mt-2.5">
                                    <SourcePill
                                        sourceRef={adv.sourceRef}
                                        pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                        onOpenSource={onOpenSource}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Faner */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8E4D9]">
                <div className="flex border-b border-[#E8E4D9] bg-[#FAF9F6] overflow-x-auto no-scrollbar">
                    <button
                        type="button"
                        onClick={() => setActiveTab('voksne_med')}
                        className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'voksne_med'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Users className="w-4 h-4" /> Voksne (Med psykose)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('voksne_uden')}
                        className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'voksne_uden'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <User className="w-4 h-4" /> Voksne (Uden psykose / Debuterende)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('boern_unge')}
                        className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'boern_unge'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <User className="w-4 h-4" /> Børn & Unge (≤ 17 år)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('aeldre')}
                        className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'aeldre'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Users className="w-4 h-4" /> Ældre & Demens
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('iv_monitorering')}
                        className={`flex items-center gap-2 px-5 py-4 text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                            activeTab === 'iv_monitorering'
                                ? 'text-[#2C3F34] border-b-2 border-[#3A4A40] bg-white'
                                : 'text-[#6D7C72] hover:bg-white/60'
                        }`}
                    >
                        <Activity className="w-4 h-4" /> I.V. & Monitorering (Tabel 5)
                    </button>
                </div>

                <div className="p-5 sm:p-7 bg-[#FAF9F6]/60">
                    {activeTab === 'voksne_med' && (
                        <div className="space-y-8 animate-in fade-in duration-200">
                            <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950 flex flex-wrap items-center justify-between gap-2">
                                <span>
                                    <strong>OBS:</strong> Patienter med <strong>debuterende psykose</strong> uden tidligere antipsykotisk behandling bør behandles efter fanen <em>Uden psykose / Debuterende</em> (benzodiazepiner).
                                </span>
                                <SourcePill
                                    sourceRef={{ pdfId: 'rm_akut', page: 5, label: 'RM v19 · s. 4–5' }}
                                    pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                    onOpenSource={onOpenSource}
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#3A4A40] mb-3 uppercase tracking-wider text-xs flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                                    Peroral Behandling (≥ 18 år · Kendt psykotisk lidelse)
                                </h3>
                                {VOKSNE_MED_PSYKOTISKE_SYMPTOMER.peroral.map(renderDoseCard)}
                            </div>
                            <div className="h-px bg-[#E8E4D9]" />
                            <div>
                                <h3 className="font-bold text-[#3A4A40] mb-3 uppercase tracking-wider text-xs flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-600" />
                                    Intramuskulær (I.M.) Behandling
                                </h3>
                                {VOKSNE_MED_PSYKOTISKE_SYMPTOMER.im.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'voksne_uden' && (
                        <div className="space-y-8 animate-in fade-in duration-200">
                            <div>
                                <h3 className="font-bold text-[#3A4A40] mb-3 uppercase tracking-wider text-xs flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                                    Peroral Behandling (Uden psykose &amp; debuterende, behandlingsnaiv psykose)
                                </h3>
                                {VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER.peroral.map(renderDoseCard)}
                            </div>
                            <div className="h-px bg-[#E8E4D9]" />
                            <div>
                                <h3 className="font-bold text-[#3A4A40] mb-3 uppercase tracking-wider text-xs flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-600" />
                                    Intramuskulær (I.M.) Behandling
                                </h3>
                                {VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER.im.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'boern_unge' && (
                        <div className="space-y-4 animate-in fade-in duration-200">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E8E4D9]">
                                <h3 className="font-bold text-[#3A4A40] uppercase tracking-wider text-xs">
                                    Gældende for Børn og Unge (≤ 17 år)
                                </h3>
                                <EvidenceBadge evidence={{ strength: 'supplementary', label: 'Off-label indikationer · Konferer bagvagt' }} />
                            </div>
                            {BOERN_UNGE_BEHANDLING.map(renderDoseCard)}
                        </div>
                    )}

                    {activeTab === 'aeldre' && (
                        <div className="space-y-5 animate-in fade-in duration-200">
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <p className="text-xs sm:text-sm font-medium text-amber-950 leading-relaxed">
                                    Akutte psykiatriske symptomer hos ældre har ofte somatisk genese. Ældre patienter behandles som udgangspunkt med <strong>1/4–1/2 af voksendosis</strong>. BPSD behandles non-farmakologisk før medicin overvejes.
                                </p>
                                <SourcePill
                                    sourceRef={{ pdfId: 'rm_akut', page: 8, label: 'RM v19 · s. 8' }}
                                    pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                    onOpenSource={onOpenSource}
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#3A4A40] mb-3 uppercase tracking-wider text-xs">
                                    Tabel 4: Præparatvalg ved Demens (begge præparater er 1. valg)
                                </h3>
                                {DEMENS_BEHANDLING.map(renderDoseCard)}
                            </div>
                        </div>
                    )}

                    {activeTab === 'iv_monitorering' && (
                        <div className="space-y-6 animate-in fade-in duration-200">
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                                    <h3 className="font-bold text-rose-900 uppercase tracking-wider text-xs">
                                        Intravenøs (I.V.) Behandling (Konferer med bagvagt / overlæge)
                                    </h3>
                                </div>
                                {IV_BEHANDLING_VOKSNE.map(renderDoseCard)}
                            </div>

                            <div className="bg-white rounded-2xl border border-[#E8E4D9] p-5 shadow-2xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E4D9] pb-3">
                                    <h3 className="font-bold text-sm text-[#3A4A40] uppercase tracking-wider">
                                        Tabel 5: Monitorering efter parenteral benzodiazepin &amp; Flumazenil-protokol
                                    </h3>
                                    <SourcePill
                                        sourceRef={MONITORERING_TABEL_5.sourceRef}
                                        pdfs={AKUT_BEROLIGENDE_META.pdfs}
                                        onOpenSource={onOpenSource}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E4D9]">
                                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#3A4A40] mb-2">
                                            Observation &amp; Beredskab (2 timer)
                                        </h4>
                                        <ul className="space-y-2 text-xs text-[#4A5A50] leading-relaxed">
                                            {MONITORERING_TABEL_5.observation.map((line, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <span className="font-bold text-[#3A4A40]">•</span>
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200">
                                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-900 mb-2">
                                            Antidot-protokol (Flumazenil ved SAT &lt; 92%)
                                        </h4>
                                        <ul className="space-y-2 text-xs text-rose-950 leading-relaxed">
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

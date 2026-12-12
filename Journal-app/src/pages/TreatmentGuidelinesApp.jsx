import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Activity, Brain, User } from '../components/Icons';
import { DEPRESSION_GUIDELINE } from '../data/guidelinesDepression';
import { AkutBeroligendeView } from '../components/AkutBeroligendeView';
import { DepressionGuidelineView } from '../components/DepressionGuidelineView';
import { ClinicalGuidelineView } from '../components/ClinicalGuidelineView';
import { SourcePdfDrawer } from '../components/SourcePdfDrawer';

const NAV_ITEMS = [
    { id: 'akut_beroligende', label: 'Akut Beroligende Medicin', icd: '', sourceTag: 'RM v19 (2025)', icon: Activity },
    { id: 'alkohol', label: 'Alkoholafhængighed', icd: 'F10', sourceTag: 'SST NKR 2018/19', icon: Activity },
    { id: 'psykose_voksne', label: 'Psykotiske Tilstande (Voksne)', icd: 'F20-29', sourceTag: 'RM 2026 / MR 2020', icon: Brain },
    { id: 'psykose_boern', label: 'Psykotiske Tilstande (Børn/Unge)', icd: 'F20-29', sourceTag: 'RADS 2015* / MR 2022', icon: User },
    { id: 'bipolar', label: 'Bipolar Lidelse', icd: 'F31', sourceTag: 'RADS 2015* / NKR 2014', icon: Activity },
    { id: 'depression', label: 'Unipolar Depression', icd: 'F32-33', sourceTag: 'DMPG 2026', icon: Brain },
    { id: 'angst', label: 'Angsttilstande', icd: 'F40-41', sourceTag: 'SST/IRF NRL 2020', icon: Activity },
    { id: 'ocd', label: 'Obsessiv-kompulsiv Tilstand (OCD)', icd: 'F42', sourceTag: 'SST NKR 2019', icon: Activity },
    { id: 'spiseforstyrrelser', label: 'Spiseforstyrrelser', icd: 'F50', sourceTag: 'SST NKR 2018/19', icon: Activity },
    { id: 'borderline', label: 'Emotionel Ustabil Personlighedsstruktur', icd: 'F60.3', sourceTag: 'SST NKR 2019', icon: Brain },
    { id: 'autisme', label: 'Autisme (Børn/Unge)', icd: 'F84', sourceTag: 'SST NKR 2021', icon: User },
    { id: 'adhd', label: 'ADHD / ADD (Voksne)', icd: 'F90', sourceTag: 'RADS 2016 / NKR 2017', icon: Activity },
];

function TreatmentGuidelinesApp({ onNavigate }) {
    const [activeGuideline, setActiveGuideline] = useState('akut_beroligende');
    const [pdfDrawer, setPdfDrawer] = useState({
        isOpen: false,
        url: '',
        title: '',
        page: 1,
        sectionLabel: '',
        pdfs: []
    });
    const mainRef = useRef(null);

    useEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
    }, [activeGuideline]);

    const openSourcePdf = ({ url, title, page = 1, sectionLabel = '', pdfs = [] }) => {
        setPdfDrawer({
            isOpen: true,
            url,
            title,
            page: Number(page) > 0 ? Number(page) : 1,
            sectionLabel,
            pdfs
        });
    };

    const closeSourcePdf = () => {
        setPdfDrawer((prev) => ({ ...prev, isOpen: false }));
    };

    const handleSelectDrawerPdf = (pdfObj) => {
        setPdfDrawer((prev) => ({
            ...prev,
            url: pdfObj.url,
            title: pdfObj.title,
            page: 1,
            sectionLabel: `${pdfObj.shortTitle || pdfObj.title} · Forside`
        }));
    };

    return (
        <div className="flex flex-col h-screen bg-[#F9F8F6] font-sans selection:bg-[#E2E8DF] selection:text-slate-900">
            {/* Header */}
            <header className="bg-white/90 backdrop-blur-md border-b border-[#E8E4D9] px-4 sm:px-6 py-3.5 flex justify-between items-center shadow-2xs shrink-0 z-20">
                <div className="flex items-center gap-3 sm:gap-4">
                    <button
                        type="button"
                        onClick={() => onNavigate('home')}
                        className="p-2 hover:bg-[#F2F6F3] rounded-xl transition-all text-[#5D7262] hover:text-[#2C3F34] cursor-pointer"
                        title="Tilbage til forsiden"
                    >
                        <ChevronRight className="h-5 w-5 rotate-180" />
                    </button>
                    <div className="bg-[#3A4A40] p-2 rounded-xl shadow-xs">
                        <Activity className="text-white h-5 w-5" />
                    </div>
                    <div>
                        <h1 className="text-lg sm:text-xl font-bold text-[#3A4A40] leading-tight tracking-tight">
                            Behandlingsvejledninger
                        </h1>
                        <div className="text-xs font-medium text-[#6D7C72]">
                            Kildeverificerede kliniske guidelines med direkte PDF-opslag
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Guideline Selector */}
            <div className="md:hidden bg-white border-b border-[#E8E4D9] px-4 py-2.5 shrink-0 z-10">
                <label htmlFor="mobile-guideline-select" className="block text-[10px] font-black uppercase tracking-wider text-[#6D7C72] mb-1">
                    Vælg behandlingsvejledning
                </label>
                <select
                    id="mobile-guideline-select"
                    value={activeGuideline}
                    onChange={(e) => setActiveGuideline(e.target.value)}
                    className="w-full rounded-xl border border-[#D9E1DA] bg-[#FAF9F6] px-3 py-2 text-sm font-bold text-[#3A4A40] focus:outline-none focus:ring-2 focus:ring-[#5D7262]"
                >
                    {NAV_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.label}{item.icd ? ` (${item.icd})` : ''} — {item.sourceTag}
                        </option>
                    ))}
                </select>
            </div>

            {/* Main Content */}
            <div className="flex flex-1 overflow-hidden relative">
                {/* Sidebar Navigation */}
                <aside className="w-80 bg-white/80 backdrop-blur-md border-r border-[#E8E4D9] flex-col shrink-0 z-10 overflow-y-auto hidden md:flex">
                    <div className="p-5 space-y-2">
                        <h3 className="text-[11px] font-black text-[#6D7C72] uppercase tracking-widest mb-3 ml-2">
                            Vælg Vejledning
                        </h3>
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeGuideline === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveGuideline(item.id)}
                                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-[#F2F6F3] text-[#2C3F34] shadow-2xs ring-1 ring-[#C8D6CB] font-bold'
                                            : 'text-[#4A5A50] hover:bg-[#FAF9F6] hover:text-[#2C3F34] font-medium'
                                    }`}
                                >
                                    <item.icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#3A4A40]' : 'text-[#839788]'}`} />
                                    <div className="flex-1 min-w-0">
                                        <span className="text-sm leading-tight block truncate">{item.label}</span>
                                        <span className="text-[10px] font-semibold text-[#6D7C72] block mt-0.5">
                                            {item.sourceTag}
                                        </span>
                                    </div>
                                    {item.icd && (
                                        <span className="text-[10px] font-mono font-semibold text-[#5C6B61] px-1.5 py-0.5 rounded-md bg-white border border-[#E8E4D9] whitespace-nowrap shrink-0">
                                            {item.icd}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Content Area */}
                <main ref={mainRef} className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 relative">
                    {activeGuideline === 'akut_beroligende' && (
                        <AkutBeroligendeView onNavigate={onNavigate} onOpenSource={openSourcePdf} />
                    )}
                    {activeGuideline === 'depression' && (
                        <DepressionGuidelineView
                            onNavigate={onNavigate}
                            guideline={DEPRESSION_GUIDELINE}
                            onOpenSource={openSourcePdf}
                        />
                    )}
                    {activeGuideline !== 'akut_beroligende' && activeGuideline !== 'depression' && (
                        <ClinicalGuidelineView
                            key={activeGuideline}
                            guidelineKey={activeGuideline}
                            onNavigate={onNavigate}
                            onOpenSource={openSourcePdf}
                        />
                    )}
                </main>
            </div>

            {/* Direct Original PDF Drawer */}
            <SourcePdfDrawer
                isOpen={pdfDrawer.isOpen}
                onClose={closeSourcePdf}
                pdfUrl={pdfDrawer.url}
                title={pdfDrawer.title}
                page={pdfDrawer.page}
                sectionLabel={pdfDrawer.sectionLabel}
                pdfs={pdfDrawer.pdfs}
                onSelectPdf={handleSelectDrawerPdf}
            />
        </div>
    );
}

export default TreatmentGuidelinesApp;

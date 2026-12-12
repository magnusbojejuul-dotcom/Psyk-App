import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Activity, Brain, User, AlignLeft, Layout, BookOpen } from '../components/Icons';
import { AKUT_BEROLIGENDE_META } from '../data/guidelinesAkutBeroligende';
import { DEPRESSION_GUIDELINE } from '../data/guidelinesDepression';
import { GUIDELINES_RICH_DATA } from '../data/guidelinesRichData';
import { AkutBeroligendeView } from '../components/AkutBeroligendeView';
import { DepressionGuidelineView, DEPRESSION_PDFS } from '../components/DepressionGuidelineView';
import { ClinicalGuidelineView } from '../components/ClinicalGuidelineView';
import { SourcePdfDrawer } from '../components/SourcePdfDrawer';
import { SplitPdfPane } from '../components/SplitPdfPane';
import { buildHighlightQueries } from '../utils/pdfHighlightMatcher';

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

function getPdfsForGuideline(guidelineId) {
    if (guidelineId === 'akut_beroligende') return AKUT_BEROLIGENDE_META.pdfs || [];
    if (guidelineId === 'depression') return DEPRESSION_PDFS || [];
    return GUIDELINES_RICH_DATA[guidelineId]?.pdfs || [];
}

function createInitialSourceForGuideline(guidelineId) {
    const pdfs = getPdfsForGuideline(guidelineId);
    const primary = pdfs[0] || { id: '', url: '', title: 'Originalkilde', shortTitle: 'Originalkilde' };
    return {
        pdfId: primary.id || '',
        url: primary.url || '',
        title: primary.title || 'Originalkilde',
        shortTitle: primary.shortTitle || primary.title || 'Originalkilde',
        page: 1,
        sectionLabel: `${primary.shortTitle || primary.title} · Forside`,
        highlightQueries: [],
        jumpNonce: 0,
        pdfs
    };
}

function TreatmentGuidelinesApp({ onNavigate }) {
    const [activeGuideline, setActiveGuideline] = useState('akut_beroligende');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [splitPdfVisible, setSplitPdfVisible] = useState(true);
    const [splitPdfExpanded, setSplitPdfExpanded] = useState(false);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [activeSource, setActiveSource] = useState(() => createInitialSourceForGuideline('akut_beroligende'));

    const mainRef = useRef(null);

    useEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
        setActiveSource(createInitialSourceForGuideline(activeGuideline));
        setMobileDrawerOpen(false);
    }, [activeGuideline]);

    const handleOpenSource = ({
        pdfId,
        url,
        title,
        page = 1,
        sectionLabel = '',
        pdfs,
        highlightQueries,
        highlightContext,
        sourceRef
    }) => {
        const list = pdfs && pdfs.length > 0 ? pdfs : getPdfsForGuideline(activeGuideline);
        const matched = pdfId ? list.find((p) => p.id === pdfId) : list.find((p) => p.url === url);
        const resolvedPdf = matched || list[0];
        const resolvedQueries = Array.isArray(highlightQueries) && highlightQueries.length > 0
            ? highlightQueries
            : buildHighlightQueries({
                sourceRef,
                ...(highlightContext || {}),
                sectionLabel: sectionLabel || `${resolvedPdf?.shortTitle || resolvedPdf?.title || 'Dokument'} · Side ${page}`
            });

        setActiveSource((prev) => ({
            pdfId: pdfId || resolvedPdf?.id || '',
            url: url || resolvedPdf?.url || '',
            title: title || resolvedPdf?.title || 'Originalkilde',
            shortTitle: resolvedPdf?.shortTitle || title || resolvedPdf?.title || 'Originalkilde',
            page: Number(page) > 0 ? Number(page) : 1,
            sectionLabel: sectionLabel || `${resolvedPdf?.shortTitle || resolvedPdf?.title || 'Dokument'} · Side ${page}`,
            highlightQueries: resolvedQueries,
            jumpNonce: (prev?.jumpNonce || 0) + 1,
            pdfs: list
        }));

        if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
            setSplitPdfVisible(true);
        } else {
            setMobileDrawerOpen(true);
        }
    };

    const handleSelectPdf = (pdfObj) => {
        setActiveSource((prev) => ({
            ...prev,
            pdfId: pdfObj.id || '',
            url: pdfObj.url,
            title: pdfObj.title,
            shortTitle: pdfObj.shortTitle || pdfObj.title || 'Originalkilde',
            page: 1,
            sectionLabel: `${pdfObj.shortTitle || pdfObj.title} · Forside`,
            highlightQueries: [],
            jumpNonce: (prev?.jumpNonce || 0) + 1
        }));
    };

    const activeSourceName = activeSource?.shortTitle || activeSource?.title || 'Originalkilde';

    return (
        <div className="flex flex-col h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-slate-200 selection:text-slate-950">
            {/* Slim Clinical Top Workbench Bar */}
            <header className="bg-white border-b border-slate-200 px-3 sm:px-5 py-2.5 flex justify-between items-center gap-3 shrink-0 z-20">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={() => onNavigate('home')}
                        className="p-1.5 hover:bg-slate-100 rounded-md transition-colors text-slate-600 hover:text-slate-950 cursor-pointer shrink-0"
                        title="Tilbage til forsiden"
                        aria-label="Tilbage til forsiden"
                    >
                        <ChevronRight className="h-5 w-5 rotate-180" />
                    </button>

                    <button
                        type="button"
                        onClick={() => setSidebarOpen((prev) => !prev)}
                        className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                            sidebarOpen
                                ? 'bg-slate-100 text-slate-900 border-slate-300'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                        title={sidebarOpen ? 'Skjul vejledningsmenu' : 'Vis vejledningsmenu'}
                    >
                        <AlignLeft className="w-3.5 h-3.5" />
                        <span className="hidden xl:inline">{sidebarOpen ? 'Skjul menu' : 'Menu'}</span>
                    </button>

                    <div className="flex items-center gap-2 min-w-0">
                        <div className="bg-slate-900 p-1.5 rounded-md shrink-0">
                            <Activity className="text-white h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                            <h1 className="text-sm sm:text-base font-bold text-slate-950 leading-tight truncate">
                                Behandlingsvejledninger
                            </h1>
                            <div className="text-[11px] font-medium text-slate-500 hidden sm:block truncate">
                                Synkroniseret klinisk oversigt &amp; original-PDF
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Controls: Split-View Toggle (Desktop) + Mobile Source Button */}
                <div className="flex items-center gap-2 shrink-0 min-w-0">
                    {activeSource?.url && (
                        <button
                            type="button"
                            onClick={() => setSplitPdfVisible((prev) => !prev)}
                            className={`hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-bold transition-colors cursor-pointer ${
                                splitPdfVisible
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-100'
                            }`}
                            title={`${splitPdfVisible ? 'Skjul' : 'Vis'} ${activeSource.title} (side ${activeSource.page})`}
                        >
                            <Layout className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate max-w-[240px] xl:max-w-[320px]">
                                {splitPdfVisible ? `${activeSourceName} · s. ${activeSource.page}` : `Vis ${activeSourceName}`}
                            </span>
                        </button>
                    )}

                    {activeSource?.url && (
                        <button
                            type="button"
                            onClick={() => setMobileDrawerOpen(true)}
                            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-bold cursor-pointer min-w-0 max-w-[55vw] sm:max-w-none"
                            title={`Åbn ${activeSource.title}, side ${activeSource.page}`}
                        >
                            <BookOpen className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate max-w-[165px] sm:max-w-[260px]">
                                {activeSourceName} · s. {activeSource.page}
                            </span>
                        </button>
                    )}
                </div>
            </header>

            {/* Mobile Guideline Selector */}
            <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 shrink-0 z-10">
                <label htmlFor="mobile-guideline-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    Vælg behandlingsvejledning
                </label>
                <select
                    id="mobile-guideline-select"
                    value={activeGuideline}
                    onChange={(e) => setActiveGuideline(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                    {NAV_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.label}{item.icd ? ` (${item.icd})` : ''} — {item.sourceTag}
                        </option>
                    ))}
                </select>
            </div>

            {/* Split-Screen Workbench Area */}
            <div className="flex flex-1 min-h-0 overflow-hidden">
                {/* Collapsible Left Guideline Navigation */}
                {sidebarOpen && (
                    <aside className="w-56 bg-white border-r border-slate-200 flex-col shrink-0 z-10 overflow-y-auto hidden md:flex">
                        <div className="p-3 space-y-1">
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2.5 py-1.5">
                                Vejledninger (12)
                            </div>
                            {NAV_ITEMS.map((item) => {
                                const isActive = activeGuideline === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setActiveGuideline(item.id)}
                                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors cursor-pointer ${
                                            isActive
                                                ? 'bg-slate-900 text-white font-bold'
                                                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 font-medium'
                                        }`}
                                    >
                                        <div className="flex-1 min-w-0">
                                            <span className="text-xs leading-snug block truncate">{item.label}</span>
                                            <span className={`text-[10px] block mt-0.5 truncate ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                                                {item.sourceTag}{item.icd ? ` · ${item.icd}` : ''}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>
                )}

                {/* Left Content Column (Clinical Summary & Tables) */}
                <main ref={mainRef} className="flex-1 min-w-0 overflow-y-auto bg-[#F8FAFC] p-4 sm:p-6">
                    {activeGuideline === 'akut_beroligende' && (
                        <AkutBeroligendeView
                            onNavigate={onNavigate}
                            onOpenSource={handleOpenSource}
                            activeSource={activeSource}
                        />
                    )}
                    {activeGuideline === 'depression' && (
                        <DepressionGuidelineView
                            onNavigate={onNavigate}
                            guideline={DEPRESSION_GUIDELINE}
                            onOpenSource={handleOpenSource}
                            activeSource={activeSource}
                        />
                    )}
                    {activeGuideline !== 'akut_beroligende' && activeGuideline !== 'depression' && (
                        <ClinicalGuidelineView
                            key={activeGuideline}
                            guidelineKey={activeGuideline}
                            onNavigate={onNavigate}
                            onOpenSource={handleOpenSource}
                            activeSource={activeSource}
                        />
                    )}
                </main>

                {/* Right Column: Permanent Synchronized Original PDF (Desktop lg+) */}
                {splitPdfVisible && activeSource?.url && (
                    <SplitPdfPane
                        url={activeSource.url}
                        title={activeSource.title}
                        page={activeSource.page}
                        sectionLabel={activeSource.sectionLabel}
                        pdfs={activeSource.pdfs}
                        onSelectPdf={handleSelectPdf}
                        onCollapse={() => setSplitPdfVisible(false)}
                        isExpanded={splitPdfExpanded}
                        onToggleExpand={() => setSplitPdfExpanded((prev) => !prev)}
                        highlightQueries={activeSource.highlightQueries}
                        jumpNonce={activeSource.jumpNonce}
                    />
                )}
            </div>

            {/* Mobile / Tablet Overlay Drawer Fallback */}
            <SourcePdfDrawer
                isOpen={mobileDrawerOpen}
                onClose={() => setMobileDrawerOpen(false)}
                pdfUrl={activeSource.url}
                title={activeSource.title}
                page={activeSource.page}
                sectionLabel={activeSource.sectionLabel}
                pdfs={activeSource.pdfs}
                onSelectPdf={handleSelectPdf}
                highlightQueries={activeSource.highlightQueries}
                jumpNonce={activeSource.jumpNonce}
            />
        </div>
    );
}

export default TreatmentGuidelinesApp;

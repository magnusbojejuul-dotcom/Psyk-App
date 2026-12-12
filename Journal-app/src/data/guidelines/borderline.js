export const BORDERLINE_DATA = {
    id: 'borderline',
    authority: 'Sundhedsstyrelsen (National Klinisk Retningslinje)',
    publishedDate: '2019 (Opdatering af NKR 2015)',
    currencyStatus: 'nkr_scope',
    currencyNotice: 'NKR indeholder 10 udvalgte punktnedslag. Retningslinjen giver en Svag anbefaling MOD farmakologisk behandling (antidepressiva, stemningsstabiliserende og antipsykotika) af selve borderline-lidelsen. Al psykofarmaka mod BPF-kernesymptomer er off-label og må kun anvendes målrettet ved dokumenteret komorbiditet eller kortsigtet krisehåndtering (markeret som supplerende nedenfor).',
    title: 'Emotionel Ustabil Personlighedsstruktur — Borderline Type',
    subtitle: 'Diagnostik, evidensbaseret psykoterapi (kort- vs. langvarig, unimodal vs. multimodal), kriseplaner og farmakologisk tilbageholdenhed.',
    pdfs: [
        {
            id: 'nkr_bpf',
            title: 'SST NKR: Emotionel ustabil personlighedsstruktur, borderline type',
            shortTitle: 'SST NKR Borderline 2019',
            authority: 'Sundhedsstyrelsen',
            year: '2019',
            pages: 84,
            url: '/pdf/nkr-for-behandling-af-emotionel-ustabil-personlighedsstruktur-borderline-type-2019.pdf'
        }
    ],
    takeaways: [
        {
            title: 'Psykoterapi er Grundpillen (Kort el. Lang)',
            text: 'NKR 2019: Overvej enten multimodal eller unimodal behandling (ingen sikker effektforskel, Kap. 5) og enten kortvarig (< 12 mdr.) eller langvarig (≥ 12 mdr.) psykoterapi (God praksis, Kap. 6). Psykoedukation har Svag anbefaling FOR.',
            evidence: { strength: 'weak_for', label: 'NKR Kap. 4b–6 · s. 5–6' },
            sourceRef: { pdfId: 'nkr_bpf', page: 5, label: 'NKR BPF · s. 5–6' }
        },
        {
            title: 'Individuelle Kriseplaner ved Selvmordsfare',
            text: 'NKR Kap. 8 (Svag anbefaling FOR): Udarbejd individuelle planer for håndtering af kriseperioder (skal altid udarbejdes ved selvmordsfare) med konkrete mestringsstrategier og akutkontakt.',
            evidence: { strength: 'weak_for', label: 'NKR Kap. 8 · s. 6' },
            sourceRef: { pdfId: 'nkr_bpf', page: 6, label: 'NKR BPF · Kap. 8, s. 6' }
        },
        {
            title: 'Svag Anbefaling MOD Medicin mod BPF',
            text: 'NKR Kap. 9–11 (s. 7): Svag anbefaling MOD antidepressiva, stemningsstabiliserende OG antipsykotika til BPF (alle off-label). Fastsæt mål og seponér ved manglende effekt eller bivirkninger.',
            evidence: { strength: 'weak_against', label: 'NKR Kap. 9–11 · s. 7' },
            sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 9–11, s. 7' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Opsporing & Diagnostik',
            title: 'Ingen Rutinescreening i Primærsektor · Semistruktureret Interview i Psykiatri',
            summary: 'Undgå rutinemæssig brug af screeningsredskaber i almen praksis (høj falsk-positiv/negativ rate). Brug danskvalideret semistruktureret interview ved diagnostik.',
            evidence: { strength: 'good_practice', label: 'NKR Kap. 3–4 · s. 4 & 15' },
            sourceRef: { pdfId: 'nkr_bpf', page: 4, label: 'NKR BPF · Kap. 3–4, s. 4 & 12–15' },
            keyPoints: [
                'Primær sektor (Kap. 3, s. 4): Svag anbefaling MOD rutinemæssig brug af screeningsredskaber (overvej dog tilstedeværelse af mulig BPF ved gentagen selvskade, affektlabilitet, kaotiske relationer og komorbiditet — god praksis).',
                'Diagnostik (Kap. 4, s. 4 & 15): God praksis at anvende et semistruktureret personlighedsinterview. Dansk-validerede instrumenter nævnt i NKR: DIPD-IV, SCID-II, SCID-5-PD og IPDE.',
                'Afdæk altid komorbiditet (depression, PTSD, ADHD, spiseforstyrrelse, rusmidler) grundigt.'
            ],
            action: 'Efter diagnosticering tilbydes patienten psykoedukation om borderline personlighedsstruktur (Kap. 4b, Svag anbefaling FOR, s. 5).'
        },
        {
            stepNumber: 2,
            badge: 'Psykoterapi',
            title: 'Valg af Terapiform, Varighed & Monitorering (Opdateret 2019)',
            summary: 'Både unimodal og multimodal behandling samt kort- (< 12 mdr.) og langvarig (≥ 12 mdr.) psykoterapi kan anvendes.',
            evidence: { strength: 'weak_for', label: 'NKR Kap. 5–7 · s. 5–6' },
            sourceRef: { pdfId: 'nkr_bpf', page: 5, label: 'NKR BPF · Kap. 5–7, s. 5–6' },
            keyPoints: [
                'Multimodal vs. unimodal (Kap. 5, opdateret 2019, s. 5): Svag anbefaling — overvej enten specialiserede multimodale programmer eller unimodal psykoterapi (ingen påvist effektforskel; tilpasses patient og kompleksitet).',
                'Varighed (Kap. 6, opdateret 2019, s. 6): God praksis — overvej enten kortvarig (< 12 mdr.) eller langvarig (≥ 12 mdr.) psykoterapi efter symptombyrde og funktionsniveau.',
                'Monitorering (Kap. 7, opdateret 2019, s. 6): Svag anbefaling MOD jævnlig struktureret monitorering med instrumenter under < 12 mdr. psykoterapi (risiko for forværring af symptomer; NKR undersøgte bl.a. OQ-45, ORS og SRS).'
            ],
            action: 'Sikr tydelige behandlingsrammer, fast kontaktperson/kriseplan og forebyg behandlersplit.'
        },
        {
            stepNumber: 3,
            badge: 'Krisehåndtering',
            title: 'Individuelle Kriseplaner & Nedtrapning af Akut Selvskaderespons',
            summary: 'Udarbejd en skriftlig, individuel kriseplan tidligt i forløbet — særligt ved selvmordsfare eller svær affektgennembrud.',
            evidence: { strength: 'weak_for', label: 'NKR Kap. 8 · s. 6' },
            sourceRef: { pdfId: 'nkr_bpf', page: 6, label: 'NKR BPF · Kap. 8, s. 6' },
            keyPoints: [
                'Individuelle kriseplaner (Kap. 8, s. 6): Svag anbefaling FOR; skal udarbejdes ved selvmordsfare.',
                'Planen beskriver tidlige advarselstegn, konkrete selvberoligende/færdighedsbaserede tiltag (fx fra DAT/MBT), netværkskontakt og klar aftale for kontakt til psykiatrisk akutmodtagelse.',
                'Langvarige tvangsindlæggelser eller polyfarmasi bør så vidt muligt undgås, da det kan forstærke regression og tab af agens.'
            ],
            action: 'Revidér kriseplanen efter enhver akut krise eller indlæggelse.'
        },
        {
            stepNumber: 4,
            badge: 'Farmakologi (Restriktiv)',
            title: 'Svag Anbefaling MOD Psykofarmaka til BPF-Kernesymptomer',
            summary: 'NKR 2019 fraråder rutinemæssig brug af antidepressiva, stemningsstabiliserende og antipsykotika til selve borderline-lidelsen.',
            evidence: { strength: 'weak_against', label: 'NKR Kap. 9–11 · s. 7' },
            sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 9–11, s. 7' },
            keyPoints: [
                'Antidepressiva (Kap. 9, s. 7): Svag anbefaling MOD til BPF. Kun ved samtidig klar depressiv episode / angstlidelse efter gældende retningslinjer.',
                'Stemningsstabiliserende (Kap. 10, s. 7): Svag anbefaling MOD (ingen overbevisende langtidsdata på kernepatologi; obs. teratogenicitet/bivirkninger).',
                'Antipsykotika (Kap. 11, s. 7): Svag anbefaling MOD. Kan kun efter nøje overvejelse forsøges kortvarigt mod svære transiente psykosenære/impulsive krisesymptomer — ALTID med fastsat mål og seponeringstidspunkt.'
            ],
            warning: 'Al medicin ordineret mod BPF-symptomer er off-label. Fastsæt konkrete mål forud for start, revurdér hyppigt og seponér ved manglende effekt — undgå at patienten "samler" polyfarmasi fra tidligere kriser.'
        }
    ],
    medications: [
        {
            category: 'NKR-anbefalinger for Farmakologi (Alle tre klasser: Svag anbefaling MOD til BPF)',
            sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 9–11, s. 7' },
            supplementarySource: 'Klinisk komorbiditets- & krisepraksis (ej NKR-doser)',
            categoryNote: 'NKR 2019 anbefaler MOD rutinemæssig farmakoterapi for BPF og angiver ingen specifikke præparatdoser. Nedenstående viser NKR-klassifikationen sammen med supplerende dansk praksis ved dokumenteret komorbiditet eller kortvarig krise.',
            drugs: [
                {
                    name: 'Antidepressiva (fx Sertralin / SSRI)',
                    class: 'SSRI / Antidepressivum',
                    line: 'Svag anbefaling MOD til BPF (Kun v. komorbiditet)',
                    startDose: 'Ikke angivet i NKR (komorbiditet: fx Sertralin 50 mg)',
                    targetDose: 'Kun ved moderat–svær depression/angst',
                    maxDose: 'Følg DMPG Depression / NRL Angst',
                    notes: 'NKR Kap. 9 (s. 7): Svag anbefaling MOD til behandling af BPF. Hvis der foreligger sikker komorbid depression/angst, følges relevante retningslinjer; undgå høj toksicitet i overdosis (undgå TCA!).',
                    evidence: { strength: 'weak_against', label: 'NKR Kap. 9 · Svag MOD' },
                    sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 9, s. 7' },
                    supplementarySource: 'Komorbiditetsdoser: pro.medicin.dk'
                },
                {
                    name: 'Antipsykotika (fx Quetiapin / Aripiprazol)',
                    class: '2. gen. AP (Off-label)',
                    line: 'Svag anbefaling MOD (Kun kortvarig krise)',
                    startDose: 'Ikke angivet i NKR (off-label praksis: lavest mulige)',
                    targetDose: 'Tidsafgrænset målrettet symptombrug',
                    maxDose: 'Seponér ved manglende effekt',
                    notes: 'NKR Kap. 11 (s. 7): Svag anbefaling MOD antipsykotika til BPF. Al anvendelse er off-label. Undgå kronisk opretholdelse af høje doser efter akut krise — revurdér metabolik og QTc.',
                    evidence: { strength: 'weak_against', label: 'NKR Kap. 11 · Svag MOD' },
                    sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 11, s. 7' },
                    supplementarySource: 'pro.medicin.dk (off-label advarsel)'
                },
                {
                    name: 'Stemningsstabiliserende (fx Lamotrigin / Valproat)',
                    class: 'Antiepileptika / Lithium',
                    line: 'Svag anbefaling MOD',
                    startDose: 'Ikke angivet i NKR',
                    targetDose: 'Ikke rekommanderet til BPF',
                    maxDose: '—',
                    notes: 'NKR Kap. 10 (s. 7): Svag anbefaling MOD til BPF. Valproat er desuden kontraindiceret til fertile kvinder uden PPP. Lithium kan overvejes ved dokumenteret komorbid bipolar lidelse, ikke ren BPF (høj overdosisrisiko!).',
                    evidence: { strength: 'weak_against', label: 'NKR Kap. 10 · Svag MOD' },
                    sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · Kap. 10, s. 7' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Medicingennemgang, Kriseopfølgning & Diagnostiske Instrumenter',
        items: [
            {
                title: 'Struktureret Medicinsanering',
                frequency: 'Ved opstart, hver overgang (indlæggelse → ambulant) & min. halvårligt',
                description: 'Da NKR har svag anbefaling MOD alle 3 psykofarmakaklasser til BPF, skal enhver igangværende off-label ordination have dokumenteret mål, tidsfrist og planlagt seponering ved manglende effekt.',
                sourceRef: { pdfId: 'nkr_bpf', page: 7, label: 'NKR BPF · s. 7' }
            },
            {
                title: 'Psykoterapeutisk Effektmonitorering (Nuanceret 2019)',
                frequency: 'Undgå rutinemæssig højfrekvent måling i kortvarig (< 12 mdr.) terapi',
                description: 'NKR Kap. 7 (opdateret 2019, s. 6) giver Svag anbefaling MOD jævnlig struktureret monitorering i forløb < 12 mdr. pga. tegn på symptomforværring.',
                sourceRef: { pdfId: 'nkr_bpf', page: 6, label: 'NKR BPF · Kap. 7, s. 6' }
            }
        ],
        ratingScales: [
            { name: 'SCID-5-PD / SCID-II / IPDE / DIPD-IV', indication: 'Dansk-validerede semistrukturerede interviews', target: 'Sikker diagnoseafklaring', sourceRef: { pdfId: 'nkr_bpf', page: 15, label: 'NKR BPF · s. 4 & 15' } },
            { name: 'OQ-45 / ORS / SRS', indication: 'Terapimonitoreringsinstrumenter undersøgt i NKR Kap. 7', target: 'Kun selektiv anvendelse (Svag MOD <12 mdr.)', sourceRef: { pdfId: 'nkr_bpf', page: 6, label: 'NKR BPF · s. 6' } }
        ]
    },
    specialGroups: [
        {
            title: 'Benzodiazepiner & Overdosisrisiko (Supplerende sikkerhed)',
            severity: 'critical',
            content: 'Selvom benzodiazepiner ikke er et fokuseret spørgsmål i NKR 2019, tilråder dansk psykiatrisk praksis (jf. SST VEJ 9166/2018) stor tilbageholdenhed ved BPF pga. risiko for paradoks impulshæmningsbrist, afhængighed og blandingsoverdoser. Undgå helt TCA og store pakninger pga. suicidalfare.',
            supplementarySource: 'SST VEJ 9166/2018 & klinisk praksis'
        },
        {
            title: 'Samtidig Alkohol- eller Stofafhængighed',
            severity: 'info',
            content: 'Jf. SST NKR Alkoholafhængighed og samtidig psykisk lidelse (2019) kan dialektisk adfærdsterapi (DAT) og dobbeltfokuseret skematerapi overvejes ved kombinationen borderline + alkoholafhængighed.',
            supplementarySource: 'SST NKR Alkohol/Psykisk lidelse 2019 (s. 7–8)'
        }
    ]
};

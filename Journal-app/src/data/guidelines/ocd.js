export const OCD_DATA = {
    id: 'ocd',
    authority: 'Sundhedsstyrelsen (National Klinisk Retningslinje)',
    publishedDate: '2019 · Version 1.1',
    currencyStatus: 'nkr_scope',
    currencyNotice: 'NKR indeholder udvalgte punktnedslag. Bemærk afgørende forskel fra ældre praksis: SST NKR 2019 anbefaler IMOD kombinationsbehandling (SSRI + KAT) som førstevalg ved moderat–svær OCD (stærk MOD for børn/unge; svag MOD for voksne) og anbefaler at overveje SSRI-seponering efter 6 måneders stabilisering frem for 12 måneder. Specifikke mg-doser af SSRI/clomipramin stammer fra supplerende kilder (pro.medicin.dk).',
    title: 'Behandling af Obsessiv-Kompulsiv Tilstand (OCD)',
    subtitle: 'Kognitiv adfærdsterapi (KAT med ERP) som førstevalg til børn, unge og voksne, indikation for SSRI, antipsykotisk augmentation og seponeringstidspunkt.',
    pdfs: [
        {
            id: 'nkr_ocd',
            title: 'SST NKR: Behandling af obsessiv-kompulsiv tilstand (OCD)',
            shortTitle: 'SST NKR OCD 2019',
            authority: 'Sundhedsstyrelsen',
            year: '2019 (v1.1)',
            pages: 71,
            url: '/pdf/national-klinisk-retningslinje-behandling-af-obsessiv-kompultiv-tilstand.pdf'
        }
    ],
    takeaways: [
        {
            title: '1. Valg: KAT alene — IKKE SSRI + KAT fra start',
            text: 'NKR 2019 fraråder rutinemæssig kombination med SSRI som 1. valg ved moderat–svær OCD: Stærk anbefaling MOD hos børn/unge og Svag anbefaling MOD hos voksne. KAT med eksponering/responshindring (ERP) alene er 1. valg.',
            evidence: { strength: 'strong_against', label: 'NKR Kap. 7–8 · s. 6' },
            sourceRef: { pdfId: 'nkr_ocd', page: 6, label: 'NKR OCD · Kap. 7–8, s. 6' }
        },
        {
            title: 'Atypisk AP-augmentation frarådes generelt',
            text: 'Tillæg af atypisk antipsykotikum har Svag anbefaling MOD (ingen sikker klinisk relevant effekt, men risiko for vægtøgning/bivirkninger). Hvis forsøgt off-label: revurdér diagnose, lav dosis, og seponér efter 1 måned ved manglende effekt.',
            evidence: { strength: 'weak_against', label: 'NKR Kap. 10 · s. 7' },
            sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · Kap. 10, s. 7 & 43' }
        },
        {
            title: 'SSRI-varighed: Overvej seponering efter 6 mdr.',
            text: 'NKR Kap. 11 (Svag anbefaling FOR): Overvej at seponere antidepressiv behandling 6 måneder efter stabilisering frem for 12 måneder (børn, unge og voksne). Nedtrapning langsomt over minimum 2 måneder.',
            evidence: { strength: 'weak_for', label: 'NKR Kap. 11 · s. 7' },
            sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · Kap. 11, s. 7' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Mild OCD (Y-BOCS 10–18)',
            title: 'KAT som Førstevalg ved Mild OCD',
            summary: 'Ved mild OCD bør børn, unge og voksne tilbydes kognitiv adfærdsterapi (KAT) med minimum 6 sessioner (god praksis).',
            evidence: { strength: 'good_practice', label: 'God praksis · Kap. 3' },
            sourceRef: { pdfId: 'nkr_ocd', page: 4, label: 'NKR OCD · Kap. 3–5, s. 4–5' },
            keyPoints: [
                'Y-BOCS / CY-BOCS sværhedsgrader (s. 12 & 14): Mild = 10–18; Moderat–svær > 18; Svær > 24; Remission ≤ 9; Respons = ≥ 30% reduktion.',
                'Børn & unge (Kap. 4, s. 4): Både familiebaseret KAT og standard KAT (med forældreinddragelse) kan overvejes.',
                'Voksne (Kap. 5, s. 5): Både individuel KAT og gruppe-KAT kan overvejes (ligeværdig effekt). Vær tilbageholdende med gruppe-KAT til børn og unge.',
                'Tredjebølge-KAT (fx ACT/metakognitiv/mindfulness) har Svag anbefaling MOD som erstatning for standard KAT (Kap. 6, s. 5).'
            ],
            action: 'Sikr eksponering med responshindring (ERP) som kernen i KAT-forløbet.'
        },
        {
            stepNumber: 2,
            badge: 'Moderat til Svær OCD (> 18)',
            title: 'KAT Alene Først — SSRI Kun ved Manglende Effekt',
            summary: 'Også ved moderat–svær OCD anbefaler NKR KAT alene som førstevalg frem for opstart af kombinationsbehandling (KAT + SSRI).',
            evidence: { strength: 'strong_against', label: 'MOD kombination som 1. valg' },
            sourceRef: { pdfId: 'nkr_ocd', page: 6, label: 'NKR OCD · Kap. 7–9, s. 6' },
            keyPoints: [
                'Børn og unge (Kap. 7, s. 6): Stærk anbefaling MOD at anvende SSRI som tillæg til KAT som førstevalg (SSRI overvejes først hvis KAT ikke har effekt, eller forhold hindrer fuld effekt af KAT).',
                'Voksne (Kap. 8, s. 6): Svag anbefaling MOD at anvende SSRI som tillæg til KAT som førstevalg ("anvend kun efter nøje overvejelse").',
                'Ved fortsat moderat–svær OCD efter endt KAT bør patienten tilbydes et yderligere KAT-forløb (Kap. 9, God praksis, s. 6).'
            ],
            action: 'Opstart først SSRI hvis tilstrækkeligt intensiv KAT/ERP ikke har haft effekt, ved svær depression som komorbiditet, eller hvis symptomerne forhindrer patienten i at deltage i KAT.'
        },
        {
            stepNumber: 3,
            badge: '2. Linje (Farmakologi)',
            title: 'SSRI ved Terapieresistens eller Manglende Mulighed for KAT',
            summary: 'Når SSRI er indiceret, tilstræbes ofte højere doser end ved depression over 10–12 uger (supplerende fra pro.medicin.dk).',
            evidence: { strength: 'supplementary', label: 'Doser: pro.medicin.dk' },
            sourceRef: { pdfId: 'nkr_ocd', page: 36, label: 'NKR s. 36–37 (nævner fluvoxamin RCT)' },
            supplementarySource: 'pro.medicin.dk (SSRI- & Clomipramindosering)',
            keyPoints: [
                'NKR 2019 gennemgår ikke præparatsammenligninger mellem SSRI/clomipramin (omtaler på s. 36 RCT’er med fluvoxamin op til 300 mg/dgl.).',
                'Dansk klinisk praksis (pro.medicin.dk): Fluoxetin (20–60 mg), Sertralin (50–200 mg), Fluvoxamin (100–300 mg), Escitalopram (10–20 mg), Paroxetin (20–60 mg).',
                'Clomipramin (TCA med stærk serotonerg hæmning, typisk 75–250 mg) reserveres til manglende effekt af SSRI pga. antikolinerge/kardiologiske bivirkninger (Rødt i DCS/DPS 2023).',
                'Unge < 25 år bør monitoreres tæt for selvmordstanker ved SSRI-opstart (NKR s. 37).'
            ],
            action: 'Kombination af SSRI + yderligere KAT-forløb giver bedst chance for remission ved svær OCD.'
        },
        {
            stepNumber: 4,
            badge: 'Terapiresistens & Seponering',
            title: 'Atypisk AP-augmentation & Seponering efter 6 Måneder',
            summary: 'NKR har Svag anbefaling MOD atypisk antipsykotikum som augmentation — og anbefaler at overveje SSRI-seponering 6 måneder efter stabilisering.',
            evidence: { strength: 'weak_against', label: 'NKR Kap. 10 & 11 · s. 7' },
            sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · Kap. 10–11, s. 7' },
            keyPoints: [
                'Atypisk AP-augmentation (Kap. 10, s. 7): Svag anbefaling MOD (begrænset evidens af meget lav kvalitet, ingen sikker klinisk relevant effekt vs. vægtøgning/bivirkninger). Off-label i DK.',
                'Hvis augmentation forsøges efter nøje overvejelse: Revurdér diagnosen, giv lav dosis (typisk risperidon el. aripiprazol), og SEPONÉR ved manglende effekt efter 1 måned (s. 7).',
                'Vedligeholdelse & seponering af SSRI (Kap. 11, s. 7): Svag anbefaling FOR at overveje seponering 6 måneder efter stabilisering af symptombilledet frem for 12 måneder hos både børn, unge og voksne (færre bivirkninger/drop-out).',
                'Udtrapningstid (s. 7): Som tommelfingerregel langsom nedtrapning over minimum 2 måneder under monitorering for tilbagefald og seponeringssymptomer.'
            ],
            action: 'Evaluer effekt senest 4 uger efter evt. antipsykotisk augmentation og seponér hvis ingen klar gevinst.'
        }
    ],
    medications: [
        {
            category: 'SSRI & Clomipramin (Kun ved manglende effekt af KAT / særlig indikation)',
            sourceRef: { pdfId: 'nkr_ocd', page: 6, label: 'NKR OCD · Kap. 7–8, s. 6 & 36' },
            supplementarySource: 'Doser & præparatvalg fra pro.medicin.dk (ej i NKR)',
            categoryNote: 'NKR OCD (2019) angiver ikke specifikke mg-doser for enkeltpræparater (nævner kun fluvoxamin 300 mg fra inkluderede RCT’er på s. 36). Nedenstående doser stammer fra pro.medicin.dk.',
            drugs: [
                {
                    name: 'Sertralin',
                    class: 'SSRI',
                    line: 'Supplerende · Typisk 1. valg hvis medicin',
                    startDose: '50 mg',
                    targetDose: '100–200 mg',
                    maxDose: '200 mg/døgn',
                    notes: 'Godkendt til OCD fra 6 år (pædiatrisk start 25 mg for 6–12 år). Lavt interaktionspotentiale og lavere QTc-risiko (Gul i DCS/DPS).',
                    supplementarySource: 'pro.medicin.dk'
                },
                {
                    name: 'Fluoxetin',
                    class: 'SSRI',
                    line: 'Supplerende · Godkendt voksne',
                    startDose: '20 mg',
                    targetDose: '40–60 mg',
                    maxDose: '60 mg/døgn',
                    notes: 'Ofte højere dosis (40–60 mg) ved OCD end ved depression. Potent CYP2D6-hæmmer og lang halveringstid. Gul (kan ikke udskydes før EKG).',
                    supplementarySource: 'pro.medicin.dk'
                },
                {
                    name: 'Fluvoxamin',
                    class: 'SSRI',
                    line: 'Supplerende · Godkendt fra 8 år',
                    startDose: '50 mg',
                    targetDose: '100–300 mg',
                    maxDose: '300 mg/døgn (voksne) / 200 mg (børn)',
                    notes: 'Anvendt i studierne i NKR Kap. 8 (s. 36). Kraftig CYP1A2- og CYP2C19-hæmmer (kontraindiceret med bl.a. agomelatin og tizanidin; øger clozapin/olanzapin).',
                    sourceRef: { pdfId: 'nkr_ocd', page: 36, label: 'NKR OCD · s. 36' },
                    supplementarySource: 'pro.medicin.dk'
                },
                {
                    name: 'Escitalopram / Paroxetin',
                    class: 'SSRI',
                    line: 'Supplerende · Voksne',
                    startDose: 'Esc 10 mg / Parox 20 mg',
                    targetDose: 'Esc 20 mg / Parox 40–60 mg',
                    maxDose: 'Esc 20 mg / Parox 60 mg',
                    notes: 'Escitalopram er Rødt præparat i DCS/DPS 2023 (EKG-krav). Paroxetin hæmmer CYP2D6 og giver udtalte seponeringssymptomer.',
                    supplementarySource: 'pro.medicin.dk'
                },
                {
                    name: 'Clomipramin',
                    class: 'TCA (Serotonerg)',
                    line: 'Supplerende · 3. valg ved SSRI-resistens',
                    startDose: '25 mg',
                    targetDose: '100–250 mg',
                    maxDose: '250 mg/døgn (TDM- & EKG-krav)',
                    notes: 'Antikolinerge bivirkninger, ortostatisme, krampetærskelsænkning og QTc/QRS-risiko (Rødt præparat i DCS/DPS 2023). Kombinér aldrig med højdosis fluvoxamin uden tæt TDM.',
                    supplementarySource: 'pro.medicin.dk'
                }
            ]
        },
        {
            category: 'Augmentation ved Svær Terapiresistent OCD (NKR Kap. 10, s. 7)',
            sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · Kap. 10, s. 7 & 43' },
            drugs: [
                {
                    name: 'Aripiprazol / Risperidon (lavdosis)',
                    class: '2. gen. AP (Off-label)',
                    line: 'Svag anbefaling MOD (kun efter nøje overvejelse)',
                    startDose: 'Arip 2,5–5 mg / Risp 0,5 mg',
                    targetDose: 'Arip 5–10 mg / Risp 0,5–2 mg',
                    maxDose: 'Lav dosis (off-label)',
                    notes: 'NKR Kap. 10 (s. 7): Svag anbefaling MOD rutinemæssig brug (meget lav evidens; ingen påvist klinisk relevant effekt vs. bivirkninger). Revurdér diagnose og seponér efter 1 måned ved manglende effekt.',
                    evidence: { strength: 'weak_against', label: 'Svag anbefaling MOD' },
                    sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · s. 7 & 43' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Monitorering, Effektmål & Skalaer (NKR 2019 s. 7, 12, 14 & 37)',
        items: [
            {
                title: 'Effektevaluering ved Augmentation & SSRI-seponering',
                frequency: '1 måned (augmentation) · 6 mdr. efter stabilisering (SSRI)',
                description: 'Atypisk antipsykotisk augmentation seponeres efter 1 måned ved manglende effekt (s. 7). Overvej seponering af SSRI 6 mdr. efter stabilisering med langsom nedtrapning over minimum 2 måneder (s. 7).',
                sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · Kap. 10–11, s. 7' }
            },
            {
                title: 'Selvmordsrisiko < 25 år ved SSRI',
                frequency: 'Tæt ved opstart og dosisøgning',
                description: 'NKR s. 37 fremhæver øget risiko for suicidaltanker/-adfærd hos unge under 25 år ved antidepressiva sammenlignet med voksne > 25 år.',
                sourceRef: { pdfId: 'nkr_ocd', page: 37, label: 'NKR OCD · s. 37' }
            }
        ],
        ratingScales: [
            { name: 'Y-BOCS / CY-BOCS', indication: 'Sværhedsgrad & behandlingsrespons (voksne/børn)', target: 'Remission ≤ 9 · Respons ≥ 30% fald', sourceRef: { pdfId: 'nkr_ocd', page: 12, label: 'NKR OCD · s. 12 & 14' } }
        ]
    },
    specialGroups: [
        {
            title: 'Børn og Unge (< 18 år)',
            severity: 'warning',
            content: 'KAT (standard eller familiebaseret med forældreinddragelse) er altid førstevalg — NKR giver en STÆRK anbefaling MOD at starte med SSRI + KAT samtidigt ved moderat–svær OCD (s. 6). Vær tilbageholdende med gruppe-KAT til børn/unge (s. 5). Ved behov for SSRI fra 6–8 år kræver opstart børne- og ungdomspsykiatrisk speciallæge.',
            sourceRef: { pdfId: 'nkr_ocd', page: 6, label: 'NKR OCD · s. 4–6' }
        },
        {
            title: 'Differentialdiagnostik & Komorbiditet',
            severity: 'info',
            content: 'Ved manglende effekt af KAT/SSRI eller før antipsykotisk augmentation skal diagnosen altid genovervejes (s. 7): udeluk bl.a. autismespektrumforstyrrelse (rigiditet), skizofreniform tvangssymptomatologi, tics/Tourette eller svær depression.',
            sourceRef: { pdfId: 'nkr_ocd', page: 7, label: 'NKR OCD · s. 7 & 52' }
        }
    ]
};

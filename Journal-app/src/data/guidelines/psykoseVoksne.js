export const PSYKOSE_VOKSNE_DATA = {
    id: 'psykose_voksne',
    authority: 'Region Midtjylland (gengiver Medicinrådet 2020 & SST VEJ 9697/2024) · DCS/DPS 2023',
    publishedDate: 'Version 14 · Gældende fra 22-01-2026',
    currencyStatus: 'current',
    currencyNotice: 'Gældende regional retningslinje (RM v14, jan. 2026) som gengiver Medicinrådets lægemiddelrekommandation (2020) samt monitoreringskrav fra SST Vejledning nr. 9697 (2024). Bemærk: Clozapin ANC-overvågning er opdateret med Lægemiddelstyrelsen/EMA-ændringerne fra sept. 2025.',
    title: 'Medicinsk Behandling af Psykotiske Tilstande (Voksne)',
    subtitle: 'Valg af antipsykotikum (1.–3. behandlingsforsøg), clozapin ved terapiresistens, kardiologisk QTc-håndtering og metabolisk monitorering.',
    pdfs: [
        {
            id: 'rm_ap',
            title: 'Forholdsregler ved anvendelse af antipsykotika (voksne)',
            shortTitle: 'RM Antipsykotika 2026',
            authority: 'Region Midtjylland',
            year: 'Jan 2026 (v14)',
            pages: 15,
            url: '/pdf/forholdsregler_antipsykotika_voksne.pdf'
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
            id: 'rads_2016',
            title: 'RADS Behandlingsvejledning: Psykotiske tilstande (voksne)',
            shortTitle: 'RADS 2016 (historisk)',
            authority: 'RADS',
            year: 'Jan 2016 (v1.6)',
            pages: 4,
            url: '/pdf/beh-jan-2016-psykotiske-tilstande-hos-voksne.pdf'
        }
    ],
    takeaways: [
        {
            title: 'Medicinrådet 1. behandlingsforsøg',
            text: '6 ligeværdige 1. linjepræparater: Amisulprid, Aripiprazol (oplagt 1. valg til nydebuterede), Brexpiprazol, Lurasidon, Paliperidon og Risperidon. Olanzapin, Quetiapin, Haloperidol og Ziprasidon er tidligst ved 3. forsøg.',
            evidence: { strength: 'strong_for', label: 'Medicinrådet · Tabel 1' },
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3' }
        },
        {
            title: 'Clozapin ved behandlingsresistens',
            text: 'Tilbydes efter ≥ 2 adækvate antipsykotika-forsøg uden sufficient effekt. Høj antisuicidal og antipsykotisk effekt, men kræver fast ANC-overvågning samt dosisjustering ved rygeophør.',
            evidence: { strength: 'strong_for', label: 'Medicinrådet · Tabel 1' },
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · s. 3, 5 & 12' },
            supplementarySource: 'EMA / LMST ANC-regler sept. 2025'
        },
        {
            title: 'QTc-grænser (DCS/DPS 2023 & RM 2026)',
            text: 'Udgangs-EKG QTc > 480 ms → kardiolog før start. Under behandling: QTc > 500 ms el. stigning > 60 ms → overvej skift/reduktion; QTc > 550 ms → straks kardiolog mhp. telemetri. Brug QTcF (Fridericia) ved puls > 70/min.',
            evidence: { strength: 'strong_against', label: 'Kardiologisk grænse' },
            sourceRef: { pdfId: 'rm_ap', page: 10, label: 'RM 2026 · s. 10 & DCS/DPS s. 14' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: '1. Behandlingsforsøg',
            title: 'Initial Antipsykotisk Monoterapi (Medicinrådet 2020)',
            summary: 'Vælg ét af de 6 præparater i 1. behandlingsforsøg ud fra bivirkningsprofil og patientpræference. Tilstræb monoterapi.',
            evidence: { strength: 'strong_for', label: 'Medicinrådet · Tabel 1' },
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3–4' },
            keyPoints: [
                '1. behandlingsforsøg (ligestillede i Tabel 1): Amisulprid, Aripiprazol (fremhæves som oplagt 1. valg til nydebuterede behandlingsnaive), Brexpiprazol, Lurasidon, Paliperidon og Risperidon.',
                'Start med lav dosis ("start low, go slow") — særligt ved første psykoseepisode og udenlandske/somatisk sårbare patienter.',
                'Valg efter bivirkningsprofil (Tabel 2, s. 4): Fx lav vægtøgnings-/metabolisk risiko ved Aripiprazol, Lurasidon, Brexpiprazol og Amisulprid; lav EPS-risiko ved Aripiprazol/Quetiapin.',
                'Ved udtalt non-compliance kan tidlig overgang til depot (fx paliperidon eller aripiprazol depot) overvejes.'
            ],
            action: 'Baseline somatisk vurdering før opstart (højde/vægt/taljemål, BT/puls, EKG, HbA1c, lipider, prolaktin samt vurdering af TdP-risikofaktorer).',
            details: 'Effekten af antipsykotika er generelt sammenlignelig på gruppeniveau, hvorfor Medicinrådets rangordning (gengivet i RM Tabel 1) først og fremmest bygger på bivirkningsprofiler og sikkerhed.'
        },
        {
            stepNumber: 2,
            badge: '2. Behandlingsforsøg',
            title: 'Præparatskift ved Manglende Effekt eller Bivirkninger',
            summary: 'Ved manglende effekt efter adækvat dosis og varighed eller uacceptable bivirkninger skiftes til andet 1./2.-forsøgspræparat.',
            evidence: { strength: 'strong_for', label: 'Medicinrådet · Tabel 1' },
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3–5' },
            keyPoints: [
                '2. (og evt. 3.) behandlingsforsøg: Amisulprid, Aripiprazol, Brexpiprazol, Cariprazin, Lurasidon, Paliperidon eller Risperidon.',
                'Cariprazin indgår fra 2. behandlingsforsøg (bl.a. relevant ved fremtrædende negative symptomer).',
                'Krydstitrer forsigtigt over 1–4 uger — undgå permanent antipsykotisk polyfarmasi.'
            ],
            action: 'Dokumentér effekt og bivirkninger systematisk (UKU / klinisk vurdering) før næste skift. Kontrollér evt. plasmakoncentration (TDM) for at udelukke non-compliance eller hurtig metabolisme.',
            details: 'Overvej altid komorbide tilstande (misbrug, affektiv komponent, organisk årsag) ved manglende behandlingsrespons.'
        },
        {
            stepNumber: 3,
            badge: '3. Behandlingsforsøg',
            title: 'Særligt Begrundede Midler (Tidligst 3. Behandlingsforsøg)',
            summary: 'Midler med tungere metabolisk, antikolinerg, ekstrapyramidal eller QTc-risiko reserveres til tidligst 3. forsøg.',
            evidence: { strength: 'weak_for', label: 'Tidligst 3. forsøg' },
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3–4' },
            keyPoints: [
                'Tidligst ved 3. behandlingsforsøg (Medicinrådet Tabel 1): Haloperidol, Olanzapin, Perfenazin (tablet afregistreret i DK), Quetiapin, Sertindol, Ziprasidon og Zuclopenthixol.',
                'Olanzapin er høj-effektivt, men nedprioriteret til 3. forsøg pga. udtalt vægtøgning og metabolisk syndrom.',
                'Sertindol og Ziprasidon kræver særlig kardiologisk agtpågivenhed (QTc-forlængelse).'
            ],
            action: 'Skærp metabolisk overvågning (især Olanzapin/Quetiapin) og EKG-kontrol (især Sertindol, Ziprasidon, Haloperidol).',
            details: 'RADS 2016 (s. 2–3) placerede ligeledes Olanzapin, Haloperidol og Ziprasidon som 3. valg.'
        },
        {
            stepNumber: 4,
            badge: 'Behandlingsresistens',
            title: 'Clozapin (Guldstandard ved Terapiresistens)',
            summary: 'Ved utilstrækkelig effekt af minimum 2 adækvate behandlingsforsøg (forskellige antipsykotika) er Clozapin indiceret.',
            evidence: { strength: 'strong_for', label: 'Behandlingsresistent skizofreni' },
            sourceRef: { pdfId: 'rm_ap', page: 5, label: 'RM 2026 · s. 3, 5 & 12' },
            supplementarySource: 'EMA / Lægemiddelstyrelsen sept. 2025 (ANC-tærskler)',
            keyPoints: [
                'Langsom optitrering fra 12,5 mg dag 1 mhp. at forebygge ortostatisk hypotension, sedation og febrilia/myokarditis.',
                'Opdaterede EU/DK ANC-regler (sept. 2025): Krav om total leukocytter (WBC) er fjernet — kun absolut neutrofiltal (ANC) monitoreres. Opstart ved ANC ≥ 1,5 × 10⁹/L (BEN ≥ 1,0).',
                'Mild neutropeni (ANC 1,0–1,5): behandling kan fortsættes med intensiveret kontrol (2× ugentligt → månedligt). ANC < 1,0: øjeblikkelig seponering, daglige prøver til normalisering, ingen geneksponering.',
                'Rygeophør / skift til e-cigaret (s. 12): Tobaksrøg inducerer CYP1A2. Ved pludseligt rygestop kan P-clozapin stige voldsomt → halver clozapindosis gradvist over 14 dage; mål P-clozapin før og 7 dage efter rygestop!'
            ],
            action: 'Monitorér for myokarditis (især de første 4–8 uger: takykardi, feber, brystsmerter, CRP/troponin) og svær obstipation/ileus.',
            warning: 'Ved glemt clozapin-dosis i > 48 timer skal optitrering genstartes helt fra 12,5 mg pga. risiko for alvorlig ortostatisk kollaps.'
        },
        {
            stepNumber: 5,
            badge: 'EKG & Somatisk Sikkerhed',
            title: 'Kardiologisk QTc-håndtering & Årlig Monitorering',
            summary: 'Struktureret EKG-kontrol efter DCS/DPS 2023 og årlig somatisk kontrol efter SST Vejledning nr. 9697 (2024).',
            evidence: { strength: 'strong_for', label: 'SST VEJ 9697/2024 · Tabel 4' },
            sourceRef: { pdfId: 'rm_ap', page: 10, label: 'RM 2026 · s. 10–12 (Tabel 4)' },
            keyPoints: [
                'Udgangs-EKG QTc > 480 ms (uden grenblok) → drøft med kardiolog før evt. start af QTc-forlængende AP.',
                'Under behandling QTc > 500 ms eller stigning > 60 ms → overvej seponering, dosisreduktion eller skift (fortsæt kun hvis asymptomatisk, på tvingende indikation og efter konference med kardiolog).',
                'QTc > 550 ms (uden grenblok) → kontakt straks kardiolog mhp. vurdering af telemetribehov.',
                'Brug Fridericias formel (QTcF) ved hjertefrekvens > 70/min (især ved clozapin).'
            ],
            action: 'Planlæg faste kontroller jf. Tabel 4 (s. 11): baseline, 4 uger, 3 mdr., 6 mdr., 12 mdr. og derefter årligt (oftere ved olanzapin/quetiapin/clozapin).'
        }
    ],
    medications: [
        {
            category: '1. Behandlingsforsøg (Medicinrådet 2020 · RM Tabel 1, s. 3)',
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3–4' },
            supplementarySource: 'Doseringsintervaller fra pro.medicin.dk',
            categoryNote: 'RM Tabel 1 angiver rangordningen af præparater uden mg-angivelser; viste doseringsintervaller er supplerende fra pro.medicin.dk.',
            drugs: [
                {
                    name: 'Aripiprazol',
                    class: '2. gen. AP (D2/5-HT1A partiel agonist)',
                    line: '1. behandlingsforsøg (oplagt til nydebuterede)',
                    startDose: '10–15 mg',
                    targetDose: '10–30 mg',
                    maxDose: '30 mg/døgn',
                    notes: 'Minimal vægtøgning, lav metabolisk risiko, prolaktinsænkende og ingen QTc-forlængelse (Gul — EKG kan udskydes hos voksne u. risikofaktorer). Obs. akatisi.',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Risperidon',
                    class: '2. gen. AP',
                    line: '1. behandlingsforsøg',
                    startDose: '1–2 mg',
                    targetDose: '2–6 mg',
                    maxDose: '16 mg (typisk ≤ 8 mg)',
                    notes: 'Bred effekt. Dosisafhængig risiko for EPS og hyperprolaktinæmi især > 4–6 mg/døgn. Også 1. valg hos ældre (lav dosis).',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4 & 7' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Paliperidon',
                    class: '2. gen. AP (aktiv metabolit af risperidon)',
                    line: '1. behandlingsforsøg',
                    startDose: '3–6 mg',
                    targetDose: '6–9 mg',
                    maxDose: '12 mg/døgn',
                    notes: 'Minimal hepatisk metabolisme (udskilles renalt — obs. eGFR). Findes som 1-mdr. og 3-mdr. depot.',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Lurasidon',
                    class: '2. gen. AP',
                    line: '1. behandlingsforsøg',
                    startDose: '37 mg',
                    targetDose: '37–74 mg',
                    maxDose: '148 mg/døgn',
                    notes: 'Lav vægtøgnings- og metabolisk risiko; ingen signifikant QTc-forlængelse (Gul, baseline EKG anbefales). SKAL tages sammen med et måltid (≥ 350 kcal) for absorption.',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Brexpiprazol',
                    class: '2. gen. AP (partiel D2-agonist)',
                    line: '1. behandlingsforsøg',
                    startDose: '1 mg',
                    targetDose: '2–4 mg',
                    maxDose: '4 mg/døgn',
                    notes: 'Lav vægtøgning, lav prolaktin- og lav akatisirisiko sammenlignet med aripiprazol (Tabel 2).',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Amisulprid',
                    class: '2. gen. AP (selektiv D2/D3)',
                    line: '1. behandlingsforsøg',
                    startDose: '200–400 mg',
                    targetDose: '400–800 mg',
                    maxDose: '1200 mg/døgn',
                    notes: 'Høj risiko for hyperprolaktinæmi (ofte uanset dosis) og risiko for QTc-forlængelse (Rødt præparat i DCS/DPS Tabel 3). Lav vægtøgning.',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                }
            ]
        },
        {
            category: '2., 3. Forsøg & Behandlingsresistens (Medicinrådet Tabel 1, s. 3)',
            sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3' },
            supplementarySource: 'Doseringsintervaller fra pro.medicin.dk',
            drugs: [
                {
                    name: 'Cariprazin',
                    class: '2. gen. AP (D3/D2 partiel agonist)',
                    line: '2. behandlingsforsøg',
                    startDose: '1,5 mg',
                    targetDose: '3–4,5 mg',
                    maxDose: '6 mg/døgn',
                    notes: 'Medtages fra 2. forsøg. Særligt undersøgt ved negative symptomer. Lang halveringstid for aktiv metabolit (didemethyl-cariprazin).',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1, s. 3' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Olanzapin',
                    class: '2. gen. AP',
                    line: '3. behandlingsforsøg (tidligst)',
                    startDose: '5–10 mg',
                    targetDose: '10–20 mg',
                    maxDose: '20 mg (særligt >20 mg dok.)',
                    notes: 'Høj effektivitet, men tidligst ved 3. forsøg pga. udtalt vægtøgning, dyslipidæmi og diabetesrisiko. Rygestop øger plasmakoncentration (reducer dosis 25–30%, s. 12).',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1 & s. 12' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Quetiapin',
                    class: '2. gen. AP',
                    line: '3. behandlingsforsøg (tidligst)',
                    startDose: '50–100 mg',
                    targetDose: '400–800 mg (skizofreni)',
                    maxDose: '800 mg/døgn',
                    notes: 'Tidligst ved 3. forsøg ved skizofreni. Lav EPS-risiko; væsentlig sedation, vægtøgning, ortostatisme og QTc-risiko (Rødt præparat).',
                    sourceRef: { pdfId: 'rm_ap', page: 3, label: 'RM 2026 · Tabel 1–2, s. 3–4' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Clozapin',
                    class: '2. gen. AP (dibenzodiazepin)',
                    line: 'Behandlingsresistent (efter ≥ 2 forsøg)',
                    startDose: '12,5 mg dag 1',
                    targetDose: '200–450 mg',
                    maxDose: '900 mg/døgn (TDM-styret)',
                    notes: 'Guldstandard ved behandlingsresistens (s. 3, 5). Kræver fast ANC-overvågning (LMST sept. 2025), myokarditis-obs, obstipationsprofylakse og halvering over 14 dage ved rygestop (s. 12).',
                    sourceRef: { pdfId: 'rm_ap', page: 5, label: 'RM 2026 · s. 3, 5 & 12' },
                    supplementarySource: 'EMA / LMST 2025 · pro.medicin.dk'
                }
            ]
        }
    ],
    monitoring: {
        title: 'Somatisk & Paraklinisk Monitorering (Tabel 4 · SST VEJ 9697/2024)',
        items: [
            {
                title: 'Klinisk & Metabolisk Kontrol (Tabel 4)',
                frequency: 'Baseline, 4 uger, 3 mdr., 6 mdr., 12 mdr., derefter årligt',
                description: 'Vægt, BMI, taljeomfang, blodtryk og puls samt faste-HbA1c og lipidstatus (oftere i starten ved olanzapin/clozapin/quetiapin). Bivirkninger (EPS, sedation, seksuelle/antikolinerge) vurderes ved hvert besøg.',
                sourceRef: { pdfId: 'rm_ap', page: 11, label: 'RM 2026 · Tabel 4, s. 11–12' }
            },
            {
                title: 'EKG & QTcF-monitorering',
                frequency: 'Baseline (røde/gule uden udskydelse) + 1–2 uger efter start / >50% dosisøgning',
                description: 'QTc > 480 ms inden start → kardiolog. QTc > 500 ms el. stigning > 60 ms → skift/reduktion overvejes. QTc > 550 ms → straks telemetrivurdering. Brug QTcF (Fridericia) ved puls > 70/min.',
                sourceRef: { pdfId: 'arytmi', page: 14, label: 'DCS/DPS s. 13–14 · RM s. 10' }
            },
            {
                title: 'Clozapin ANC-monitorering (opdateret sept. 2025)',
                frequency: 'Ugentligt uge 1–18 → månedligt uge 19–52 → hver 12. uge år 2 → årligt efter 2 år',
                description: 'Kun ANC monitoreres (total WBC fjernet). Opstart: ANC ≥ 1,5 (BEN ≥ 1,0). ANC 1,0–1,5: fortsæt med skærpet kontrol (2× ugentligt → månedligt). ANC < 1,0: seponér straks, daglige prøver.',
                supplementarySource: 'Lægemiddelstyrelsen / EMA sept. 2025',
                sourceRef: { pdfId: 'rm_ap', page: 11, label: 'RM 2026 · Tabel 4, s. 11' }
            },
            {
                title: 'Prolaktin & TDM (Plasmakoncentration)',
                frequency: 'Ved symptomer / dosisjustering / rygeophør',
                description: 'Mål S-prolaktin ved galaktoré, amenorré eller seksuel dysfunktion (særligt risperidon, paliperidon, amisulprid). Ved rygeophør under clozapin el. olanzapin: mål P-niveau før og 7 dage efter rygestop.',
                sourceRef: { pdfId: 'rm_ap', page: 12, label: 'RM 2026 · s. 11–12' }
            }
        ],
        ratingScales: [
            { name: 'PANSS', indication: 'Psykotiske kernesymptomer', target: '≥ 20–50% reduktion', supplementarySource: 'Klinisk standard (ej nævnt i RM PDF)' },
            { name: 'UKU', indication: 'Systematisk bivirkningsscoring', target: 'Minimeret belastning', sourceRef: { pdfId: 'rm_ap', page: 11, label: 'RM 2026 · Tabel 4, s. 11' } }
        ]
    },
    specialGroups: [
        {
            title: 'Rygeophør & Skift til e-Cigaret (Clozapin / Olanzapin)',
            severity: 'critical',
            content: 'Tobaksrøg (tjærestoffer, ikke nikotin) inducerer CYP1A2. Ved rygeophør falder metabolismen: halver Clozapin-dosis gradvist over 14 dage og mål P-clozapin før og 7 dage efter rygestop! For Olanzapin reduceres dosis typisk med 25–30% (pga. op til 50% stigning i P-olanzapin).',
            sourceRef: { pdfId: 'rm_ap', page: 12, label: 'RM 2026 · s. 12' }
        },
        {
            title: 'Graviditet & Amning',
            severity: 'info',
            content: 'Aripiprazol, quetiapin og olanzapin vurderes sikre under graviditet jf. DPS (2022) / Dansk Guidelines. Følg altid op med kontrol af nyfødte (ekstrapyramidale/seponeringssymptomer). Undgå så vidt muligt polyfarmasi og ubehandlet psykose.',
            sourceRef: { pdfId: 'rm_ap', page: 6, label: 'RM 2026 · s. 6–7' }
        },
        {
            title: 'Ældre (> 65 år) & Demens',
            severity: 'warning',
            content: 'Risperidon er førstevalg (lav startdosis 0,25–0,5 mg; kortvarig behandling, undgå > 2 mg/dgl; kontraindiceret ved Lewy Body/Parkinsons). Levomepromazin og chlorprothixen er kontraindicerede hos ældre pga. kraftig antikolinerg og ortostatisk risiko.',
            sourceRef: { pdfId: 'rm_ap', page: 7, label: 'RM 2026 · s. 7–8' }
        },
        {
            title: 'Substitutionsbehandling med Metadon',
            severity: 'critical',
            content: 'Samtidig behandling med metadon og antipsykotika bør så vidt muligt undgås pga. høj risiko for svær QTc-forlængelse og Torsades de Pointes (metadon er RØDT i DCS/DPS). Overvej i stedet skift til buprenorfin (Grønt/lavere risiko), hvis muligt.',
            sourceRef: { pdfId: 'rm_ap', page: 13, label: 'RM 2026 · s. 12–13' }
        },
        {
            title: 'Specielle Patientprofiler (Maudsley Tabel 3)',
            severity: 'info',
            content: 'RM Tabel 3 samler præparatvalg ved specielle profiler: Nedsat nyrefunktion (aripiprazol, olanzapin, quetiapin), Nedsat leverfunktion (amisulprid, paliperidon, aripiprazol), Diabetes/dyslipidæmi (aripiprazol, lurasidon, brexpiprazol), og Lav krampetærskel (haloperidol, risperidon, aripiprazol — undgå clozapin hvis muligt).',
            sourceRef: { pdfId: 'rm_ap', page: 8, label: 'RM 2026 · Tabel 3, s. 8–9' }
        }
    ]
};

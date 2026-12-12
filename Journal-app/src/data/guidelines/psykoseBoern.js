export const PSYKOSE_BOERN_DATA = {
    id: 'psykose_boern',
    authority: 'RADS & BUP-DK · Suppleret af DCS/DPS 2023 & Medicinrådet 2022',
    publishedDate: 'RADS v1.4 (jan. 2015) · Medicinrådet v1.1 (okt. 2022)',
    currencyStatus: 'older_with_note',
    currencyNotice: 'Den vedlagte lokale PDF er RADS Behandlingsvejledning fra jan. 2015 (v1.4). Medicinrådet godkendte i okt. 2022 en opdateret vejledning (v1.1), hvor Lurasidon nu indgår som EMA-godkendt til skizofreni fra 13 år sammen med Aripiprazol og Paliperidon. Se direkte link til Medicinrådet 2022 nedenfor.',
    title: 'Psykotiske Tilstande hos Børn & Unge (< 18 år)',
    subtitle: 'Aldersspecifik antipsykotisk behandling (13–17 år vs. < 13 år), godkendelsesaldre, dosering og skærpet sikkerhedsovervågning.',
    pdfs: [
        {
            id: 'rads_bu',
            title: 'RADS Behandlingsvejledning: Psykotiske tilstande hos børn/unge',
            shortTitle: 'RADS Børn/Unge 2015',
            authority: 'RADS',
            year: 'Jan 2015 (v1.4)',
            pages: 6,
            url: '/pdf/psykotiske-tilstande-boern-behandlingsvejledning.pdf'
        },
        {
            id: 'arytmi',
            title: 'Arytmi-risiko ved anvendelse af psykofarmaka (s. 18 børn/unge)',
            shortTitle: 'DCS/DPS Arytmi 2023',
            authority: 'DCS, DPS, DSKF & BUP-DK',
            year: 'Feb 2023 (v2)',
            pages: 28,
            url: '/pdf/arytmi_og_antipsykotika.pdf'
        }
    ],
    externalLinks: [
        {
            title: 'Medicinrådet: Antipsykotika til børn og unge (v1.1, okt. 2022)',
            url: 'https://medicinraadet.dk/anbefalinger-og-vejledninger/behandlingsvejledninger-og-laegemiddelrekommandationer/antipsykotika-til-boern-og-unge'
        }
    ],
    takeaways: [
        {
            title: 'Godkendelsesalder & 1./2. Valg (13–17 år)',
            text: 'RADS (2015): Ingen antipsykotika er EMA-godkendt til skizofreni < 15 år; både Aripiprazol og Paliperidon er EMA-godkendt fra 15 år (Medicinrådet 2022: Lurasidon er nu EMA-godkendt fra 13 år). 1. & 2. valg (13–17 år): Aripiprazol, Paliperidon, Quetiapin, Risperidon.',
            evidence: { strength: 'strong_for', label: 'RADS s. 3–4 · MR 2022' },
            sourceRef: { pdfId: 'rads_bu', page: 3, label: 'RADS B&U · s. 3–4' }
        },
        {
            title: 'Skærpet Forsigtighed < 13 år',
            text: 'Antipsykotika bør helst undgås < 13 år. Ved tvingende behov: 1. valg Risperidon (EMA/FDA fra 5 år til andre indikationer); 2. valg Aripiprazol eller Quetiapin; 3. valg Clozapin (terapiresistens). Olanzapin/Haloperidol/Paliperidon medtages IKKE < 13 år.',
            evidence: { strength: 'weak_against', label: 'Høj tilbageholdenhed' },
            sourceRef: { pdfId: 'rads_bu', page: 4, label: 'RADS B&U · s. 3–4' }
        },
        {
            title: 'Baseline EKG er Obligatorisk < 18 år',
            text: 'Undtagelserne om udskudt EKG gælder IKKE børn og unge < 18 år. Tag altid baseline EKG samt vægt/højde/blodprøver før opstart af antipsykotika.',
            evidence: { strength: 'strong_against', label: 'DCS/DPS s. 18' },
            sourceRef: { pdfId: 'arytmi', page: 18, label: 'DCS/DPS 2023 · s. 18' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Udredning & Regler',
            title: 'Speciallægekrav, Somatisk Screening & Baseline EKG',
            summary: 'Behandling med antipsykotika hos børn og unge må kun iværksættes af speciallæge i børne- og ungdomspsykiatri jf. SST vejledning nr. 9733.',
            evidence: { strength: 'strong_for', label: 'SST Krav · RADS s. 3 & 5' },
            sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 3 & 5–6' },
            keyPoints: [
                'Udeluk først organisk/somatisk psykose, stofudløst psykose, affektiv lidelse eller svær belastnings-/autismereaktion.',
                'Ved debuterende psykose afprøves ofte en antipsykotikafri observations- og stabiliseringsperiode med miljøterapi/benzodiazepin ved akut agitation.',
                'Baseline somatik før start (s. 5): Højde, vægt (percentil), taljeomfang, BT/puls, EKG (obligatorisk < 18 år jf. DCS/DPS s. 18), fasteblodsukker/HbA1c, lipider, prolaktin, TSH, nyre/levertal.'
            ],
            action: 'Indhent informeret samtykke fra forældremyndighedsindehavere (og ung ≥ 15 år) inkl. grundig gennemgang af off-label status ved alder < 15 år (el. < 13 år ved lurasidon).'
        },
        {
            stepNumber: 2,
            badge: 'Unge 13–17 år',
            title: '1. & 2. Valg til Unge (13–17 år)',
            summary: '1. og 2. valg (uprioriteret i RADS) omfatter Aripiprazol, Paliperidon, Quetiapin og Risperidon — for 15–17-årige vælges godkendte først.',
            evidence: { strength: 'strong_for', label: 'RADS s. 3–4 · MR 2022' },
            sourceRef: { pdfId: 'rads_bu', page: 3, label: 'RADS B&U · s. 2–4' },
            keyPoints: [
                '15–17 år (RADS s. 3–4): Aripiprazol og Paliperidon har formel EMA-indikation for skizofreni fra 15 år og bør derfor overvejes som første valg sammen med Lurasidon (EMA-godkendt fra 13 år jf. Medicinrådet 2022).',
                '13–14 år: Ingen præparater var EMA-godkendt under 15 år ved RADS 2015 (FDA har godkendt aripiprazol, paliperidon 12+, quetiapin og risperidon fra 13 år; Lurasidon nu EMA-godkendt fra 13 år).',
                'Vælg mellem Aripiprazol, Paliperidon, Quetiapin, Risperidon (og Lurasidon) efter individuel bivirkningsprofil (fx vægtøgning vs. EPS/akatisi vs. prolaktin).'
            ],
            action: 'Start meget lavt (se doseringstabel) og titrer langsomt over uger. Monoterapi skal altid tilstræbes.'
        },
        {
            stepNumber: 3,
            badge: 'Børn < 13 år',
            title: 'Særskilt Algoritme for Børn Under 13 år',
            summary: 'Meget stor tilbageholdenhed. Hvis antipsykotisk behandling er uomgængelig, gælder en snævrere rækkefølge end hos unge.',
            evidence: { strength: 'weak_against', label: 'RADS B&U · s. 4' },
            sourceRef: { pdfId: 'rads_bu', page: 4, label: 'RADS B&U · s. 4' },
            keyPoints: [
                '1. valg (< 13 år): Risperidon (EMA/FDA godkendt fra 5 år til andre indikationer som svær aggression/autisme).',
                '2. valg (< 13 år): Aripiprazol eller Quetiapin.',
                '3. valg (< 13 år): Clozapin (kun ved dokumenteret terapiresistens — studeret fra 7-årsalderen).',
                'Paliperidon, Olanzapin og Haloperidol medtages IKKE i RADS-algoritmen for børn under 13 år.'
            ],
            action: 'Tæt ugentlig klinisk opfølgning for EPS, vægtstigning og sedation.'
        },
        {
            stepNumber: 4,
            badge: '3. Valg & Resistens',
            title: '3. Valg (13–17 år) & Clozapin ved Terapiresistens',
            summary: 'Olanzapin, Haloperidol og Clozapin er reserveret som 3. valg hos 13–17-årige pga. tunge bivirkninger.',
            evidence: { strength: 'weak_against', label: 'RADS B&U · s. 3–4' },
            sourceRef: { pdfId: 'rads_bu', page: 4, label: 'RADS B&U · s. 2–4' },
            keyPoints: [
                '3. valg (13–17 år): Olanzapin, Haloperidol og Clozapin (kun ved behandlingsresistent psykose efter ≥ 2 adækvate forsøg).',
                'Børn og unge har langt højere risiko end voksne for hurtig, massiv vægtøgning på olanzapin og udvikling af dyslipidæmi/prædiabetes.',
                'Haloperidol giver hyppigt akut dystoni og tardive dyskinesier hos unge og bør kun bruges yderst sjældent.'
            ],
            warning: 'Clozapin hos børn/unge (vejledende 225–450 mg) kræver skærpet ANC-kontrol, myokarditis-observation og højtspecialiseret BUP-opfølgning.'
        }
    ],
    medications: [
        {
            category: '1. & 2. Valg (13–17 år) · Eksakte RADS-doseringer (s. 2 & 4)',
            sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · Doser, s. 2 & 4', highlight: ['Dosisinterval i vedligeholdelses'] },
            drugs: [
                {
                    name: 'Aripiprazol',
                    class: '2. gen. AP',
                    line: '1. valg (15–17 år EMA) / 1.–2. valg (13–17 år)',
                    startDose: '2 mg/døgn',
                    targetDose: '10–30 mg/døgn',
                    maxDose: '30 mg/døgn (RADS s. 2)',
                    notes: 'EMA-godkendt til skizofreni fra 15 år (mani fra 13 år). Lavest risiko for vægtøgning og prolaktinstigning; obs. akatisi og træthed.',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2 & 3' }
                },
                {
                    name: 'Paliperidon',
                    class: '2. gen. AP',
                    line: '1. valg (15–17 år EMA) / 1.–2. valg (13–17 år)',
                    startDose: '3 mg/døgn',
                    targetDose: '3–12 mg (< 51 kg: max 6 mg)',
                    maxDose: '12 mg (< 51 kg: 6 mg)',
                    notes: 'EMA-godkendt til skizofreni fra 15 år (FDA 12+). Vægtgrænse < 51 kg: maks. 6 mg/døgn! Risiko for prolaktinstigning og EPS.',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2 & 3' }
                },
                {
                    name: 'Quetiapin',
                    class: '2. gen. AP',
                    line: '1.–2. valg (13–17 år · FDA 13+)',
                    startDose: '50 mg (25 mg × 2)',
                    targetDose: '400–800 mg (200–400 mg × 2)',
                    maxDose: '800 mg/døgn',
                    notes: 'Depottablet er ikke testet hos børn/unge (RADS s. 2). Væsentlig sedation og vægtøgning. Rødt præparat i DCS/DPS 2023 (kræver baseline + kontrol-EKG).',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2 & 4' }
                },
                {
                    name: 'Risperidon',
                    class: '2. gen. AP',
                    line: '1. valg (< 13 år) / 1.–2. valg (13–17 år)',
                    startDose: '0,5 mg/døgn',
                    targetDose: '1–6 mg/døgn',
                    maxDose: '6 mg/døgn',
                    notes: 'Godkendt fra 5 år til svær aggression/autisme; FDA 13+ til skizofreni. Markant risiko for hyperprolaktinæmi (gynækomasti, amenorré) og EPS, især > 4 mg/døgn.',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2 & 4' }
                },
                {
                    name: 'Lurasidon',
                    class: '2. gen. AP',
                    line: '1. behandlingsforsøg (Medicinrådet 2022)',
                    startDose: '37 mg/døgn',
                    targetDose: '37–74 mg/døgn',
                    maxDose: '74 mg/døgn (adolesc.)',
                    notes: 'Tilføjet i Medicinrådets opdatering 2022 efter EMA-godkendelse til skizofreni fra 13 år. Lav metabolisk risiko. Skal indtages med mad.',
                    supplementarySource: 'Medicinrådet B&U v1.1 (okt. 2022)'
                }
            ]
        },
        {
            category: '3. Valg (13–17 år · RADS s. 2 & 4)',
            sourceRef: { pdfId: 'rads_bu', page: 4, label: 'RADS B&U · s. 2 & 4' },
            drugs: [
                {
                    name: 'Clozapin',
                    class: '2. gen. AP',
                    line: '3. valg (kun terapiresistens)',
                    startDose: '12,5 mg',
                    targetDose: '225–450 mg/døgn*',
                    maxDose: 'Individuel (TDM)',
                    notes: 'Kun ved behandlingsresistent psykose (studeret fra 7 år). *Ekspertkonsensusdosering; ingen EMA/FDA-godkendte doser til børn/unge (RADS s. 2).',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2–4' }
                },
                {
                    name: 'Olanzapin',
                    class: '2. gen. AP',
                    line: '3. valg (13–17 år · undgå < 13 år)',
                    startDose: '2,5–5 mg',
                    targetDose: '5–20 mg/døgn',
                    maxDose: '20 mg/døgn',
                    notes: 'Reserveret til 3. valg pga. udtalt vægtøgning og metabolisk belastning hos børn og unge (RADS s. 2–4).',
                    sourceRef: { pdfId: 'rads_bu', page: 2, label: 'RADS B&U · s. 2–4' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Skærpet Pædiatrisk Monitorering (RADS s. 5–6 & DCS/DPS s. 18)',
        items: [
            {
                title: 'Antropometri & Vækstkurve',
                frequency: 'Baseline, ugentligt/månedligt første 3 mdr., derefter hver 3. måned',
                description: 'Højde, vægt (aldersjusterede percentiler) og taljeomfang. Hurtig vægtstigning i de første uger forudsiger svær overvægt.',
                sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 5–6', highlight: ['Monitorering af eventuelle bivirkninger', 'paraklinisk monitorering'] }
            },
            {
                title: 'Obligatorisk Baseline EKG (< 18 år)',
                frequency: 'Altid før opstart + kontrol ved dosisøgning / røde præparater',
                description: 'DCS/DPS (s. 18) fastslår at udskudt EKG IKKE gælder børn og unge < 18 år ved antipsykotika (røde eller gule). Mål QTcF.',
                sourceRef: { pdfId: 'arytmi', page: 18, label: 'DCS/DPS 2023 · s. 18' }
            },
            {
                title: 'Metaboliske Blodprøver & Prolaktin',
                frequency: 'Baseline, 3 mdr. (evt. 4–6 uger), 6 mdr. og hver 6.–12. mdr.',
                description: 'Fasteblodsukker/HbA1c, lipider, lever- og nyretal, leukocytter/ANC samt S-prolaktin og spørgsmål om galaktorré/menstruationsforstyrrelser/gynækomasti.',
                sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 5' }
            },
            {
                title: 'Ekstrapyramidale Bivirkninger (EPS)',
                frequency: 'Ved hver kontrol / dosisjustering',
                description: 'Unge har forhøjet sårbarhed for akut dystoni, akatisi og parkinsonisme — vurdér aktivt før enhver dosisøgning.',
                sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 5' }
            }
        ],
        ratingScales: [
            { name: 'CGAS', indication: 'Global funktionsvurdering (< 18 år)', target: 'Bedring mod > 60–70', supplementarySource: 'Klinisk standard (BUP)' },
            { name: 'UKU-B&U / AIMS', indication: 'Bivirknings- og dyskinesiscreening', target: 'Løbende minimering', sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 5' } }
        ]
    },
    specialGroups: [
        {
            title: 'Graviditet hos Unge Piger & P-piller',
            severity: 'warning',
            content: 'Unge kvinder skal vejledes om prævention. Obs. hyperprolaktinæmi (risperidon/paliperidon) kan give uregelmæssig blødning, nedsat fertilitet og på sigt påvirke knoglemineraltæthed i vækstfasen.',
            sourceRef: { pdfId: 'rads_bu', page: 5, label: 'RADS B&U · s. 5' }
        },
        {
            title: 'Debuterende Psykose vs. Stofudløst Psykose',
            severity: 'info',
            content: 'Screening for cannabis, amfetamin, kokain og NPS er obligatorisk ved debut hos unge. Ved tvivl anbefales stoffri observation og støttende miljøterapi før fast antipsykotikum indledes.',
            sourceRef: { pdfId: 'rads_bu', page: 3, label: 'RADS B&U · s. 3', highlight: ['Lægemiddelrekommandation 13-17 år'] }
        }
    ]
};

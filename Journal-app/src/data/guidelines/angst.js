export const ANGST_DATA = {
    id: 'angst',
    authority: 'Sundhedsstyrelsen / IRF (National Rekommandationsliste) · DCS/DPS (2023)',
    publishedDate: 'Juni 2020 (NRL Almen Praksis)',
    currencyStatus: 'current',
    currencyNotice: 'Baseret på Sundhedsstyrelsens Nationale Rekommandationsliste for farmakologisk behandling af angsttilstande hos voksne (2020). Bemærk: NRL vurderer kun farmakologisk behandling i almen praksis (non-farmakologisk førstevalg med KAT følger pakkeforløb/klinisk praksis) og rangordner ikke klasser (SSRI vs. SNRI) som 1./2. linje (s. 3).',
    title: 'Farmakologisk Behandling af Angsttilstande (Voksne)',
    subtitle: 'Diagnosespecifik præparatvejledning for Generaliseret angst (GAD), Socialfobi, Panikangst samt Andre/uspecificerede angsttilstande jf. SST NRL 2020.',
    pdfs: [
        {
            id: 'nrl_angst',
            title: 'SST/IRF NRL: Farmakologisk behandling af angsttilstande',
            shortTitle: 'SST NRL Angst 2020',
            authority: 'Sundhedsstyrelsen / IRF',
            year: 'Juni 2020',
            pages: 50,
            url: '/pdf/farmakologisk-behandling-i-almen-praksis-af-angsttilstande_2020.pdf'
        },
        {
            id: 'arytmi',
            title: 'Arytmi-risiko ved anvendelse af psykofarmaka (v2)',
            shortTitle: 'DCS/DPS Arytmi 2023',
            authority: 'DCS, DPS, DSKF & BUP-DK',
            year: 'Feb 2023 (v2)',
            pages: 28,
            url: '/pdf/arytmi_og_antipsykotika.pdf'
        }
    ],
    takeaways: [
        {
            title: 'Diagnose bestemmer SSRI/SNRI-valg!',
            text: 'Sertralin er IKKE godkendt eller rekommanderet til GAD i DK! Ved GAD rekommanderes Escitalopram (SSRI), Duloxetin/Venlafaxin (SNRI) eller Pregabalin. Til Socialfobi og Panikangst rekommanderes bl.a. Escitalopram, Sertralin og Venlafaxin.',
            evidence: { strength: 'strong_for', label: 'NRL Tabel 1 · s. 5' },
            sourceRef: { pdfId: 'nrl_angst', page: 5, label: 'NRL 2020 · Tabel 1, s. 5' }
        },
        {
            title: 'Paroxetin kun i særlige tilfælde',
            text: 'Paroxetin er på tværs af GAD, Socialfobi og Panikangst klassificeret som "Rekommanderet i særlige tilfælde" pga. stærk CYP2D6-hæmning, antikolinerge effekter og udtalte seponeringssymptomer.',
            evidence: { strength: 'weak_for', label: 'Særlige tilfælde' },
            sourceRef: { pdfId: 'nrl_angst', page: 11, label: 'NRL 2020 · s. 5, 11 & 23' }
        },
        {
            title: 'Benzodiazepiner & Hydroxyzin (Skærpede krav)',
            text: 'Kun Oxazepam (15–45 mg, kortvarigt ≤ 4 uger jf. VEJ 9166) rekommanderes i særlige tilfælde; øvrige BZD er IKKE rekommanderet (s. 38). Hydroxyzin kræver aktuelt EKG før start (QTc) og frarådes til ældre (s. 34).',
            evidence: { strength: 'strong_against', label: 'NRL s. 34 & 38' },
            sourceRef: { pdfId: 'nrl_angst', page: 38, label: 'NRL 2020 · s. 34 & 38' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Generelle Principper',
            title: 'Psykoterapi Først, Gradvis Optitrering & Forværringsinfo',
            summary: 'Ved opstart af antidepressiva mod angst kan initial symptomforværring optræde de første 1–2 uger — start derfor ofte med halv voksendosis.',
            evidence: { strength: 'strong_for', label: 'NRL · s. 3–4 & VEJ 9899' },
            sourceRef: { pdfId: 'nrl_angst', page: 4, label: 'NRL 2020 · s. 3–4' },
            keyPoints: [
                'Kognitiv adfærdsterapi (KAT) er non-farmakologisk førstevalg ved de fleste angstlidelser (supplerende til NRL, som kun vurderer lægemidler).',
                'Start lavt (fx 5 mg escitalopram el. 25 mg sertralin i 1 uge) for at dæmpe initial uro/agitation.',
                'Ved manglende effekt efter 2–4 uger og under 25 år: følg SST vejledning VEJ 9899/2014 (øget opmærksomhed på selvmordstanker; start < 25 år med depression er speciallægeopgave).',
                'NRL rangordner IKKE mellem rekommanderede præparater i forskellige klasser (s. 3).'
            ],
            action: 'Informér patienten om at anxiolytisk fuld effekt indtræder gradvist over 4–8 uger (og op til 12 uger ved socialfobi/GAD).'
        },
        {
            stepNumber: 2,
            badge: 'Generaliseret Angst (GAD)',
            title: 'Præparatvalg ved Generaliseret Angst (F41.1)',
            summary: 'Rekommanderede lægemidler i NRL Tabel 1: Escitalopram, Duloxetin, Venlafaxin og Pregabalin. Sertralin & Citalopram er IKKE godkendt til GAD.',
            evidence: { strength: 'strong_for', label: 'NRL Tabel 1 · s. 5, 11–18' },
            sourceRef: { pdfId: 'nrl_angst', page: 11, label: 'NRL 2020 · s. 5 & 11–18' },
            keyPoints: [
                'SSRI — Rekommanderet: Escitalopram 10 mg (10–20 mg/døgn). Særlige tilfælde: Paroxetin 20 mg (20–40 mg). (Sertralin og Citalopram er IKKE godkendt til GAD i DK!).',
                'SNRI — Rekommanderet (ligeværdige): Duloxetin 60 mg (30–60 mg/døgn jf. NRL s. 15) og Venlafaxin 75 mg (75–225 mg/døgn).',
                'Gabapentinoider — Rekommanderet: Pregabalin 300 mg (150–600 mg/døgn) — hurtig indsættende effekt, men vær særlig opmærksom på sedation, svimmelhed, trafiksikkerhed og afhængigheds-/misbrugspotentiale (s. 17–18).'
            ],
            warning: 'Citalopram og Escitalopram er Røde præparater (QTc) ligesom Venlafaxin (Rødt i DCS/DPS 2023) — afklar kardiel risikoprofil og baseline EKG før start.'
        },
        {
            stepNumber: 3,
            badge: 'Socialfobi & Panikangst',
            title: 'Præparatvalg ved Socialfobi (F40.1) & Panikangst (F41.0)',
            summary: 'Ved både socialfobi og panikangst rekommanderes Escitalopram, Sertralin og Venlafaxin (samt Citalopram ved panikangst).',
            evidence: { strength: 'strong_for', label: 'NRL Tabel 1 · s. 5, 20–30' },
            sourceRef: { pdfId: 'nrl_angst', page: 20, label: 'NRL 2020 · s. 5 & 20–30' },
            keyPoints: [
                'Socialfobi (s. 5, 20–23): Rekommanderet = Escitalopram 10 mg (5–20 mg), Sertralin 50 mg (50–150 mg), Venlafaxin 75 mg (op til 225 mg; off-label i nogle regier/s. 23). Særlige tilfælde = Paroxetin 20 mg (20–50 mg). (Duloxetin ikke godkendt).',
                'Panikangst m/u agorafobi (s. 5, 27–30): Rekommanderet = Citalopram 20 mg (20–40 mg), Escitalopram 10 mg (10–20 mg), Sertralin 50 mg (50–100 mg jf. NRL s. 27!), Venlafaxin 75 mg (75–225 mg). Særlige tilfælde = Paroxetin 40 mg (40–60 mg).'
            ],
            action: 'Ved panikangst er patienter ekstra følsomme for initial aktivering (palpitationer/uro) — start fx med Citalopram 10 mg el. Sertralin 25 mg.'
        },
        {
            stepNumber: 4,
            badge: 'Andre / Uspecificerede',
            title: 'Buspiron, Hydroxyzin & Kortvarig Benzodiazepin',
            summary: 'Ved andre/uspecificerede angsttilstande bør anxiolytika pga. begrænset evidens eller bivirknings-/afhængighedsrisiko forbeholdes særlige tilfælde.',
            evidence: { strength: 'weak_for', label: 'NRL · s. 31–38' },
            sourceRef: { pdfId: 'nrl_angst', page: 34, label: 'NRL 2020 · s. 31–38' },
            keyPoints: [
                'Buspiron 30 mg (20–60 mg): Rekommanderet i særlige tilfælde (godkendt til angst- og urotilstande; begrænset evidens, langsomt indsættende, intet afhængighedspotentiale, s. 32).',
                'Hydroxyzin 10 mg (10–50 mg, maks. 100 mg): Rekommanderet i særlige tilfælde (kortest mulig tid/lavest dosis). Sundhedsstyrelsen anbefaler aktuelt EKG før start (QTc-risiko). Kraftig antikolinerg — anbefales IKKE til ældre (s. 33–34).',
                'Benzodiazepiner (kortvarig brug, op til 4 uger jf. SST VEJ 9166/2018): KUN Oxazepam 15–45 mg (1–3 dgl.) er "Rekommanderet i særlige tilfælde". Alprazolam, Bromazepam, Clobazam, Diazepam og Lorazepam er IKKE rekommanderet (s. 38).'
            ],
            warning: 'Langvarig benzodiazepinbehandling bør helt undgås pga. tolerans, kognitiv svækkelse, trafikfarlighed og afhængighed.'
        }
    ],
    medications: [
        {
            category: 'Generaliseret Angst (GAD) — NRL Tabel 1, s. 5 & 11–18',
            sourceRef: { pdfId: 'nrl_angst', page: 5, label: 'NRL 2020 · Tabel 1, s. 5 & 11–18' },
            drugs: [
                {
                    name: 'Escitalopram',
                    class: 'SSRI',
                    line: 'Rekommanderet (GAD, Socialfobi, Panik)',
                    startDose: '5–10 mg',
                    targetDose: '10 mg (10–20 mg)',
                    maxDose: '20 mg/døgn (10 mg > 65 år)',
                    notes: 'Eneste SSRI rekommanderet til alle tre hoveddiagnoser (GAD, socialfobi, panikangst) i NRL 2020. Rødt præparat i DCS/DPS 2023 (baseline + kontrol-EKG).',
                    sourceRef: { pdfId: 'nrl_angst', page: 11, label: 'NRL · s. 5 & 11' }
                },
                {
                    name: 'Duloxetin',
                    class: 'SNRI',
                    line: 'Rekommanderet (GAD)',
                    startDose: '30 mg',
                    targetDose: '60 mg (30–60 mg)',
                    maxDose: '120 mg (NRL angiver 30–60 mg)',
                    notes: 'Ligeværdigt rekommanderet SNRI til GAD (NRL s. 15). Ikke godkendt til socialfobi eller panikangst. Gul i DCS/DPS (EKG kan udskydes u. risikofaktorer).',
                    sourceRef: { pdfId: 'nrl_angst', page: 15, label: 'NRL · s. 5 & 15' }
                },
                {
                    name: 'Venlafaxin',
                    class: 'SNRI',
                    line: 'Rekommanderet (GAD, Panik, Socialfobi*)',
                    startDose: '37,5–75 mg',
                    targetDose: '75–225 mg/døgn',
                    maxDose: '225 mg/døgn (NRL s. 15)',
                    notes: 'Bred effekt mod GAD, socialfobi (*75–225 mg) og panikangst. Rødt præparat i DCS/DPS 2023 (EKG + BT-kontrol). Udtalt seponeringssyndrom — langsom udtrapning.',
                    sourceRef: { pdfId: 'nrl_angst', page: 15, label: 'NRL · s. 5, 15 & 23' }
                },
                {
                    name: 'Pregabalin',
                    class: 'Gabapentinoid',
                    line: 'Rekommanderet (GAD)',
                    startDose: '75–150 mg (fordelt 2–3×)',
                    targetDose: '300 mg (150–600 mg)',
                    maxDose: '600 mg/døgn',
                    notes: 'Rekommanderet i NRL 2020 til GAD (s. 17–18). Hurtig effekt (uger). Vigtige advarsler: afhængigheds-/misbrugspotentiale (særligt ved aktuelt/tidligere rusmiddelbrug), svimmelhed/sedation, kørsel (advarselstrekant) og dosisreduktion ved nedsat nyrefunktion.',
                    sourceRef: { pdfId: 'nrl_angst', page: 18, label: 'NRL · s. 17–18' }
                }
            ]
        },
        {
            category: 'Socialfobi, Panikangst & Særlige Tilfælde — NRL s. 5 & 20–38',
            sourceRef: { pdfId: 'nrl_angst', page: 27, label: 'NRL 2020 · s. 5 & 20–38' },
            drugs: [
                {
                    name: 'Sertralin',
                    class: 'SSRI',
                    line: 'Rekommanderet (Socialfobi & Panikangst)',
                    startDose: '25 mg (første uge)',
                    targetDose: '50 mg (Socialfobi 50–150; Panik 50–100)',
                    maxDose: 'Socialfobi 150 mg / Panik 100 mg (NRL)',
                    notes: 'IKKE godkendt/rekommanderet til GAD! Rekommanderet til socialfobi (50–150 mg) og panikangst (50–100 mg, s. 27). Lavt QTc-potentiale (Gul, kan udskydes hos voksne u. risikofaktorer).',
                    sourceRef: { pdfId: 'nrl_angst', page: 27, label: 'NRL · s. 5, 20 & 27' }
                },
                {
                    name: 'Citalopram',
                    class: 'SSRI',
                    line: 'Rekommanderet (Panikangst)',
                    startDose: '10 mg (første uge)',
                    targetDose: '20 mg (20–40 mg)',
                    maxDose: '40 mg/døgn (20 mg > 65 år)',
                    notes: 'Kun rekommanderet til panikangst i NRL 2020 (ej godkendt til GAD/socialfobi). Rødt præparat i DCS/DPS 2023.',
                    sourceRef: { pdfId: 'nrl_angst', page: 27, label: 'NRL · s. 5 & 27' }
                },
                {
                    name: 'Paroxetin',
                    class: 'SSRI',
                    line: 'Særlige tilfælde (GAD, Socialfobi, Panik)',
                    startDose: '10–20 mg',
                    targetDose: '20 mg (GAD/Soc) / 40 mg (Panik)',
                    maxDose: '40–60 mg (se diagnose)',
                    notes: 'Kun rekommanderet i særlige tilfælde (s. 5) pga. kraftig CYP2D6-hæmning, antikolinerg effekt, vægtøgning og udtalte seponeringssymptomer.',
                    sourceRef: { pdfId: 'nrl_angst', page: 11, label: 'NRL · s. 5, 11, 23 & 27' }
                },
                {
                    name: 'Buspiron / Hydroxyzin / Oxazepam',
                    class: 'Azapiron / Antihistamin / Benzodiazepin',
                    line: 'Særlige tilfælde (Andre angsttilstande)',
                    startDose: 'Buspiron 15 mg / Hydr. 10 mg / Oxaz. 15 mg',
                    targetDose: 'Busp 30 (20–60) / Hydr 10–50 / Oxaz 15–45',
                    maxDose: 'Busp 60 / Hydr 100 / Oxaz 45 mg',
                    notes: 'Buspiron: angst/urotilstande, langsom indsættende effekt, begrænset evidens (s. 32). Hydroxyzin: kræver baseline EKG (QTc), ikke til ældre, kortest mulig tid (s. 34). Oxazepam: kortvarigt (≤ 4 uger), eneste BZD rekommanderet i særlige tilfælde (s. 38).',
                    sourceRef: { pdfId: 'nrl_angst', page: 34, label: 'NRL · s. 32, 34 & 38' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Monitorering & Klinisk Effektvurdering (NRL 2020 & DCS/DPS 2023)',
        items: [
            {
                title: 'Kardiel Risikovurdering & EKG',
                frequency: 'Før opstart ved Citalopram, Escitalopram, Venlafaxin & Hydroxyzin',
                description: 'NRL s. 34 kræver aktuelt EKG før Hydroxyzin. DCS/DPS 2023 kategoriserer Citalopram, Escitalopram og Venlafaxin som Røde præparater (baseline + kontrol-EKG efter 1–2 uger og ved dosisøgning > 50%).',
                sourceRef: { pdfId: 'nrl_angst', page: 34, label: 'NRL s. 34 · DCS/DPS s. 15' }
            },
            {
                title: 'Selvmordsrisiko & Initial Forværring (< 25 år)',
                frequency: 'Tæt opfølgning de første 2–4 uger efter start/dosisændring',
                description: 'Unge under 25 år skal monitoreres tæt ved start af SSRI/SNRI jf. SST VEJ 9899 (s. 4). Informér også om øget angst de første 1–2 uger.',
                sourceRef: { pdfId: 'nrl_angst', page: 4, label: 'NRL 2020 · s. 4' }
            },
            {
                title: 'Vedligeholdelse & Langsom Nedtrapning',
                frequency: 'Minimum 6–12 mdr. efter remission før forsigtig aftrapning',
                description: 'Tidlig seponering giver høj tilbagefaldsrate (NRL s. 8–9). Udtrap gradvist over uger–måneder for at undgå seponeringssymptomer (især venlafaxin/paroxetin).',
                sourceRef: { pdfId: 'nrl_angst', page: 8, label: 'NRL 2020 · s. 8–9' }
            }
        ],
        ratingScales: [
            { name: 'HAM-A', indication: 'Primært effektmål i NRL 2020 (GAD/angst)', target: 'Remission ≤ 7 · ≥ 50% reduktion', sourceRef: { pdfId: 'nrl_angst', page: 3, label: 'NRL 2020 · s. 3, 7 & 33' } },
            { name: 'GAD-7 / LSAS / PDSS', indication: 'Klinisk symptommonitorering pr. diagnose', target: '≥ 50% reduktion / mild sværhedsgrad', supplementarySource: 'Klinisk praksis (ikke brugt i NRL 2020)' }
        ]
    },
    specialGroups: [
        {
            title: 'Ældre (> 65 år)',
            severity: 'warning',
            content: 'Max-dosis af Citalopram er 20 mg og Escitalopram 10 mg hos ældre > 65 år. Hydroxyzin anbefales IKKE til ældre pga. kraftig antikolinerg effekt og sedation (NRL s. 34). Oxazepam foretrækkes frem for diazepam ved tvingende kortvarigt behov pga. ingen aktive metabolitter. Kontrollér P-natrium under SSRI/SNRI.',
            sourceRef: { pdfId: 'nrl_angst', page: 34, label: 'NRL 2020 · s. 34 & 38' }
        },
        {
            title: 'Trafik & Kørsel',
            severity: 'warning',
            content: 'Alle benzodiazepiner (undtagen lavdosis oxazepam i særlige tilfælde jf. SST regler), hydroxyzin samt ofte pregabalin i optrapningsfasen er forbundet med sedation og nedsat reaktionsevne — overhold færdselsregler/kørselsforbud jf. NRL s. 34 & 38.',
            sourceRef: { pdfId: 'nrl_angst', page: 38, label: 'NRL 2020 · s. 34 & 38' }
        }
    ]
};

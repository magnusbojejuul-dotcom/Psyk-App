export const SPISEFORSTYRRELSER_DATA = {
    id: 'spiseforstyrrelser',
    authority: 'Sundhedsstyrelsen (NKR Anorexia 2019 & NKR Bulimi 2018) · Klinisk Blodprøvevejledning',
    publishedDate: 'NKR Bulimi 2018 (v1.1) · NKR Anorexia 2019',
    currencyStatus: 'nkr_scope',
    currencyNotice: 'Samler SST NKR for Anorexia Nervosa (2019, 10 anbefalinger — indeholder ikke farmakologi), SST NKR for Moderat og Svær Bulimi (2018 v1.1, 10 anbefalinger) samt den kliniske vejledning om blodprøver og refeeding ved spiseforstyrrelser. Somatiske indlæggelsesgrænser uden for blodprøve-PDF’en er markeret som supplerende.',
    title: 'Behandling af Spiseforstyrrelser (Anoreksi & Bulimi)',
    subtitle: 'Familiebaseret behandling og vægtøgningsmål ved Anoreksi, CBT-BN og Fluoxetin-forbehold ved Bulimi, samt præcise refeeding-grænser (fosfat, kalium, magnesium, tiamin).',
    pdfs: [
        {
            id: 'nkr_an',
            title: 'SST NKR: Behandling af anorexia nervosa',
            shortTitle: 'SST NKR Anoreksi 2019',
            authority: 'Sundhedsstyrelsen',
            year: '2019',
            pages: 79,
            url: '/pdf/national-klinisk-retningslinje-anorexia-nervosa.pdf'
        },
        {
            id: 'nkr_bn',
            title: 'SST NKR: Behandling af moderat og svær bulimi',
            shortTitle: 'SST NKR Bulimi 2018',
            authority: 'Sundhedsstyrelsen',
            year: '2018 (v1.1)',
            pages: 79,
            url: '/pdf/national-klinisk-retningslinje-for-behandling-af-moderat-og-svaer-bulimi.pdf'
        },
        {
            id: 'blodproever',
            title: 'Blodprøver & Refeeding-vejledning (Spiseforstyrrelse)',
            shortTitle: 'Blodprøver & Refeeding',
            authority: 'Klinisk Spiseforstyrrelsesvejledning',
            year: 'Klinisk vejledning',
            pages: 3,
            url: '/pdf/Blodproever_Spiseforstyrrelse.pdf'
        }
    ],
    takeaways: [
        {
            title: 'Anoreksi: Vægtindhentning & Tidlig Udskrivelse',
            text: 'NKR 2019: Sigtemål min. 500 g/uge ambulant og min. 1 kg/uge døgnindlagt; slutmål BMI 20–25 (K) / 21–26 (M) el. ~50-percentil (B&U). Udskriv snarest muligt efter påbegyndt vægtindhentning ved selvstændig spisning (Stærk FOR hos B&U, s. 4–5).',
            evidence: { strength: 'strong_for', label: 'NKR Anoreksi · s. 4–8' },
            sourceRef: { pdfId: 'nkr_an', page: 7, label: 'NKR Anoreksi · s. 4–8' }
        },
        {
            title: 'Bulimi: CBT-BN 1. Valg · SSRI IKKE fra Start',
            text: 'NKR 2018: CBT-BN er Stærk anbefaling FOR hos voksne (s. 4). NKR giver Svag anbefaling MOD SSRI ved behandlingsstart (kortvarig effekt & højere tilbagefald); Fluoxetin 60 mg er eneste godkendte ved manglende effekt af terapi (s. 5, 39–40).',
            evidence: { strength: 'strong_for', label: 'NKR Bulimi · s. 4–5 & 40' },
            sourceRef: { pdfId: 'nkr_bn', page: 5, label: 'NKR Bulimi · s. 4–5 & 39–40' }
        },
        {
            title: 'Refeeding: Fosfat, Kalium & Tiamin 300 mg p.o.',
            text: 'Fosfat < 0,76 (0,30–0,60 tabletter; < 0,30 i.v. i somatik). Kalium ≤ 2,5 el. > 6,5 → telemetri/somatik. Standardtilskud ved indlæggelse: Tiamin 300 mg × 1 p.o. i 3 uger (gerne før mad ved svær underernæring), Multivitamin ×1, Unikalk ×2.',
            evidence: { strength: 'strong_for', label: 'Blodprøver PDF · s. 1–3' },
            sourceRef: { pdfId: 'blodproever', page: 1, label: 'Blodprøver · s. 1–3' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Somatisk Stabilisering & Refeeding',
            title: 'Biokemisk Screening & Forebyggelse af Refeeding-syndrom',
            summary: 'Alle svært underernærede patienter skal sikres elektrolyt- og vitaminberedskab inden og under tidlig kostoptrapning.',
            evidence: { strength: 'strong_for', label: 'Blodprøver PDF · s. 1–3' },
            sourceRef: { pdfId: 'blodproever', page: 1, label: 'Blodprøver PDF · s. 1–3' },
            supplementarySource: 'Somatiske vitale grænser (klinisk praksis)',
            keyPoints: [
                'Standardtilskud under indlæggelse (PDF s. 3): Multivitamin × 1 dgl., Unikalk × 2 dgl., samt Tiamin 300 mg × 1 dgl. p.o. i 3 uger (bør gives før første måltid ved svær underernæring; i.v. kun ved manglende p.o.-indtag).',
                'Fosfat (s. 1): Nedre grænse 0,76 mmol/L (OBS falsk normal/høj ved celleudslip). 0,30–0,60 mmol/L → fosfattabletter (3,2 mM × 3–6 dgl.) og overvej pause i kostoptrapning. < 0,30 mmol/L → indikation for i.v. fosfat i somatikken.',
                'Kalium (s. 2): < 3,0 mmol/L = moderat (start kaliumbehandling straks); ≤ 2,5 mmol/L = svær → somatisk indlæggelse med telemetri + evt. i.v. kalium; > 6,5 mmol/L → akut somatik.',
                'Magnesium (s. 2): Normal 0,7–1,1 mmol/L; lav ≤ 0,5 mmol/L kan give symptomer. Blodsukker (s. 3): Særligt obs. ved leverpåvirkning og BMI < 12 (reaktiv hypoglykæmi i tidlig re-ernæring).'
            ],
            warning: 'Somatiske indlæggelseskriterier (supplerende praksis): Puls < 40/min, systolisk BT < 80 mmHg, forlænget QTc, svær hypoglykæmi, svære elektrolytforstyrrelser eller hurtigt vægttab / BMI < 13.'
        },
        {
            stepNumber: 2,
            badge: 'Anorexia Nervosa (NKR 2019)',
            title: 'Vægtindhentning, Familiebehandling (FBT) & Udskrivelse',
            summary: 'Familiebaseret behandling til børn/unge, struktureret vægtøgning (≥ 500 g/uge ambulant; ≥ 1 kg/uge indlagt) og hurtig tilbagevenden til ambulant/dag-regi.',
            evidence: { strength: 'strong_for', label: 'NKR Anoreksi · Kap. 3–12' },
            sourceRef: { pdfId: 'nkr_an', page: 4, label: 'NKR Anoreksi · s. 4–10' },
            keyPoints: [
                'Udskrivelse (Kap. 3, s. 4–5): Stærk anbefaling (børn/unge) / God praksis (voksne) for at udskrive snarest muligt efter påbegyndt vægtindhentning ved selvstændig spisning og somatisk stabilitet til intensiv dag-/ambulant behandling.',
                'Vægtindhentningsmål (Kap. 7, s. 7–8): Specifikke mål bør fastsættes — mindst 500 g/uge ambulant og mindst 1 kg/uge under døgnindlæggelse.',
                'Slut-vægtmål (Kap. 8, s. 8): Børn/unge = tidligere vækstkurve / ~50-percentil; Voksne = BMI 20–25 kg/m² (kvinder) og BMI 21–26 kg/m² (mænd) samt normalisering af menstruation/libido/fedtprocent.',
                'Psykoterapi & netværk (Kap. 4, 6, 9, 10, s. 5–9): Familiebaseret behandling 1. valg til børn/unge (Svag FOR); pårørende inddrages hos voksne; individuel og gruppe ligeværdige; spisetræning/måltidsstøtte ambulant (God praksis); vejledt fysisk aktivitet i vægtøgningsfase (Svag FOR).'
            ],
            action: 'Evaluer og overvej intensivering/skift hvis der ikke opnås vægtindhentning inden for 1–2 mdr. (børn/unge) eller 6–12 sessioner / 1–3 mdr. (voksne) (Kap. 5, s. 6).'
        },
        {
            stepNumber: 3,
            badge: 'Bulimia Nervosa (NKR 2018)',
            title: 'CBT-BN som Førstevalg · Ernæringsintervention & Monitorering',
            summary: 'Kognitiv adfærdsterapi målrettet bulimi (CBT-BN) har Stærk anbefaling FOR som førstevalg til voksne. Børn/unge tilbydes FBT-BN eller tilpasset CBT-BN.',
            evidence: { strength: 'strong_for', label: 'NKR Bulimi · Stærk FOR' },
            sourceRef: { pdfId: 'nkr_bn', page: 4, label: 'NKR Bulimi · Kap. 3–12, s. 4–7' },
            keyPoints: [
                'Voksne (Kap. 3–4, s. 4): Stærk anbefaling FOR CBT-BN som førstevalg; individuel og gruppebehandling kan begge overvejes.',
                'Børn & unge (Kap. 5–6, s. 4–5): Svag anbefaling FOR familiebaseret behandling (FBT-BN) eller tilpasset individuel CBT-BN med forældreinddragelse.',
                'Ernæringsintervention (Kap. 9, God praksis, s. 6): Individualiseret (især ved somatisk påvirkning) eller standardiseret ernæringsstøtte for at stabilisere spisemønster.',
                'Monitorering (Kap. 10, God praksis, s. 6): Systematisk evaluering senest 12 uger efter start, derefter hver 3.–6. måned (EDE, EDE-Q — vær opmærksom på at EDI ikke måler bulimisk adfærd). Tilbyd tilbagefaldsforebyggelse efter ophør af adfærdssymptomer (Kap. 12, s. 7).'
            ],
            action: 'Overvej dagbehandling (især ved behov for daglig måltidsstøtte) eller intensiveret ambulant indsats ved manglende effekt (Kap. 11, s. 6).'
        },
        {
            stepNumber: 4,
            badge: 'Farmakologi (Restriktiv)',
            title: 'SSRI ved Bulimi (Kun Supplement) · Off-label ved Anoreksi',
            summary: 'Ved bulimi frarådes SSRI ved behandlingsstart (Svag anbefaling MOD). Ved anoreksi dækker NKR ikke medicin.',
            evidence: { strength: 'weak_against', label: 'NKR Bulimi Kap. 8 · s. 5 & 40' },
            sourceRef: { pdfId: 'nkr_bn', page: 5, label: 'NKR Bulimi · s. 5 & 39–40' },
            keyPoints: [
                'Bulimi (Kap. 8, s. 5 & 39–40): Svag anbefaling MOD rutinemæssig anvendelse af SSRI ved behandlingsstart til voksne (effekten er kortvarig og tilbagefaldsraten højere end ved terapi alene).',
                'Hvis psykoterapi ikke har haft tilstrækkelig effekt ved bulimi: Fluoxetin er det ENESTE SSRI godkendt til reduktion af overspisninger/opkastninger som supplement til psykoterapi (studier benytter 60 mg/dag, s. 40; gives typisk min. 5–6 mdr., s. 39).',
                'Anoreksi: NKR 2019 omtaler ingen farmakologisk behandling. Antidepressiva har ringe effekt ved svær undervægt; lavdosis olanzapin anvendes kun sjældent off-label i specialregi ved svær rigiditet/angst efter EKG.'
            ],
            warning: 'Bupropion er KONTRAINDICERET ved både anoreksi og bulimi pga. markant øget risiko for krampeanfald. Vær opmærksom på forlænget QTc ved hypokaliæmi + psykofarmaka.'
        }
    ],
    medications: [
        {
            category: 'Psykofarmaka ved Bulimi & Supplerende Praksis',
            sourceRef: { pdfId: 'nkr_bn', page: 40, label: 'NKR Bulimi · Kap. 8, s. 5 & 39–40' },
            drugs: [
                {
                    name: 'Fluoxetin',
                    class: 'SSRI',
                    line: 'Svag anbefaling MOD v. start · Supplement v. manglende terapieffekt',
                    startDose: '20 mg (optrappes)',
                    targetDose: '60 mg/dag (bulimi-studier, NKR s. 40)',
                    maxDose: '60 mg/døgn',
                    notes: 'Eneste SSRI med godkendt indikation til bulimi som supplement til psykoterapi. NKR s. 5 giver Svag anbefaling MOD opstart ved behandlingsstart (forbeholdes manglende effekt af CBT-BN el. komorbid depression). OBS QTc (Gul — udskydes ikke før EKG) og selvmordstanker < 25 år.',
                    evidence: { strength: 'weak_against', label: 'Svag MOD ved opstart' },
                    sourceRef: { pdfId: 'nkr_bn', page: 40, label: 'NKR Bulimi · s. 5 & 39–40' }
                },
                {
                    name: 'Olanzapin (kun speciel off-label AN-praksis)',
                    class: '2. gen. AP',
                    line: 'Supplerende · Ikke omfattet af NKR Anoreksi',
                    startDose: '2,5 mg',
                    targetDose: '2,5–10 mg',
                    maxDose: '10 mg/døgn (off-label)',
                    notes: 'Ikke vurderet i NKR Anoreksi (2019). Anvendes i visse specialafsnit off-label kortvarigt ved svær kropsforvrængning, dødsangst omkring spisning el. hyperaktivitet. Kræver baseline EKG.',
                    supplementarySource: 'Klinisk specialpraksis (ej i NKR)'
                }
            ]
        }
    ],
    monitoring: {
        title: 'Biokemi, Refeeding & Effektmonitorering (Blodprøver PDF s. 1–3)',
        items: [
            {
                title: 'P-Fosfat (Refeeding-nøglemarkør)',
                frequency: 'Baseline før re-ernæring og hyppigt i de første 1–2 uger',
                description: 'Nedre grænse 0,76 mmol/L. Ved 0,30–0,60 mmol/L: fosfattabletter (3,2 mM × 3–6 dgl.) og overvej pause i kostoptrapning. Ved < 0,30 mmol/L: i.v.-tilskud i somatikken. OBS falsk normal/høj fosfat ved cellehenfald.',
                sourceRef: { pdfId: 'blodproever', page: 1, label: 'Blodprøver · s. 1' }
            },
            {
                title: 'P-Kalium, P-Magnesium & Blodsukker',
                frequency: 'Baseline og tæt efter opstart / ved opkast/laksantia',
                description: 'Kalium < 3,0 → start tilskud straks; ≤ 2,5 → somatisk telemetri; > 6,5 → akut somatik (s. 2). Magnesium normal 0,7–1,1 (≤ 0,5 symptomer, s. 2). Blodsukker obs. ved leverpåvirkning og BMI < 12 (s. 3).',
                sourceRef: { pdfId: 'blodproever', page: 2, label: 'Blodprøver · s. 2–3' }
            },
            {
                title: 'Standard Vitamintilskud ved Indlæggelse',
                frequency: 'Dagligt fra indlæggelsesstart',
                description: 'Multivitamin × 1 dgl., Unikalk × 2 dgl. og Tiamin 300 mg × 1 dgl. p.o. i 3 uger (gerne før første måltid ved svær underernæring).',
                sourceRef: { pdfId: 'blodproever', page: 3, label: 'Blodprøver · s. 3' }
            }
        ],
        ratingScales: [
            { name: 'EDE / EDE-Q', indication: 'Dansk-valideret monitorering af spiseforstyrrelse', target: 'Bulimi: senest uge 12, herefter hver 3.–6. mdr.', sourceRef: { pdfId: 'nkr_bn', page: 6, label: 'NKR Bulimi · Kap. 10, s. 6' } },
            { name: 'Vægtkurve / BMI', indication: 'Anoreksi vægtindhentnings- & slutmål', target: '≥ 500 g/uge (amb) · ≥ 1 kg/uge (indl.) · BMI 20–25/21–26', sourceRef: { pdfId: 'nkr_an', page: 8, label: 'NKR Anoreksi · s. 7–8' } }
        ]
    },
    specialGroups: [
        {
            title: 'Børn og Unge (< 18 år)',
            severity: 'warning',
            content: 'Familiebaseret behandling (FBT / FBT-BN) er anbefalet som førstevalg til hjemmeboende børn og unge ved både anoreksi (NKR Kap. 9, s. 9) og bulimi (NKR Kap. 5, s. 4). Ved anoreksi skal børn/unge udskrives snarest muligt efter påbegyndt vægtindhentning ved selvstændig spisning (Stærk anbefaling FOR, s. 4).',
            sourceRef: { pdfId: 'nkr_an', page: 9, label: 'NKR AN s. 4 & 9 · NKR BN s. 4' }
        },
        {
            title: 'Bupropion Kontraindikation & Elektrolyt/QTc-fare',
            severity: 'critical',
            content: 'Bupropion er kontraindiceret ved nuværende eller tidligere anoreksi/bulimi pga. kramperisiko. Ved opkastnings- og laksantiamisbrug giver hypokaliæmi (< 3,5 mmol/L) markant øget risiko for Torsades de Pointes ved samtidig behandling med SSRI/antipsykotika.',
            supplementarySource: 'pro.medicin.dk & DCS/DPS 2023 (Tabel 2)'
        }
    ]
};

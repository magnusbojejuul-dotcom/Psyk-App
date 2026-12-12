export const BIPOLAR_DATA = {
    id: 'bipolar',
    authority: 'RADS (Okt 2015 / Feb 2016) & Sundhedsstyrelsen NKR (2014)',
    publishedDate: 'RADS okt. 2015 (pixi feb. 2016) · SST NKR 2014',
    currencyStatus: 'older_with_note',
    currencyNotice: 'Danske nationale grunddokumenter er fra 2014–2016 (RADS 2015/2016 og SST NKR 2014). Sikkerhedsadvarsler for Valproat er opdateret med gældende EMA/Lægemiddelstyrelsen-restriktioner (graviditetsforebyggende program for kvinder samt 2024-advarsel for mænd), og præparatvalg for Lithium afspejler markedsførte danske præparater (Litarex 6 mmol).',
    title: 'Medicinsk Behandling af Bipolar Lidelse',
    subtitle: 'Faseopdelt behandling af akut mani, akut bipolar depression, blandingstilstande, Type II og vedligeholdelsesbehandling hos voksne samt børn/unge.',
    pdfs: [
        {
            id: 'rads_bip',
            title: 'RADS Behandlingsvejledning: Bipolar lidelse',
            shortTitle: 'RADS Bipolar 2015',
            authority: 'RADS',
            year: 'Okt 2015',
            pages: 13,
            url: '/pdf/beh-bipolar-okt-2015-221233.pdf'
        },
        {
            id: 'rads_pixi',
            title: 'RADS Pixi-udgave: Bipolar lidelse',
            shortTitle: 'RADS Pixi 2016',
            authority: 'RADS',
            year: 'Feb 2016',
            pages: 4,
            url: '/pdf/bipolar-lidelse-pixiudgave-februar-2016.pdf'
        },
        {
            id: 'nkr_bip',
            title: 'SST NKR: Farmakologisk behandling af bipolar lidelse',
            shortTitle: 'SST NKR 2014',
            authority: 'Sundhedsstyrelsen',
            year: '2014',
            pages: 111,
            url: '/pdf/nkr-for-farmakologisk-behandling-af-bipolar-lidelse.pdf'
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
            title: 'Akut Bipolar Depression: Tre 1. Valg',
            text: 'RADS Tabel 1 (s. 2): Lithium, Quetiapin OG Lamotrigin er alle 1. valg (stærk anbefaling, min. 70%). Lurasidon og Olanzapin er 2. valg ("Overvej"). Antidepressiva som monoterapi ved Type I er kontraindiceret.',
            evidence: { strength: 'strong_for', label: 'RADS · Stærk anbefaling' },
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
        },
        {
            title: 'Akut Mani & Maniforebyggelse',
            text: 'Akut mani 1. valg: Aripiprazol, Olanzapin, Quetiapin, Risperidon, Lithium. Maniforebyggende 1. valg: Lithium, Aripiprazol, Quetiapin (Olanzapin, Risperidon og Valproat er kun "Overvej").',
            evidence: { strength: 'strong_for', label: 'RADS · Tabel 1, s. 2' },
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
        },
        {
            title: 'Lithium-TDM & Valproat-sikkerhed',
            text: 'S-Lithium (12-t dalværdi): Vedligeholdelse 0,5–0,8 mmol/L; akut depression 0,6–1,2 mmol/L; akut mani 0,8–1,2 mmol/L. Valproat er kontraindiceret til fertile kvinder uden PPP og har skærpede forholdsregler for mænd (2024).',
            evidence: { strength: 'strong_against', label: 'RADS s. 9 · EMA 2024' },
            sourceRef: { pdfId: 'rads_bip', page: 9, label: 'RADS s. 6 & 9 · Pixi s. 4' },
            supplementarySource: 'EMA / LMST Valproat-opdatering 2024'
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Klassifikation',
            title: 'Type I, Type II & Blandingstilstande — Faseopdelt Valg',
            summary: 'Behandlingen styres af aktuel episode (mani, depression, blandingstilstand), sygdomstype (I vs. II) og dominerende polaritet.',
            evidence: { strength: 'strong_for', label: 'RADS · Tabel 1–2' },
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · s. 2–4' },
            keyPoints: [
                'Bipolar Type I: Mindst én verificeret manisk episode.',
                'Bipolar Type II: Hypomanier + depressioner (aldrig fuld mani). Her kan SSRI i visse tilfælde overvejes i monoterapi (svag anbefaling, Tabel 2 s. 4), mens SNRI og TCA frarådes.',
                'Udeluk somatiske differentialdiagnoser (thyreoidea, steroider, rusmidler) og tag baseline blodprøver + EKG før opstart.'
            ],
            action: 'Vælg præparat der helst både kan behandle den akutte episode og fortsættes i forebyggende vedligeholdelsesbehandling.'
        },
        {
            stepNumber: 2,
            badge: 'Akut Mani',
            title: 'Akut Manisk Episode (RADS Tabel 1, s. 2)',
            summary: '1. valg (stærk anbefaling, min. 70%): Aripiprazol, Olanzapin, Quetiapin, Risperidon eller Lithium.',
            evidence: { strength: 'strong_for', label: 'Stærk anbefaling' },
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2 & 6' },
            keyPoints: [
                '1. valg ("Anvend", stærk anbefaling): Aripiprazol, Olanzapin, Quetiapin, Risperidon eller Lithium (optitreret til S-lithium 0,8–1,0 mmol/L; indlagt op til 1,2 mmol/L, s. 6).',
                '2. valg ("Overvej", svag anbefaling): Asenapin, Valproat eller Ziprasidon. Øvrige ("Anvend ikke rutinemæssigt"): Carbamazepin, Haloperidol, Paliperidon.',
                'Ved manglende effekt af monoterapi overvejes kombination af Lithium (el. Valproat) + atypisk antipsykotikum (s. 6).',
                'ECT er meget effektivt og indiceret ved livstruende/delirøs mani eller manglende medikamentel effekt.'
            ],
            action: 'Seponér evt. igangværende antidepressivum straks ved mani eller blandingstilstand.',
            warning: 'Valproat må IKKE gives til piger eller kvinder i den fødedygtige alder, medmindre graviditetsforebyggende program (PPP) er opfyldt. Mænd skal informeres om potentiel risiko ved befrugtning inden for 3 mdr. efter behandling (EMA/LMST 2024).'
        },
        {
            stepNumber: 3,
            badge: 'Akut Bipolar Depression',
            title: 'Akut Bipolar Depression (RADS Tabel 1, s. 2)',
            summary: '1. valg (stærk anbefaling, min. 70%): Lithium, Quetiapin OG Lamotrigin. Antidepressiva alene er kontraindiceret ved Type I.',
            evidence: { strength: 'strong_for', label: 'Stærk anbefaling' },
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' },
            keyPoints: [
                '1. valg ("Anvend"): Lithium, Quetiapin (typisk 300 mg) OG Lamotrigin (kræver langsom optitrering over uger).',
                '2. valg ("Overvej"): Lurasidon (maks. 74 mg) og Olanzapin.',
                'Antidepressiva (SSRI): Må ved Type I KUN anvendes som tillæg under antimanisk dække ("Anvend ikke rutinemæssigt" alene pga. manisk switch).',
                'Gennembrudsdepression (SST NKR 2014, s. 5–8): På lithium → overvej tillæg af lamotrigin, quetiapin eller SSRI; på atypisk antipsykotikum → tillæg af lamotrigin eller SSRI; på antikonvulsivum → tillæg af atypisk AP eller SSRI.'
            ],
            action: 'Optitrér Lamotrigin strengt efter skema for at minimere risiko for Stevens-Johnson syndrom (hurtig seponering ved hududslæt).'
        },
        {
            stepNumber: 4,
            badge: 'Blandingstilstand & Type II',
            title: 'Blandingstilstande & Bipolar Type II (RADS s. 3–4)',
            summary: 'Blandingstilstande har høj selvmordsrisiko; SSRI skal seponeres. Type II kan behandles med Quetiapin, Lithium, Lamotrigin eller (udvalgt) SSRI.',
            evidence: { strength: 'weak_for', label: 'RADS · Tabel 2, s. 3–4' },
            sourceRef: { pdfId: 'rads_bip', page: 3, label: 'RADS 2015 · s. 3–4' },
            keyPoints: [
                'Manisk blandingstilstand (s. 3): Overvej Aripiprazol, Asenapin, Olanzapin, Valproat eller Ziprasidon.',
                'Depressiv blandingstilstand (s. 3): Overvej Quetiapin, Olanzapin eller Ziprasidon.',
                'Bipolar Type II (Tabel 2, s. 4): 1. valg Quetiapin; "Overvej" (svag anbefaling) Lithium, Lamotrigin samt SSRI (evt. monoterapi — i modsætning til Type I). SNRI og TCA har svag anbefaling imod.'
            ],
            action: 'Vurdér suicidalfare tæt ved enhver blandingstilstand og inddrag kriseplan/eventuel indlæggelse.'
        },
        {
            stepNumber: 5,
            badge: 'Vedligeholdelse & TDM',
            title: 'Langtidsforebyggelse & Lithium-monitorering',
            summary: 'Efter 1. maniske episode anbefales vedligeholdelsesbehandling i mindst 1 år (RADS s. 6). Lithium er centralt pga. antisuicidal effekt.',
            evidence: { strength: 'strong_for', label: 'RADS · Tabel 1 & s. 6, 9' },
            sourceRef: { pdfId: 'rads_bip', page: 6, label: 'RADS · Tabel 1, s. 2, 6 & 9' },
            keyPoints: [
                'Maniforebyggelse (Tabel 1, s. 2): 1. valg = Lithium, Aripiprazol, Quetiapin. 2. valg ("Overvej") = Olanzapin, Risperidon, Valproat.',
                'Depressionsforebyggelse (Tabel 1, s. 2): 1. valg = Lithium, Quetiapin, Lamotrigin. 2. valg ("Overvej") = Olanzapin.',
                'Eksakte S-Lithium grænser (RADS s. 9 & Pixi s. 4): Vedligeholdelse 0,5–0,8 mmol/L; akut depression 0,6–1,2 mmol/L; akut mani 0,8–1,2 mmol/L.',
                'NKR 2014 (s. 5): Vedligeholdelsesbehandling med kombinationen af lithium + antipsykotikum/valproat efter remission af svær mani el. depression mindst 6–12 måneder.'
            ],
            action: '12-timers dalværdi for S-Lithium tages 5–7 dage efter start/dosisændring og derefter hver 3. måned; nyretal (eGFR), Ca²⁺, TSH og EKG hver 6.–12. måned.'
        }
    ],
    medications: [
        {
            category: 'Stemningsstabiliserende & Antipsykotika (RADS 2015 Tabel 1 & s. 8–10)',
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2 & 8–10' },
            drugs: [
                {
                    name: 'Lithium (Litarex)',
                    class: 'Stemningsstabiliserende',
                    line: '1. valg (Mani, Dep. & Vedligehold)',
                    startDose: '1–2 depottbl. à 6 mmol (6–12 mmol)',
                    targetDose: '12-t S-Li: 0,5–0,8 (vedligehold)',
                    maxDose: '0,8–1,2 mmol/L (akut mani/dep)',
                    notes: 'Dansk markedsført depotpræparat er Litarex (lithiumcitrat 6 mmol ≈ 42 mg Li⁺/tbl; findes også som lithiumcarbonat 8,1 mmol). Dokumenteret antisuicidal effekt. Obs. dehydrering, NSAID, ACE-hæmmere og thiazider. Rødt præparat i DCS/DPS 2023 (EKG-krav).',
                    sourceRef: { pdfId: 'rads_bip', page: 9, label: 'RADS s. 6 & 9 · Pixi s. 4' },
                    supplementarySource: 'Styrke & salt: pro.medicin.dk (Litarex 6 mmol)'
                },
                {
                    name: 'Quetiapin',
                    class: '2. gen. AP',
                    line: '1. valg (Mani, Dep. & Vedligehold)',
                    startDose: '50–100 mg (mani oftest højere)',
                    targetDose: '300 mg (dep.) / 400–800 mg (mani)',
                    maxDose: '800 mg/døgn',
                    notes: 'Eneste antipsykotikum som er 1. valg på tværs af både akut mani, akut bipolar depression, maniforebyggelse og depressionsforebyggelse i RADS. Obs. vægtøgning, lipider, sedation og EKG (Rødt præparat).',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
                },
                {
                    name: 'Lamotrigin',
                    class: 'Antiepileptikum / Stemningsstabiliserende',
                    line: '1. valg (Bipolar Dep. & Dep.-forebyggelse)',
                    startDose: '25 mg (halveres ved valproat!)',
                    targetDose: '200 mg (100–400 mg)',
                    maxDose: '400 mg/døgn',
                    notes: 'Stærk effekt mod bipolar depression og depressionsrecidiv; ingen effekt mod akut mani. Skal optitreres langsomt over 5–6 uger (SJS/TEN-risiko). Grønt præparat i DCS/DPS 2023.',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
                },
                {
                    name: 'Aripiprazol',
                    class: '2. gen. AP',
                    line: '1. valg (Akut Mani & Maniforebyggelse)',
                    startDose: '10–15 mg',
                    targetDose: '15–30 mg',
                    maxDose: '30 mg/døgn',
                    notes: 'Effektiv antimanisk og maniforebyggende; ingen påvist effekt ved bipolar depression. Vægtneutral profil.',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
                },
                {
                    name: 'Olanzapin / Risperidon',
                    class: '2. gen. AP',
                    line: '1. valg (Akut Mani) · 2. valg (Vedligehold)',
                    startDose: 'Olanzapin 10 mg / Risperidon 2 mg',
                    targetDose: 'Olz 10–20 mg / Risp 2–6 mg',
                    maxDose: 'Olz 20 mg / Risp 6 mg',
                    notes: 'Olanzapin & Risperidon er 1. valg ved akut mani, men kun "Overvej" (2. valg) til vedligeholdelse i RADS Tabel 1. Olanzapin er 2. valg ("Overvej") ved bipolar depression.',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
                },
                {
                    name: 'Lurasidon',
                    class: '2. gen. AP',
                    line: '2. valg ("Overvej" Bipolar Depression)',
                    startDose: '18,5–37 mg (med mad)',
                    targetDose: '18,5–74 mg',
                    maxDose: 'Maks. 74 mg/døgn (RADS)',
                    notes: 'Overvejes som 2. valg ved akut bipolar depression (RADS maks. 74 mg). Skal tages med måltid (≥ 350 kcal).',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' }
                },
                {
                    name: 'Valproat',
                    class: 'Antiepileptikum',
                    line: '2. valg ("Overvej" Mani / Maniforebyggelse)',
                    startDose: '500–750 mg',
                    targetDose: '1000–2000 mg (S-Valproat)',
                    maxDose: 'S-Valproat 350–700 µmol/L',
                    notes: 'Ikke 1. valg. Strengt KONTRAINDICERET til fertile kvinder uden PPP (svær teratogenicitet ~10% misdannelser / ~30–40% udviklingsforstyrrelser). Mænd: EMA/LMST 2024 forsigtighed (3 mdr. før konception).',
                    sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1, s. 2' },
                    supplementarySource: 'EMA / Lægemiddelstyrelsen 2024'
                }
            ]
        }
    ],
    monitoring: {
        title: 'Monitorering & Terapeutiske Niveauer (RADS s. 9 & Pixi s. 4)',
        items: [
            {
                title: 'S-Lithium (12-timers dalværdi)',
                frequency: '5–7 dage efter opstart/ændring, derefter hver 3. måned',
                description: 'Vedligeholdelse: 0,5–0,8 mmol/L (ældre ofte lavere). Akut bipolar depression: 0,6–1,2 mmol/L. Akut mani: 0,8–1,2 mmol/L (optitreret til 0,8–1,0; indlagt op til 1,2). Altid blodprøve nøjagtig 12 ± 1 time efter aftendosis.',
                sourceRef: { pdfId: 'rads_bip', page: 9, label: 'RADS s. 6 & 9 · Pixi s. 4' }
            },
            {
                title: 'Nyre, Thyreoidea, Parathyreoidea & EKG (Lithium)',
                frequency: 'Baseline, efter 3–6 mdr., derefter hver 6.–12. måned',
                description: 'Kreatinin/eGFR, Na⁺/K⁺, ioniseret Ca²⁺ (hyperparathyreoidisme), TSH/T4 (hypothyreose) samt EKG (Lithium er Rødt præparat i DCS/DPS 2023 pga. SA-/AV-blok og QTc).',
                sourceRef: { pdfId: 'arytmi', page: 15, label: 'DCS/DPS s. 15 · RADS s. 9' }
            },
            {
                title: 'Metabolisk & Leverkontrol (AP / Valproat)',
                frequency: 'Baseline, 1–3 mdr., derefter mindst årligt',
                description: 'Vægt, talje, BT, HbA1c, lipider ved antipsykotika; ALAT/trombocytter og S-valproat ved valproat; inspektion for hududslæt de første 8 uger under lamotrigin.',
                sourceRef: { pdfId: 'rads_bip', page: 8, label: 'RADS 2015 · s. 8–10' }
            }
        ],
        ratingScales: [
            { name: 'YMRS', indication: 'Sværhedsgrad af mani', target: 'Remission ≤ 12', supplementarySource: 'Klinisk standard (ej NKR/RADS-krav)' },
            { name: 'HAM-D / MADRS', indication: 'Sværhedsgrad af bipolar depression', target: 'Remission HAM-D17 ≤ 7', supplementarySource: 'Klinisk standard' },
            { name: 'MDQ / HCL-32', indication: 'Screening for tidligere hypomani/mani', target: 'Afklaring af polaritet', supplementarySource: 'Klinisk standard' }
        ]
    },
    specialGroups: [
        {
            title: 'Valproat: Kvinder i den Fødedygtige Alder & Mænd (EMA/LMST)',
            severity: 'critical',
            content: 'Fertile kvinder: Valproat er kontraindiceret medmindre betingelserne i det årlige Graviditetsforebyggende Program (PPP) er opfyldt og andre behandlinger er uvirksomme/utålte. Mænd (EMA/LMST 2024): Et observationelt studie viste potentiel øget risiko for neurologiske udviklingsforstyrrelser hos børn født af mænd behandlet med valproat inden for 3 måneder før befrugtning — informér mandlige patienter og drøft sikker prævention eller alternativer (seponér aldrig brat).',
            supplementarySource: 'EMA / Lægemiddelstyrelsen (2018 & 2024)',
            sourceRef: { pdfId: 'rads_bip', page: 2, label: 'RADS 2015 · Tabel 1 fodnote, s. 2' }
        },
        {
            title: 'Børn & Unge med Bipolar Lidelse (RADS Tabel 3, s. 5)',
            severity: 'warning',
            content: 'Ved akut mani hos børn/unge anbefales Aripiprazol, Lithium, Quetiapin eller Risperidon som 1. valg (Olanzapin er 2. valg pga. vægtøgning). Ved akut bipolar depression: Lithium, Quetiapin el. Lamotrigin (overvej SSRI kun med antimanisk dække). Forebyggelse: Aripiprazol eller Lithium.',
            sourceRef: { pdfId: 'rads_bip', page: 5, label: 'RADS 2015 · Tabel 3, s. 5' }
        },
        {
            title: 'Graviditet & Amning',
            severity: 'info',
            content: 'Konferer altid med psykiatrisk speciallæge / perinatal klinik før konception. Lamotrigin og flere antipsykotika (fx quetiapin/aripiprazol/olanzapin) anvendes ofte med tæt monitorering; ved lithium i 1. trimester afvejes lille hjertefejl-risiko (Ebsteins anomali) mod høj recidivrisiko (hyppig S-lithium kontrol pga. øget GFR). Lithium frarådes sædvanligvis under amning.',
            sourceRef: { pdfId: 'rads_bip', page: 9, label: 'RADS 2015 · s. 9' }
        }
    ]
};

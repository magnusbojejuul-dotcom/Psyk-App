export const ADHD_DATA = {
    id: 'adhd',
    authority: 'RADS (Juni 2016) · Sundhedsstyrelsen NKR (2017 v1.1) · DCS/DPS (2023)',
    publishedDate: 'RADS juni 2016 · SST NKR 2017 v1.1',
    currencyStatus: 'older_with_note',
    currencyNotice: 'Grunddokumenterne er RADS Behandlingsvejledning for ADHD (juni 2016) og SST NKR for ADHD hos voksne (2017). Vær opmærksom på, at produktresuméernes maksdoser for methylphenidat (80 mg) og atomoxetin (100 mg) er lavere end RADS/NICE-vejledende maksdoser (hhv. 100 mg og 120 mg).',
    title: 'Udredning & Behandling af ADHD / ADD (Voksne)',
    subtitle: 'Farmakologisk behandlingsalgoritme (methylphenidat → atomoxetin/lisdexamfetamin/dexamfetamin → guanfacin), dosering, misbrug, graviditet og non-farmakologiske indsatser.',
    pdfs: [
        {
            id: 'rads_adhd',
            title: 'RADS Behandlingsvejledning: ADHD hos børn, unge og voksne',
            shortTitle: 'RADS ADHD 2016',
            authority: 'RADS',
            year: 'Juni 2016',
            pages: 14,
            url: '/pdf/adhd-beh-juni-2016.pdf'
        },
        {
            id: 'rads_adhd_pixi',
            title: 'RADS Pixi-udgave: ADHD',
            shortTitle: 'RADS Pixi',
            authority: 'RADS',
            year: '2016',
            pages: 4,
            url: '/pdf/rads_adhd-pixi_4.pdf'
        },
        {
            id: 'nkr_adhd',
            title: 'SST NKR: Udredning og behandling af ADHD hos voksne',
            shortTitle: 'SST NKR ADHD 2017',
            authority: 'Sundhedsstyrelsen',
            year: '2017 (v1.1)',
            pages: 98,
            url: '/pdf/national-klinisk-retningslinje-adhd-hos-voksne.pdf'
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
            title: '1. Valg: Methylphenidat (Depot)',
            text: 'Methylphenidat med modificeret udløsning er førstevalg ved moderat–svær ADHD hos voksne. Produktresumé maks. 80 mg/døgn (RADS/NICE maks. 100 mg/døgn).',
            evidence: { strength: 'strong_for', label: 'RADS · Stærk anbefaling' },
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 3 & Pixi s. 2' }
        },
        {
            title: 'Ved Skift: Tre Ligestillede 1. Valg',
            text: 'Ved manglende effekt/bivirkninger af methylphenidat er Atomoxetin, Lisdexamfetamin OG Dexamfetamin ligestillede 1. valg (min. 90%) valgt efter årsag til skift! Guanfacin = Overvej (svag anbefaling).',
            evidence: { strength: 'strong_for', label: 'RADS · s. 3–4' },
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 3–4' }
        },
        {
            title: 'Pauser, SSRI-advarsel & Misbrug',
            text: 'RADS/SST anbefaler IMOD rutinemæssige medicinpauser (s. 10–11). Kombinér IKKE SSRI + Atomoxetin (BT/puls-stigning uden mereffekt, s. 4). Ved centralstimulantia-misbrug skiftes direkte til Atomoxetin.',
            evidence: { strength: 'strong_against', label: 'RADS Sikkerhed' },
            sourceRef: { pdfId: 'rads_adhd', page: 4, label: 'RADS 2016 · s. 3–4 & 10–11' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Visitation & Diagnostik',
            title: 'Systematisk Udredning (ASRS v.1.1 & DIVA 2.0)',
            summary: 'SST NKR (2017) anbefaler standardiseret visitation og diagnostisk interview med fokus på barndomssymptomer og funktionstab i voksenalderen.',
            evidence: { strength: 'weak_for', label: 'SST NKR 2017 · s. 5–7' },
            sourceRef: { pdfId: 'nkr_adhd', page: 5, label: 'NKR ADHD 2017 · s. 5 & 7' },
            keyPoints: [
                'Visitation: Brug screeningsspørgeskemaet ASRS v.1.1 ved indikation for udredning (NKR s. 5).',
                'Diagnostik: Anvend semistruktureret diagnostisk interview DIVA 2.0 samt somatisk/psykiatrisk differentialdiagnostik (NKR s. 5).',
                'Non-farmakologisk basis (NKR s. 7): Tilbyd psykoedukation til alle (god praksis) og overvej kognitiv adfærdsterapi (KAT) som tillæg til medicin ved vedvarende symptomer (svag anbefaling).'
            ],
            action: 'Baseline før opstart: Puls, blodtryk, vægt, somatik/hjertesygdoms-anamnese (familieanamnese med arytmi/pludselig død) samt screening for aktivt rusmiddelmisbrug.'
        },
        {
            stepNumber: 2,
            badge: '1. Linje',
            title: 'Opstart af Methylphenidat (Depotformulering)',
            summary: 'Methylphenidat (depot) er 1. valg. Langsom optitrering og afprøvning af 2–3 forskellige depotformuleringer ved uens virkningsprofil over døgnet.',
            evidence: { strength: 'strong_for', label: 'RADS · Stærk anbefaling' },
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 3 & 6' },
            keyPoints: [
                'Startdosis voksne typisk 18–20 mg depot om morgenen, stigende hver 1.–2. uge efter effekt og bivirkninger.',
                'Maksimal dosis voksne: Produktresumé 80 mg/døgn; RADS/NICE anbefaler op til 100 mg/døgn (børn: produktresumé 60 mg, RADS/NICE 2,1 mg/kg el. maks. 90 mg).',
                'Vær opmærksom på forskellig frigivelsesprofil mellem depottabletter (fx Concerta vs. Medikinet CR/Ritalin Uno).'
            ],
            action: 'Evaluer effekt, appetit, søvn, puls og blodtryk hver 2.–4. uge under optitrering.'
        },
        {
            stepNumber: 3,
            badge: '2. Linje (Skift)',
            title: 'Skift til Atomoxetin, Lisdexamfetamin eller Dexamfetamin',
            summary: 'Ved utilstrækkelig effekt eller uacceptable bivirkninger af methylphenidat er alle tre alternativer ligestillet som 1. valg (min. 90%) i RADS.',
            evidence: { strength: 'strong_for', label: 'RADS · Stærk anbefaling (≥90%)' },
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 3–4' },
            keyPoints: [
                'Atomoxetin (non-stimulant, døgnvågen dækning): Førstevalg ved aktivt/tidligere centralstimulantiamisbrug (s. 3, 9), udtalte tics, svær søvnforstyrrelse eller angstkomorbiditet. RADS s. 6: start gerne lavere end 40 mg!',
                'Lisdexamfetamin (prodrug) / Dexamfetamin: Førstevalg ved god, men utilstrækkelig effekt af methylphenidat (eller kort virkningstid / rebound).',
                'Guanfacin (alfa-2A-agonist): "Overvej" (svag anbefaling, s. 4) — især relevant ved tics eller markant BT-/pulsstigning på andre midler.'
            ],
            warning: 'Kombinér IKKE SSRI og atomoxetin (klinisk relevant stigning i blodtryk og puls uden yderligere effekt på ADHD eller depression, RADS s. 4). Obs. QTc ved atomoxetin + andre QT-forlængende stoffer.'
        },
        {
            stepNumber: 4,
            badge: 'Opfølgning & Pauser',
            title: 'Stabil Opfølgning, Medicinpauser & Seponeringsforsøg',
            summary: 'I stabil fase anbefales opfølgning mindst 1 gang årligt hos voksne (børn hvert 1/2 år). Planlagte feriepauser frarådes.',
            evidence: { strength: 'weak_against', label: 'RADS · s. 9–11' },
            sourceRef: { pdfId: 'rads_adhd', page: 10, label: 'RADS 2016 · s. 9–11 & Pixi s. 4' },
            keyPoints: [
                'Opfølgning i stabil fase (s. 9 & Pixi s. 4): Minimum én gang årligt for voksne (hvert 1/2 år for børn/unge) med kontrol af BT, puls, vægt, effekt og bivirkninger.',
                'Rutinemæssige medicinpauser (fx i ferier/weekender): RADS/SST anbefaler IMOD planlagte medicinpauser, da de ofte forringer funktionsniveau og adhærens (s. 10–11).',
                'Planlagt seponeringsforsøg (fx ved tvivl om fortsat indikation eller omkring 25-årsalderen): Gennemføres ca. 1 måned uden medicin; centralstimulantia og atomoxetin kan seponeres brat uden nedtrapning (s. 11).'
            ],
            action: 'Samarbejdsaftale kan overgå til almen praksis i stabil fase jf. SST vejledning (for børn/unge i fortsat speciallægeregi).'
        }
    ],
    medications: [
        {
            category: 'Første- og Andenlinjepræparater (RADS s. 3, 6 & Pixi s. 2)',
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 3–6 & Pixi s. 2', highlight: ['Dosisøgning', 'Methylphenidat'] },
            supplementarySource: 'Produktresuméer via pro.medicin.dk',
            drugs: [
                {
                    name: 'Methylphenidat',
                    class: 'Centralstimulerende (noradrenalin/dopamin reuptake-hæmmer)',
                    line: '1. valg',
                    startDose: '18–20 mg (depot)',
                    targetDose: '36–80 mg/døgn',
                    maxDose: '80 mg (SPC) / 100 mg (RADS/NICE)',
                    notes: 'Børn: produktresumé maks. 60 mg; RADS/NICE 2,1 mg/kg el. maks. 90 mg. Grønt i DCS/DPS (men undgås ved kongenit langt QT). Eneste godkendte mulighed hvis tvingende behov under graviditet (s. 2).',
                    sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS s. 2, 3 & 11' }
                },
                {
                    name: 'Atomoxetin',
                    class: 'Selektiv noradrenalin reuptake-hæmmer (non-stimulant)',
                    line: '1. valg ved skift / misbrug',
                    startDose: 'Lavere end 40 mg* (RADS s. 6)',
                    targetDose: '80–100 mg/døgn',
                    maxDose: '100 mg (SPC) / 120 mg (RADS/NICE)',
                    notes: 'Børn: op til 1,8 mg/kg el. maks. 120 mg. Fuld effekt først efter 4–8 uger. Gul i DCS/DPS (baseline EKG hos børn < 18 år). Kombinér IKKE med SSRI (BT/puls-stigning, s. 4).',
                    sourceRef: { pdfId: 'rads_adhd', page: 6, label: 'RADS s. 3, 4 & 6' }
                },
                {
                    name: 'Lisdexamfetamin',
                    class: 'Centralstimulerende (prodrug til dexamfetamin)',
                    line: '1. valg ved skift (ligestillet)',
                    startDose: '20–30 mg om morgenen',
                    targetDose: '30–70 mg/døgn',
                    maxDose: '70 mg/døgn',
                    notes: 'Jævn frigivelse over ca. 12–13 timer og lavere akut misbrugspotentiale end hurtigtvirkende amfetamin. Grønt i DCS/DPS (undgås ved kongenit langt QT).',
                    sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS s. 3 · Pixi s. 2' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Dexamfetamin',
                    class: 'Centralstimulerende',
                    line: '1. valg ved skift (ligestillet)',
                    startDose: '5–10 mg',
                    targetDose: '10–20 mg (fordelt på 2–3 doser)',
                    maxDose: '40 mg/døgn (særlige tilfælde)',
                    notes: 'Kortere virkningstid; bruges ofte hvor finjustering over dagen ønskes. Produktresumé (børn/unge): normalt maks. 20 mg, i særlige tilfælde op til 40 mg/døgn.',
                    sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS s. 3' },
                    supplementarySource: 'Doser: pro.medicin.dk'
                },
                {
                    name: 'Guanfacin',
                    class: 'Selektiv alfa-2A-adrenoceptoragonist',
                    line: '2. valg ("Overvej" · Svag anbefaling)',
                    startDose: '1 mg/døgn',
                    targetDose: '2–4 mg/døgn (børn/unge op til 7 mg efter vægt)',
                    maxDose: '4–7 mg/døgn',
                    notes: 'Sænker puls og blodtryk. Kan overvejes ved komorbide tics eller intolerance over for BT/pulsstigning. Må IKKE seponeres brat pga. rebound hypertension — skal nedtrappes.',
                    sourceRef: { pdfId: 'rads_adhd', page: 4, label: 'RADS 2016 · s. 4' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Somatisk Kontrol & Skalaer (RADS s. 9 & NKR s. 5)',
        items: [
            {
                title: 'Blodtryk, Puls & Vægt',
                frequency: 'Baseline, ved dosisjustering og mindst 1 gang årligt (voksne) / hvert 1/2 år (børn)',
                description: 'Centralstimulantia og atomoxetin øger typisk puls (+3–5/min) og BT let; følg vægt pga. nedsat appetit. Guanfacin kan give bradykardi og hypotension.',
                sourceRef: { pdfId: 'rads_adhd', page: 9, label: 'RADS 2016 · s. 9 & Pixi s. 4' }
            },
            {
                title: 'Kardiel Risikovurdering & EKG',
                frequency: 'Baseline anamnese; EKG ved risikofaktorer el. < 18 år + atomoxetin',
                description: 'DCS Holdningspapir/DCS 2023: Centralstimulantia (grønne — undgå dog ved kongenit langt QT) kræver kun EKG ved hjertesymptomer/familieanamnese. Atomoxetin (gul): EKG anbefales før start hos < 18 år (s. 18) og ved komedicinering med QT-forlængere (s. 4).',
                sourceRef: { pdfId: 'arytmi', page: 18, label: 'DCS/DPS s. 15 & 18 · RADS s. 4' }
            },
            {
                title: 'Psykiske Bivirkninger & Misbrugssikring',
                frequency: 'Ved opstart og faste kontroller',
                description: 'Vurdér søvn, angst, irritabilitet, tics, suicidalitet (særligt atomoxetin i startfasen) samt tegn på videresalg/overforbrug.',
                sourceRef: { pdfId: 'rads_adhd', page: 9, label: 'RADS 2016 · s. 6–9' }
            }
        ],
        ratingScales: [
            { name: 'ASRS v.1.1', indication: 'Visitation / screening hos voksne', target: '≥ 4 skyggede felter i del A', sourceRef: { pdfId: 'nkr_adhd', page: 5, label: 'NKR ADHD 2017 · s. 5' } },
            { name: 'DIVA 2.0', indication: 'Semistruktureret diagnostisk interview', target: 'Barndoms- + voksnekriterier', sourceRef: { pdfId: 'nkr_adhd', page: 5, label: 'NKR ADHD 2017 · s. 5' } },
            { name: 'ADHD-RS / Effektvurdering', indication: 'Løbende symptomkontrol', target: 'Klinisk betydende reduktion', sourceRef: { pdfId: 'rads_adhd', page: 9, label: 'RADS 2016 · s. 9' } }
        ]
    },
    specialGroups: [
        {
            title: 'Graviditet & Amning (RADS s. 2)',
            severity: 'warning',
            content: 'Ved tvingende behov for farmakologisk ADHD-behandling under graviditet eller amning bør KUN methylphenidat anvendes. Øvrige ADHD-lægemidler frarådes under graviditet og amning.',
            sourceRef: { pdfId: 'rads_adhd', page: 2, label: 'RADS 2016 · s. 2' }
        },
        {
            title: 'Aktivt Misbrug af Centralstimulantia (Amfetamin / Kokain)',
            severity: 'critical',
            content: 'Effekten af ADHD-medicin er tvivlsom hos patienter med samtidigt misbrug af amfetamin eller kokain (RADS s. 2, 6). Udvikler en patient i centralstimulerende behandling misbrug, seponeres centralstimulantia og der skiftes direkte til atomoxetin (s. 3, 9).',
            sourceRef: { pdfId: 'rads_adhd', page: 3, label: 'RADS 2016 · s. 2, 3, 6 & 9' }
        },
        {
            title: 'SSRI + Atomoxetin frarådes',
            severity: 'warning',
            content: 'Kombination af atomoxetin og SSRI giver ingen yderligere effekt på ADHD eller depression, men medfører klinisk relevant stigning i blodtryk og puls (og CYP2D6-hæmmere som fluoxetin/paroxetin øger atomoxetin-eksponeringen markant).',
            sourceRef: { pdfId: 'rads_adhd', page: 4, label: 'RADS 2016 · s. 4' }
        }
    ]
};

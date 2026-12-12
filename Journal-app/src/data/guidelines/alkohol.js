export const ALKOHOL_DATA = {
    id: 'alkohol',
    authority: 'Sundhedsstyrelsen (NKR Alkoholbehandling 2018 & NKR Samtidig Psykisk Lidelse 2019)',
    publishedDate: 'NKR 2018 · NKR 2019 (v1.1)',
    currencyStatus: 'nkr_scope',
    currencyNotice: 'Dækker evidensbaseret tilbagefaldsforebyggelse og psykosocial/koordineret behandling jf. SST NKR 2018 og 2019. Akut alkoholabstinensbehandling (chlordiazepoxid, tiamin, delirium tremens) er IKKE dækket af disse NKR’er og vises derfor særskilt som supplerende akut praksis med direkte link til modulet Rusmidler & Abstinenser.',
    title: 'Alkoholafhængighed & Samtidig Psykisk Lidelse',
    subtitle: 'Farmakologisk tilbagefaldsforebyggelse (Acamprosat, Naltrexon vs. Disulfiram/Nalmefen), integreret komorbiditetsbehandling og familieindsats.',
    pdfs: [
        {
            id: 'nkr_alk2018',
            title: 'SST NKR: Behandling af alkoholafhængighed',
            shortTitle: 'SST NKR Alkohol 2018',
            authority: 'Sundhedsstyrelsen',
            year: '2018',
            pages: 161,
            url: '/pdf/nkr-alkoholbehandling.pdf'
        },
        {
            id: 'nkr_alk2019',
            title: 'SST NKR: Alkoholafhængighed og samtidig psykisk lidelse',
            shortTitle: 'SST NKR Komorbiditet 2019',
            authority: 'Sundhedsstyrelsen',
            year: '2019 (v1.1)',
            pages: 78,
            url: '/pdf/national-klinisk-retningslinje-alkoholafhaengighed.pdf'
        },
        {
            id: 'audit',
            title: 'AUDIT-spørgeskema (Sundhedsstyrelsen)',
            shortTitle: 'AUDIT-skema',
            authority: 'WHO / SST',
            year: 'Reference',
            pages: 1,
            url: '/pdf/8_Audit.pdf'
        }
    ],
    takeaways: [
        {
            title: 'Acamprosat & Naltrexon foran Disulfiram',
            text: 'Acamprosat har Stærk anbefaling FOR ved ønske om afholdenhed (Naltrexon ligeværdigt alternativ). Ved ønske om nedsat forbrug foretrækkes Naltrexon (Svag FOR). Disulfiram har Svag anbefaling MOD som rutinetillæg (s. 9–15).',
            evidence: { strength: 'strong_for', label: 'NKR 2018 · s. 9–15' },
            sourceRef: { pdfId: 'nkr_alk2018', page: 10, label: 'NKR 2018 · s. 9–15' }
        },
        {
            title: 'Stopregel (4–6 uger) & Pårørendeindsats',
            text: 'Seponér acamprosat eller naltrexon, hvis der ikke er effekt efter 4–6 uger! Ved effekt fortsættes typisk 3–6 måneder. Familieorienteret KAT og rådgivning til pårørende uden patienten har Stærk anbefaling FOR (s. 7–8).',
            evidence: { strength: 'strong_for', label: 'NKR 2018 · s. 7–13' },
            sourceRef: { pdfId: 'nkr_alk2018', page: 12, label: 'NKR 2018 · s. 7–13' }
        },
        {
            title: 'Komorbiditet: Afvis Ikke · Integrér Behandling',
            text: 'Patienter med samtidig psykisk lidelse og alkoholafhængighed må IKKE afvises fra behandling. Systematisk identifikation begge veje og koordineret behandling (fx DAT ved borderline + alkohol) anbefales (NKR 2019).',
            evidence: { strength: 'good_practice', label: 'NKR 2019 · s. 4–9' },
            sourceRef: { pdfId: 'nkr_alk2019', page: 4, label: 'NKR 2019 · s. 4–9' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Opsporing & Koordinering',
            title: 'Systematisk Identifikation & Integreret Behandling (NKR 2019)',
            summary: 'Identificér alkoholproblemer systematisk i psykiatrien — og psykisk lidelse i misbrugsbehandlingen (AUDIT / DUDIT).',
            evidence: { strength: 'good_practice', label: 'God praksis · NKR 2019' },
            sourceRef: { pdfId: 'nkr_alk2019', page: 4, label: 'NKR 2019 · s. 4–7' },
            keyPoints: [
                'God praksis: Patienter må ikke afvises pga. komorbiditet — tilbuddene skal koordineres eller leveres integreret.',
                'Ved borderline personlighedsforstyrrelse + alkoholafhængighed: Overvej dialektisk adfærdsterapi (DAT) eller dobbeltfokuseret skematerapi ved personlighedsforstyrrelse (svag anbefaling FOR, s. 7–8).',
                'Struktureret psykosocial alkoholbehandling (NKR 2018, s. 5–8): Tilbyd typisk 3 måneders forløb før vurdering af forlængelse; Community Reinforcement Approach (CRA) til socialt udsatte; Stærk anbefaling FOR KAT-baseret familiebehandling og rådgivning til pårørende uden patienten.'
            ],
            action: 'Vurdér altid omsorg og trivsel hos evt. hjemmeboende børn (NKR 2019 s. 8).'
        },
        {
            stepNumber: 2,
            badge: 'Mål: Afholdenhed',
            title: 'Acamprosat (1. Valg) eller Naltrexon ved Afholdenhed',
            summary: 'Ved mål om total afholdenhed gives efter abstinensbehandling Acamprosat (Stærk anbefaling FOR) eller Naltrexon som ligeværdigt alternativ.',
            evidence: { strength: 'strong_for', label: 'Stærk anbefaling FOR' },
            sourceRef: { pdfId: 'nkr_alk2018', page: 10, label: 'NKR 2018 · s. 10–13' },
            keyPoints: [
                'Acamprosat (Campral): Stærk anbefaling FOR ved ønske om afholdenhed (s. 10) og Svag anbefaling FOR frem for Disulfiram (s. 12). Startes snarest muligt efter afgiftning.',
                'Naltrexon: Ligeværdigt alternativ til acamprosat ved ønske om længerevarende afholdenhed (s. 11) og Svag anbefaling FOR frem for Disulfiram (s. 13).',
                'Evalueringsregel: Seponér acamprosat eller naltrexon hvis ingen effekt efter 4–6 uger (NKR 2019 s. 10–11: efter et par uger). Ved effekt fortsættes sædvanligvis i 3–6 måneder (begrænset evidens > 12 mdr.).'
            ],
            action: 'Kontrollér nyrefunktion før Acamprosat (kontraindiceret ved eGFR < 30 / kreatinin > 120 µmol/L) og leverfunktion + opioidfrit interval før Naltrexon.'
        },
        {
            stepNumber: 3,
            badge: 'Mål: Reduktion vs. Nalmefen/Antabus',
            title: 'Naltrexon ved Reduktionsmål · Tilbageholdenhed med Disulfiram & Nalmefen',
            summary: 'Ved ønske om nedsat alkoholforbrug anbefales Naltrexon. NKR giver Svag anbefaling MOD både Disulfiram og Nalmefen som standardtilbud.',
            evidence: { strength: 'weak_against', label: 'Svag MOD Disulfiram/Nalmefen' },
            sourceRef: { pdfId: 'nkr_alk2018', page: 9, label: 'NKR 2018 · s. 9–15' },
            keyPoints: [
                'Nedsat forbrug (s. 10, 15): Svag anbefaling FOR Naltrexon (og Naltrexon frem for Acamprosat) ved ønske om reduktion frem for total afholdenhed.',
                'Disulfiram (Antabus) (s. 9): Svag anbefaling MOD som supplement til samtalebehandling pga. usikker effekt og bivirkninger. God praksis: Giv IKKE superviseret disulfiram uden struktureret samtaleforløb; kontraindiceret ved kognitive skader (demens, psykose, leverkoma). Ved fortsat alkoholindtag skal disulfiram SEPONERES.',
                'Nalmefen (s. 11, 14–15): Svag anbefaling MOD (kun uden fysiske abstinenser og uden psykiatrisk komorbiditet).'
            ],
            action: 'Tilbyd Naltrexon frem for Disulfiram ved fravær af opioidbehandling og svær leversvigt.'
        },
        {
            stepNumber: 4,
            badge: 'Akut Abstinens (Supplerende)',
            title: 'Akut Abstinensbehandling, Chlordiazepoxid & Tiamin',
            summary: 'Akut afgiftning og forebyggelse af Wernickes encefalopati er IKKE omfattet af SST NKR 2018/2019, men er livsnødvendig akut praksis før tilbagefaldsbehandling.',
            evidence: { strength: 'supplementary', label: 'Supplerende (Akut praksis)' },
            supplementarySource: 'Akut psykiatrisk abstinenspraksis (ej dækket af NKR)',
            keyPoints: [
                'Wernickes profylakse: Giv Tiamin i.v./i.m. (fx 400 mg dagligt i 3–5 dage; ved manifest mistanke 400 mg × 3 i.v.) + B-combin stærk — ALTID FØR glukoseholdig væske!',
                'Abstinensbehandling: Chlordiazepoxid (Risolid) styret efter systematisk scoring (fx BAS / CIWA-Ar).',
                'Se vores dedikerede modul for komplette akutskemaer og doser.'
            ],
            internalNav: {
                target: 'substance',
                label: 'Gå til modul: Rusmidler & Abstinenser (Akut Alkoholabstinens)'
            }
        }
    ],
    medications: [
        {
            category: 'Tilbagefaldsforebyggende Præparater (NKR 2018 s. 9–15 · NKR 2019 s. 10–11)',
            sourceRef: { pdfId: 'nkr_alk2018', page: 10, label: 'NKR 2018 · s. 9–15', highlight: ['4.3 - Struktureret samtale', 'acamprosat'] },
            supplementarySource: 'Doser fra pro.medicin.dk',
            drugs: [
                {
                    name: 'Acamprosat (Campral)',
                    class: 'Glutamat-/GABA-modulator',
                    line: 'Stærk anbefaling FOR (Afholdenhed)',
                    startDose: '666 mg × 3 (< 60 kg: 666+333+333 mg)',
                    targetDose: '1998 mg/døgn (fordelt på 3 doser)',
                    maxDose: '1998 mg/døgn',
                    notes: 'Dæmper post-akut craving og uro. Grønt præparat i DCS/DPS 2023. Kræver intakt nyrefunktion (kontraindiceret ved svær nyreinsufficiens). Stop efter 4–6 uger ved manglende effekt (s. 10–12).',
                    evidence: { strength: 'strong_for', label: 'Stærk anbefaling FOR' },
                    sourceRef: { pdfId: 'nkr_alk2018', page: 10, label: 'NKR 2018 · s. 10–12' }
                },
                {
                    name: 'Naltrexon',
                    class: 'Opioidreceptor-antagonist',
                    line: 'Svag FOR (Reduktion) / Ligeværdig (Afholdenhed)',
                    startDose: '25–50 mg × 1 dgl.',
                    targetDose: '50 mg × 1 dgl.',
                    maxDose: '50 mg/døgn (100 mg sjældent)',
                    notes: 'Blokerer opioid-belønning ved alkoholindtag. Foretrækkes frem for acamprosat ved mål om nedsat forbrug (s. 15) og frem for disulfiram (s. 13). Kontraindiceret ved samtidig opioidbehandling/afhængighed (kræver 7–10 dages opioid-abstinens) samt akut hepatitis/leversvigt. Stop efter 4–6 uger ved manglende effekt.',
                    evidence: { strength: 'weak_for', label: 'Anbefalet · NKR s. 10–15' },
                    sourceRef: { pdfId: 'nkr_alk2018', page: 13, label: 'NKR 2018 · s. 10–15' }
                },
                {
                    name: 'Disulfiram (Antabus)',
                    class: 'Aldehyddehydrogenase-hæmmer',
                    line: 'Svag anbefaling MOD som rutinetillæg',
                    startDose: '200 mg × 1 dgl. (el. 400 mg × 2/uge)',
                    targetDose: '200 mg dgl. / 400–800 mg × 2 ugentligt',
                    maxDose: '800 mg × 2 ugentligt',
                    notes: 'NKR 2018 (s. 9): Svag anbefaling MOD som rutinemæssigt supplement til samtalebehandling; må IKKE gives uden struktureret samtalebehandling (god praksis). Kontraindiceret ved demens, psykose, leverkoma eller svær hjertesygdom. SEPONÉR ved fortsat alkoholindtag!',
                    evidence: { strength: 'weak_against', label: 'Svag anbefaling MOD' },
                    sourceRef: { pdfId: 'nkr_alk2018', page: 9, label: 'NKR 2018 · s. 9 & 12–13' }
                },
                {
                    name: 'Nalmefen (Selincro)',
                    class: 'Opioidreceptor-modulator',
                    line: 'Svag anbefaling MOD',
                    startDose: '18 mg p.n. (1–2 t før forventet indtag)',
                    targetDose: 'Maks. 1 tbl. (18 mg) pr. dag',
                    maxDose: '18 mg/døgn',
                    notes: 'NKR 2018 (s. 11, 14–15): Svag anbefaling MOD; anvendes evt. kun uden fysiske abstinenser og uden psykiatrisk komorbiditet. Samme opioid-kontraindikation som naltrexon.',
                    evidence: { strength: 'weak_against', label: 'Svag anbefaling MOD' },
                    sourceRef: { pdfId: 'nkr_alk2018', page: 14, label: 'NKR 2018 · s. 11 & 14–15' }
                }
            ]
        }
    ],
    monitoring: {
        title: 'Biokemi, Effektkontrol & Screening (NKR 2018/19 & Klinisk Praksis)',
        items: [
            {
                title: 'Effekt- & Seponeringskontrol (Acamprosat / Naltrexon)',
                frequency: '4–6 uger efter opstart · fortsæt 3–6 mdr. ved effekt',
                description: 'Hvis patienten fortsat ikke har opnået relevant effekt (afholdenhed / markant reduktion) efter 4–6 uger, seponeres præparatet (NKR 2018 s. 10–13; NKR 2019 s. 10–11).',
                sourceRef: { pdfId: 'nkr_alk2018', page: 10, label: 'NKR 2018 · s. 10–13' }
            },
            {
                title: 'Nyre- & Leverstatus før Opstart',
                frequency: 'Baseline og efter behov ved komorbiditet',
                description: 'Kreatinin/eGFR før Acamprosat (kontraindiceret ved eGFR < 30). ALAT/bilirubin/INR før Naltrexon (og Disulfiram pga. sjælden leverpåvirkning).',
                supplementarySource: 'pro.medicin.dk (organfunktion)'
            },
            {
                title: 'Alkoholmarkører (B-PEth, GGT, ASAT/ALAT, MCV)',
                frequency: 'Baseline og som objektiv støtte ved opfølgning',
                description: 'B-PEth afspejler alkoholindtag over de seneste ~2–4 uger med høj sensitivitet og specificitet.',
                supplementarySource: 'Klinisk biokemisk praksis (ej i NKR)'
            }
        ],
        ratingScales: [
            { name: 'AUDIT', indication: 'Screening for skadeligt forbrug og afhængighed', target: 'Mænd ≥ 8 / Kvinder ≥ 6–8 tyder på overforbrug; ≥ 16–20 afhængighed', sourceRef: { pdfId: 'audit', page: 1, label: 'AUDIT-skema · s. 1' } },
            { name: 'CIWA-Ar / BAS', indication: 'Sværhedsgrad af akutte abstinenser', target: '< 8–10 før overgang til ambulant tilbagefaldsprofylakse', supplementarySource: 'Akut abstinensskema' }
        ]
    },
    specialGroups: [
        {
            title: 'Hjemmeboende Børn & Pårørende (NKR 2018 & 2019)',
            severity: 'info',
            content: 'Ved familie-/netværksorienteret behandling skal man være særligt opmærksom på hjemmeboende børn og evt. underretningspligt/familieindsats (NKR 2019 s. 8). Rådgivning og støtte til pårørende tilbydes også selvom patienten ikke ønsker behandling (NKR 2018 s. 8, Stærk anbefaling).',
            sourceRef: { pdfId: 'nkr_alk2019', page: 8, label: 'NKR 2019 s. 8 · NKR 2018 s. 8' }
        },
        {
            title: 'Svær Kognitiv Svækkelse, Psykose & Leversygdom',
            severity: 'critical',
            content: 'Disulfiram er kontraindiceret ved demens, psykose og leverkoma (NKR 2018 s. 9) samt svær hjertesygdom. Ved fortsat alkoholindtag under disulfiram skal præparatet seponeres af hensyn til patientens sikkerhed.',
            sourceRef: { pdfId: 'nkr_alk2018', page: 9, label: 'NKR 2018 · s. 9' }
        }
    ]
};

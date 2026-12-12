export const AUTISME_DATA = {
    id: 'autisme',
    authority: 'Sundhedsstyrelsen (National Klinisk Retningslinje)',
    publishedDate: '4. marts 2021 · ISBN 978-87-7014-195-6',
    currencyStatus: 'nkr_scope',
    currencyNotice: 'Sundhedsstyrelsens NKR (2021) dækker børn og unge 18 mdr.–17 år med autismespektrumforstyrrelser via 9 fokuserede punktnedslag. Der findes ingen farmakologisk behandling af autismens kernesymptomer (s. 61). Komorbid ADHD er ikke omfattet af denne NKR (se i stedet ADHD-vejledningen).',
    title: 'Behandling af Autismespektrumforstyrrelser (Børn & Unge)',
    subtitle: 'Alle 9 nationale anbefalinger: autismetilpasset KAT ved angst, forældremedieret & social træning, frarådede interventioner, samt melatonin og 2. gen. antipsykotika.',
    pdfs: [
        {
            id: 'nkr_asf',
            title: 'SST NKR: Behandling af autismespektrumforstyrrelser hos børn og unge',
            shortTitle: 'SST NKR Autisme 2021',
            authority: 'Sundhedsstyrelsen',
            year: 'Marts 2021',
            pages: 111,
            url: '/pdf/nkr-for-behandling-af-autismespektrumforstyrrelser-hos-boern-og-unge.pdf'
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
    takeaways: [
        {
            title: 'Psykosociale Indsatser & Tilpasset KAT',
            text: 'Stærk anbefaling FOR autismetilpasset KAT ved komorbid angst (6–17 år, min. 8 sess.). Svag anbefaling FOR manualiseret social færdighedstræning, forældremedieret indsats og sprogintervention.',
            evidence: { strength: 'strong_for', label: 'NKR Kap. 3.1–3.4 · s. 4–5' },
            sourceRef: { pdfId: 'nkr_asf', page: 5, label: 'NKR Autisme · s. 4–5' }
        },
        {
            title: 'Frarådede Tiltag (Stærk / Svag MOD)',
            text: 'Stærk anbefaling MOD gluten-/kaseinfri eliminationsdiæt (uden cøliaki/allergi) og MOD neurofeedback (s. 6). Svag anbefaling MOD sanseintegrationsbehandling (kun ved svær dysfunktion).',
            evidence: { strength: 'strong_against', label: 'NKR Kap. 3.5–3.7 · s. 6' },
            sourceRef: { pdfId: 'nkr_asf', page: 6, label: 'NKR Autisme · s. 6' }
        },
        {
            title: 'Melatonin & 2. Gen. Antipsykotika (Strenge Rammer)',
            text: 'Melatonin (2–17 år): Svag FOR først efter ≥ 4 ugers søvnhygiejne og ≥ 14 dages søvnlog (seponér efter 8–12 uger/3 mdr. ved manglende effekt). 2. gen. AP (5–17 år): Svag anbefaling MOD ved udadreagerende adfærd — kun kortvarigt ved svær aggression.',
            evidence: { strength: 'weak_against', label: 'NKR Kap. 4.1–4.2 · s. 7' },
            sourceRef: { pdfId: 'nkr_asf', page: 7, label: 'NKR Autisme · s. 7 & 61–70' }
        }
    ],
    algorithm: [
        {
            stepNumber: 1,
            badge: 'Ikke-farmakologisk Basis (Kap. 3.1–3.4)',
            title: 'Social Træning, Forældreindsats, Sprog & Autismetilpasset KAT',
            summary: 'Manualiserede pædagogiske, udviklingsstøttende og familiemæssige indsatser udgør altid det primære fundament.',
            evidence: { strength: 'strong_for', label: 'NKR Kap. 3.1–3.4 · s. 4–5' },
            sourceRef: { pdfId: 'nkr_asf', page: 4, label: 'NKR Autisme · s. 4–5' },
            keyPoints: [
                'Autismetilpasset KAT ved komorbid angst (6–17 år, Kap. 3.4, s. 5): STÆRK anbefaling FOR (min. 8 sessioner, individuelt el. gruppe). Skal udføres af fagperson med autismekendskab — standard KAT uden tilpasning kan skade!',
                'Træning i sociale færdigheder (18 mdr.–17 år, Kap. 3.1, s. 4): Svag anbefaling FOR (manualiseret; min. 10 sess. for 18 mdr.–5 år; min. 5 sess. for 6–17 år; overvåg belastningsgraden!).',
                'Forældremedieret intervention (18 mdr.–17 år, Kap. 3.2, s. 5): Svag anbefaling FOR (manualiseret, min. 8 sessioner).',
                'Sprogintervention (18 mdr.–6 år med forsinket/afvigende sprog, Kap. 3.3, s. 5): Svag anbefaling FOR (min. 10 sessioner).'
            ],
            action: 'Ved stress og kravafvisende/udadreagerende adfærd: aflast barnet/den unge i omgivelserne (skole, sansestimuli, forudsigelighed) før evt. medicinske overvejelser (s. 11).'
        },
        {
            stepNumber: 2,
            badge: 'Ikke-anbefalede Indsatser (Kap. 3.5–3.7)',
            title: 'Diæt, Neurofeedback & Sanseintegration',
            summary: 'NKR fraråder udokumenterede og indgribende interventioner som gluten-/kaseinfri diæt og neurofeedback.',
            evidence: { strength: 'strong_against', label: 'Stærk anbefaling MOD' },
            sourceRef: { pdfId: 'nkr_asf', page: 6, label: 'NKR Autisme · s. 6' },
            keyPoints: [
                'Gluten- og kaseineliminationsdiæt (3–17 år, Kap. 3.6, s. 6): STÆRK anbefaling MOD uden påvist cøliaki/mælkeproteinallergi (følg Fødevarestyrelsens almindelige kostråd).',
                'Neurofeedback (3–17 år, Kap. 3.7, s. 6): STÆRK anbefaling MOD (ingen dokumenteret effekt på kernesymptomer/funktion, krævende for barnet).',
                'Sanseintegrationsbehandling (18 mdr.–17 år, Kap. 3.5, s. 6): Svag anbefaling MOD (tilbyd kun efter nøje overvejelse ved moderate–svære sanseintegrationsforstyrrelser, fx SPM T-score > 70).'
            ]
        },
        {
            stepNumber: 3,
            badge: 'Søvnforstyrrelser (Kap. 4.1)',
            title: 'Søvnhygiejne Først → Melatonin til Børn & Unge (2–17 år)',
            summary: 'Søvnforstyrrelser (30–70%) behandles først med min. 4 ugers søvnhygiejne og min. 14 dages søvnregistrering (SST VEJ 9733). Derefter kan melatonin overvejes.',
            evidence: { strength: 'weak_for', label: 'Svag anbefaling FOR' },
            sourceRef: { pdfId: 'nkr_asf', page: 61, label: 'NKR Autisme · s. 7 & 61–63' },
            keyPoints: [
                'Definition (s. 7 & 61): Indsovningstid > 30 min efter lyset slukkes, ≥ 4 nætter/uge i ca. 3 mdr. Opstart i BUP-regi (el. pædiater med neuropsykiatrisk kompetence).',
                'Non-farmakologiske krav før opstart (s. 61–62): Faste senge-/opvågningstider (også weekend), skærmfri 1 time før, ingen koffein/sen lur — afprøvet min. 4 uger + min. 14 dages søvndagbog.',
                'Administration & kontrol (s. 7, 62–63): Gives 0,5–1 time før sengetid (studier 2–10 mg). Seponér hvis ingen klinisk effekt efter 8–12 uger / 3 mdr. Ved fortsat brug: revurdér min. hver 6. måned og udtrap gradvist ved seponering. Potentiel langtidsbekymring for forsinket pubertet (s. 62).'
            ],
            action: 'Vedligeholdelsesbehandling kan overgå til almen praksis efter konkret aftale med børne- og ungdomspsykiater jf. SST VEJ 9733/2019 (s. 63).'
        },
        {
            stepNumber: 4,
            badge: 'Svær Aggression / Irritabilitet (Kap. 4.2)',
            title: 'Tilbageholdenhed med 2. Generations Antipsykotika (5–17 år)',
            summary: 'Svag anbefaling MOD antipsykotika ved udadreagerende adfærd. Autisme alene er ALDRIG indikation; kun kortvarig supplement ved svær, udviklingshæmmende aggression.',
            evidence: { strength: 'weak_against', label: 'Svag anbefaling MOD' },
            sourceRef: { pdfId: 'nkr_asf', page: 69, label: 'NKR Autisme · s. 7 & 68–70' },
            keyPoints: [
                'Krav før start (s. 7 & 68–70): Non-farmakologiske tiltag skal være afprøvet uden tilstrækkelig effekt; ved opstart skal ikke-farmakologisk støtte fortsættes sideløbende.',
                'Godkendelse (s. 68): Risperidon er det ENESTE 2. gen. antipsykotikum godkendt i DK til kortvarig symptomatisk behandling af vedvarende aggression (> 5 år med mental retardering/nedsat intellektuelt funktionsniveau). Altid BUP-speciallægeopgave (el. specialkompetent pædiater).',
                'Korttidsbehandling & kontroller (s. 70): Plan for udtrapning og seponering SKAL foreligge fra start! Fastlagte kontroller efter 2, 4, 8 og 12 uger (effekt, vægt, EPS) + uge 4 og 12 (BT, fasteblodsukker/HbA1c, lipider). Planlæg kost/motion fra start.'
            ],
            warning: 'Overvej altid akut belastning, skjult somatisk smerte eller uopdaget angst/ADHD før antipsykotika overvejes (s. 11 & 70).'
        }
    ],
    medications: [
        {
            category: 'Farmakologi Vurderet i NKR Autisme (2021, s. 61–70)',
            sourceRef: { pdfId: 'nkr_asf', page: 61, label: 'NKR Autisme · s. 61–70' },
            drugs: [
                {
                    name: 'Melatonin (2–17 år)',
                    class: 'Søvnregulerende hormon',
                    line: 'Svag anbefaling FOR (efter ≥ 4 ugers søvnhygiejne)',
                    startDose: '2 mg (0,5–1 time før sengetid)',
                    targetDose: '2–5 mg (studier 2–10 mg, s. 63)',
                    maxDose: '10 mg (s. 63)',
                    notes: 'Kræver min. 14 dages søvnregistrering og min. 4 ugers søvnhygiejne før start (VEJ 9733). Evaluér efter 8–12 uger / min. 3 mdr. (seponér ved manglende effekt); revurdér min. hver 6. mdr. Grønt i DCS/DPS 2023. Potentiel risiko for forsinket pubertet ved langtidsbrug (EMA, s. 62).',
                    evidence: { strength: 'weak_for', label: 'Svag anbefaling FOR' },
                    sourceRef: { pdfId: 'nkr_asf', page: 63, label: 'NKR Autisme · s. 7 & 61–63' }
                },
                {
                    name: 'Risperidon (5–17 år)',
                    class: '2. gen. AP',
                    line: 'Svag anbefaling MOD (kun kortvarigt v. svær aggression)',
                    startDose: '0,25–0,5 mg/døgn (< 50 kg lavest)',
                    targetDose: '0,5–2 mg/døgn (kortest mulig tid)',
                    maxDose: 'Se produktresumé (vægtafhængig)',
                    notes: 'Eneste godkendte 2. gen. AP i DK til kortvarig behandling af aggression (> 5 år med mental retardering, s. 68). Kræver BUP-speciallæge, baseline EKG (< 18 år, DCS/DPS s. 18), udtrapningsplan fra start og kontroller uge 2, 4, 8, 12 (vægt, EPS, metabolik).',
                    evidence: { strength: 'weak_against', label: 'Svag anbefaling MOD' },
                    sourceRef: { pdfId: 'nkr_asf', page: 68, label: 'NKR Autisme · s. 7 & 68–70' },
                    supplementarySource: 'Start-/måldosis fra pro.medicin.dk'
                }
            ]
        }
    ],
    monitoring: {
        title: 'Særskilte BUP-Kontrolintervaller (NKR s. 61–70 & DCS/DPS s. 18)',
        items: [
            {
                title: 'Melatonin-evaluering & Søvndagbog',
                frequency: '14 dages søvnlog før start → evaluering 8–12 uger / 3 mdr. → hver 6. mdr.',
                description: 'Dokumentér søvnlatens og total søvntid før opstart. Seponér (udtrap gradvist) ved manglende klinisk relevant effekt efter 8–12 uger / min. 3 mdr.; ved fortsat behandling revurderes minimum hver 6. måned.',
                sourceRef: { pdfId: 'nkr_asf', page: 63, label: 'NKR Autisme · s. 7 & 61–63' }
            },
            {
                title: '2. Gen. Antipsykotika Kontrolplan (NKR s. 70)',
                frequency: 'Baseline (inkl. EKG) → Uge 2, 4, 8 & 12 (+ metabolik uge 4 & 12)',
                description: 'Ved hvert besøg (uge 2, 4, 8, 12): Effekt, vægt og EPS. Ved uge 4 og 12 desuden: Blodtryk, fasteblodsukker/HbA1c og lipider. Bekymring for alvorlige bivirkninger ved varighed > 3 måneder (s. 69).',
                sourceRef: { pdfId: 'nkr_asf', page: 70, label: 'NKR Autisme · s. 69–70' }
            }
        ],
        ratingScales: [
            { name: 'ADOS-2 / ADI-R', indication: 'Diagnostisk guldstandard (observatør/forældre)', target: 'Klinisk diagnostik', sourceRef: { pdfId: 'nkr_asf', page: 11, label: 'NKR Autisme · s. 11' } },
            { name: 'Søvndagbog (min. 14 dage)', indication: 'Krav før melatoninopstart (VEJ 9733)', target: 'Indsovning < 30 min', sourceRef: { pdfId: 'nkr_asf', page: 61, label: 'NKR Autisme · s. 61' } }
        ]
    },
    specialGroups: [
        {
            title: 'Komorbid ADHD ved Autisme (Ikke dækket af denne NKR)',
            severity: 'info',
            content: 'Behandling af komorbid ADHD indgår ikke i NKR Autisme (se s. 79), men forekommer hyppigt. Børn og unge med autisme har ofte lavere tålegrænse og flere bivirkninger (fx irritabilitet/appetitløshed) ved centralstimulantia — start derfor lavere og titrer langsommere end vanlig (se ADHD-vejledningen).',
            sourceRef: { pdfId: 'nkr_asf', page: 79, label: 'NKR Autisme · s. 79' },
            supplementarySource: 'Klinisk BUP-praksis'
        },
        {
            title: 'Børn med Mental Retardering & Minimalt Sprog',
            severity: 'info',
            content: 'Social færdighedstræning og KAT kræver særlig tilpasning ved IQ < 70 eller begrænset talesprog (s. 4–5). Vær særligt opmærksom på at adfærdsvanskeligheder kan være barnets eneste udtryk for smerte, overbelastning eller manglende forståelighed i hverdagen (s. 11).',
            sourceRef: { pdfId: 'nkr_asf', page: 5, label: 'NKR Autisme · s. 4–5 & 11' }
        }
    ]
};

export const AKUT_BEROLIGENDE_META = {
    title: 'Akut Beroligende Medicin',
    subtitle: 'Farmakologisk behandling ved akut agitation hos børn/unge (≤ 17 år), voksne (≥ 18 år) samt ældre og demente — Fælles psykiatri, Region Midtjylland.',
    authority: 'Fælles Psykiatri, Region Midtjylland',
    publishedDate: 'Version 19 · Gældende fra 19-11-2025',
    currencyStatus: 'current',
    currencyNotice: 'Gældende regional retningslinje (Version 19). Bemærk: Retningslinjen kræver forhåndsgodkendelse af overlæge ved overskridelse af angivne akutte døgndoser — og af ledende overlæge ved olanzapin > 40 mg/døgn (s. 1, 6, 10).',
    pdfs: [
        {
            id: 'rm_akut',
            title: 'Behandling med akut beroligende medicin (Version 19)',
            shortTitle: 'RM Akut Beroligende v19',
            authority: 'Region Midtjylland',
            year: 'Nov 2025',
            pages: 10,
            url: '/pdf/Akut_Beroligende_Medicin.pdf'
        }
    ]
};

export const GUIDELINE_ADVARSLER = [
    {
        type: 'critical',
        title: 'Kombination i.m. olanzapin & i.m. benzodiazepin',
        text: 'I.m. olanzapin må aldrig kombineres med i.m. benzodiazepin pga. risiko for respirationsdepression. Behov for i.m. lorazepam efter i.m. olanzapin: tidligst efter 1 time. Behov for i.m. olanzapin efter i.m. lorazepam: tidligst efter 2 timer.',
        sourceRef: { pdfId: 'rm_akut', page: 6, label: 'RM v19 · s. 2 & 6' }
    },
    {
        type: 'critical',
        title: 'Samtidig behandling med metadon',
        text: 'Generel tilbageholdenhed med akut beroligende (især parenteralt) til patienter i metadonbehandling el. ved mistanke om metadonindtag. Ved uomgængeligt behov: fast vagt, Rubens ballon og antidot klar, EKG samt revurdering i hver vagt.',
        sourceRef: { pdfId: 'rm_akut', page: 5, label: 'RM v19 · s. 4–5' }
    },
    {
        type: 'warning',
        title: 'Debuterende / behandlingsnaive psykoser',
        text: 'Patienter med debuterende psykose, som ikke tidligere har modtaget antipsykotisk behandling, bør i den akutte fase primært behandles med benzodiazepiner (følger skemaet for patienter uden psykotiske symptomer).',
        sourceRef: { pdfId: 'rm_akut', page: 4, label: 'RM v19 · s. 4–6' }
    },
    {
        type: 'warning',
        title: 'Toksisk psykose (centralstimulantia)',
        text: 'Bør i den akutte fase ikke behandles med antipsykotika pga. risiko for kramper og malignt neuroleptikasyndrom (MNS). Behandles udelukkende med benzodiazepiner.',
        sourceRef: { pdfId: 'rm_akut', page: 4, label: 'RM v19 · s. 2 & 4' }
    },
    {
        type: 'warning',
        title: 'Ældre & demens (1/4–1/2 voksendosis)',
        text: 'Behandling af ældre kræver stor forsigtighed (start med 1/4–1/2 af voksendosis). I.m. antipsykotika bør så vidt muligt undgås. I.m. olanzapin undgås ved demens; 1. generations antipsykotika og Cisordinol-Acutard er kontraindicerede ved demens.',
        sourceRef: { pdfId: 'rm_akut', page: 8, label: 'RM v19 · s. 8–9' }
    },
    {
        type: 'info',
        title: 'EKG, gentagelsesinterval & dosisgrænser',
        text: 'Antipsykotisk behandling skal så vidt muligt forudgås af EKG (monoterapi tilstræbes). Peroral medicin kan gentages efter 45–60 min; gå til i.m. hvis 2 doser mislykkes (eller før ved betydelig fare). Overskridelse af døgndoser kræver overlægegodkendelse.',
        sourceRef: { pdfId: 'rm_akut', page: 6, label: 'RM v19 · s. 1, 4 & 6' }
    }
];

export const VOKSNE_UDEN_PSYKOTISKE_SYMPTOMER = {
    peroral: [
        {
            valg: '1',
            praeparat: 'Tbl. lorazepam 1-2 mg',
            bemaerkning: 'Anvendes både ved agitation uden psykose og ved debuterende, behandlingsnaiv psykose. Kan gentages efter 45–60 min. Gå til i.m. efter 2 mislykkede perorale doser. Biotilgængelighed P.o. = i.m. = i.v.: 100%. Tmax p.o.: 2 timer. T½: 12 timer.',
            sourceRef: { pdfId: 'rm_akut', page: 5, label: 'RM v19 · Tabel 3, s. 5–6' }
        },
        {
            valg: 'Note',
            praeparat: 'Tbl. promethazin 25 mg',
            bemaerkning: 'Kan benyttes ved tidligere paradoks virkning af benzodiazepin. Off-label brug (ingen indikation mod uro/agitation). Udvis særlig opmærksomhed på antikolinerg belastning, særligt hos ældre og ved kombination med andre antikolinerge midler.',
            sourceRef: { pdfId: 'rm_akut', page: 5, label: 'RM v19 · Tabel 3, s. 5' }
        }
    ],
    im: [
        {
            valg: '1',
            praeparat: 'Inj. lorazepam 1-2 mg i.m.',
            bemaerkning: 'Inkl. debuterende psykose uden tidligere antipsykotisk behandling. Kan ved behov gentages efter 1–2 timer (Tmax i.m.: 1–1,5 time; effekt efter 15–30 min). Elektrolytter og EKG tages snarest muligt. Døgndosis > 4 mg kræver godkendelse af overlæge. Kræver monitorering jf. Tabel 5 samt adgang til flumazenil.',
            sourceRef: { pdfId: 'rm_akut', page: 6, label: 'RM v19 · Tabel 3, s. 6' }
        }
    ]
};

export const VOKSNE_MED_PSYKOTISKE_SYMPTOMER = {
    peroral: [
        {
            valg: '1',
            praeparat: 'Tbl. olanzapin 5-10 mg\neller Tbl. risperidon 1-2 mg\neller Tbl. quetiapin 50-100 mg',
            bemaerkning: 'Smeltetabletter kan anvendes ved usikker compliance/synkebesvær. Skal så vidt muligt forudgås af EKG. Kan gentages efter 45–60 min; overvej kombination af benzodiazepin og antipsykotikum. Skift til i.m. efter 2 mislykkede perorale doser.',
            sourceRef: { pdfId: 'rm_akut', page: 5, label: 'RM v19 · Tabel 3, s. 5–6' }
        },
        {
            valg: '2',
            praeparat: 'Tbl. eller dråber zuclopenthixol (Cisordinol) 10 mg',
            bemaerkning: 'Skal så vidt muligt forudgås af EKG. Biotilgængelighed p.o. 44%, Tmax 4 timer, T½ 20 timer.',
            sourceRef: { pdfId: 'rm_akut', page: 6, label: 'RM v19 · Tabel 3, s. 6' }
        },
        {
            valg: '3',
            praeparat: 'Tbl. haloperidol sædvanligvis 5-10 mg fordelt på 2 doser',
            bemaerkning: 'Skal så vidt muligt forudgås af EKG. Undgå andre relaterede antipsykotika. Biotilgængelighed p.o. 65%, Tmax 2–6 timer, T½ 24 timer.',
            sourceRef: { pdfId: 'rm_akut', page: 6, label: 'RM v19 · Tabel 3, s. 6' }
        }
    ],
    im: [
        {
            valg: '1',
            praeparat: 'Inj. olanzapin 5-10 mg i.m.\neller Inj. aripiprazol 9,75 mg i.m.',
            bemaerkning: 'Olanzapin (ældre: 2,5–5 mg): Kan gentages efter 2 timer og evt. igen 4 timer efter 2. inj. (højst 3 injektioner / maks. 20 mg/døgn i.m.; sikkerhed > 30 mg/døgn er ikke undersøgt; samlet døgndosis > 40 mg kræver godkendelse af ledende overlæge). Aripiprazol (mindre BT-fald, men evt. mindre effektiv): Gentages efter min. 2 timer, maks. 3 injektioner / 30 mg/døgn. Husk 1t/2t-reglen mellem i.m. olanzapin og i.m. lorazepam!',
            sourceRef: { pdfId: 'rm_akut', page: 7, label: 'RM v19 · Tabel 3, s. 6–7 & 10' }
        },
        {
            valg: '2',
            praeparat: 'Inj. zuclopenthixolacetat (Cisordinol-Acutard) 100 mg i.m.',
            bemaerkning: 'Til protraheret effekt (1–3 døgn; Tmax 24–48 t, effekt efter 2–6 t). Må KUN gives, hvis patienten tidligere har fået og tålt Cisordinol. Gentages typisk efter 2–3 døgn. Højst 4 injektioner, akkumuleret maks. 400 mg og maks. 14 dages behandlingsvarighed.',
            sourceRef: { pdfId: 'rm_akut', page: 7, label: 'RM v19 · Tabel 3, s. 7' }
        },
        {
            valg: '3',
            praeparat: 'Inj. haloperidol 5 mg i.m. (sidste udvej)',
            bemaerkning: 'Bør være det sidste middel, der overvejes. Kan justeres med 2–4 timers mellemrum op til maks. 20 mg/døgn. Høj forekomst af akut dystoni: hav inj. biperiden (Akineton) i.m./i.v. klar (5–10 mg × 2–3 dgl., maks. 30 mg/døgn; gentagelse tidligst efter 2–3 t). Haloperidol og lorazepam må aldrig blandes i samme sprøjte.',
            sourceRef: { pdfId: 'rm_akut', page: 7, label: 'RM v19 · Tabel 3, s. 7' }
        }
    ]
};

export const BOERN_UNGE_BEHANDLING = [
    {
        valg: '1',
        praeparat: 'Miljøterapi & Deeskalering (Altid førstevalg)',
        bemaerkning: 'Fjern angstvoldende stimuli, nærværende trygge voksne, afsøg forventninger/smerter, mestringsplan, skærmning og deeskalering. Medikamentel rækkefølge i BUP: 1) frivillig p.o., 2) p.o. med tvang, 3) i.m. med tvang.',
        sourceRef: { pdfId: 'rm_akut', page: 2, label: 'RM v19 · Børn/unge, s. 2' }
    },
    {
        valg: 'Note',
        praeparat: 'Off-label status & aldersgrænse (< 10 år)',
        bemaerkning: 'Der findes ingen lægemidler med godkendt indikation til akut beroligende medicin ved angst, uro og agitation hos børn/unge (≤ 17 år). Al anvendelse er off-label og bør konfereres med bagvagt. Anvendes kun i yderst sjældne tilfælde til børn < 10 år.',
        sourceRef: { pdfId: 'rm_akut', page: 2, label: 'RM v19 · Børn/unge, s. 2' }
    },
    {
        valg: '1',
        praeparat: 'Benzodiazepiner foretrækkes (f.eks. lorazepam)',
        bemaerkning: 'Benzodiazepiner bør i højere grad anvendes hos børn/unge; risikoen for paradokse reaktioner er lav. Toksisk psykose (centralstimulantia) behandles udelukkende med benzodiazepiner. Sammenhold altid dosering med pro.medicin.dk og flowchart i PDF s. 3–4.',
        sourceRef: { pdfId: 'rm_akut', page: 3, label: 'RM v19 · Flowchart B&U, s. 2–4' }
    },
    {
        valg: 'OBS',
        praeparat: 'Samme 1t / 2t sikkerhedsinterval mellem i.m. olanzapin & benzodiazepin',
        bemaerkning: 'Samtidig injektion af i.m. olanzapin og i.m. benzodiazepin må ikke forekomme (respirationsdepression): vent min. 1 time for i.m. lorazepam efter i.m. olanzapin, og min. 2 timer for i.m. olanzapin efter i.m. lorazepam.',
        sourceRef: { pdfId: 'rm_akut', page: 2, label: 'RM v19 · Børn/unge, s. 2 & 4' }
    }
];

export const IV_BEHANDLING_VOKSNE = [
    {
        valg: '1',
        praeparat: 'I.v. diazepam 5-10 mg (over mindst 2 min)\neller I.v. lorazepam 1-2 mg',
        bemaerkning: 'Konferer altid med bagvagt/overlæge (og evt. somatikken vedr. overflytning) inden i.v.-behandling. Kræver fast vagt, tæt monitorering jf. Tabel 5 samt umiddelbar adgang til flumazenil og Rubens ballon. (Lorazepam benyttes ved restordre på diazepam). Ved psykotisk delir: vær opmærksom på akut EKG-behov.',
        sourceRef: { pdfId: 'rm_akut', page: 8, label: 'RM v19 · I.v. behandling, s. 7–8' }
    },
    {
        valg: '2',
        praeparat: 'I.v. haloperidol 0,5-2 mg',
        bemaerkning: 'Konferer med bagvagt/overlæge inden opstart. EKG anbefales før behandling. OBS væsentlig risiko for QTc-forlængelse ved i.v. haloperidol.',
        sourceRef: { pdfId: 'rm_akut', page: 8, label: 'RM v19 · I.v. behandling, s. 8' }
    }
];

export const DEMENS_BEHANDLING = [
    {
        valg: '1',
        praeparat: 'Risperidon (Kontraindiceret ved Lewy Body-demens & Parkinsons)',
        bemaerkning: 'Ligelig 1. valg med quetiapin ved forpint eller farlig tilstand, når non-farmakologiske tiltag ikke har hjulpet. Tbl./smeltetbl. startdosis: 0,25–1 mg dagligt; doser > 2 mg dagligt bør undgås. Indikation: vedvarende aggression ved moderat til svær Alzheimers sygdom. Behandlingen bør højst vare 6 uger med hyppig revurdering.',
        sourceRef: { pdfId: 'rm_akut', page: 8, label: 'RM v19 · Tabel 4, s. 8–9' }
    },
    {
        valg: '1',
        praeparat: 'Quetiapin',
        bemaerkning: 'Ligelig 1. valg med risperidon ved forpint eller farlig tilstand efter non-farmakologisk indsats. Startdosis: 25–50 mg dagligt; doser > 200 mg dagligt bør undgås. OBS risiko for blodtryksfald og faldtendens.',
        sourceRef: { pdfId: 'rm_akut', page: 8, label: 'RM v19 · Tabel 4, s. 8–9' }
    },
    {
        valg: 'OBS',
        praeparat: 'Kontraindicerede præparater ved demens',
        bemaerkning: 'Brug af 1. generations antipsykotika (fx haloperidol, zuclopenthixol) samt Acutard-præparater er KONTRAINDICEREDE ved demens. Injektion olanzapin bør undgås til ældre med demens eller demensmistanke. Ved delir følges særskilt regional Delirium-retningslinje.',
        sourceRef: { pdfId: 'rm_akut', page: 9, label: 'RM v19 · Tabel 4, s. 8–9' }
    }
];

export const MONITORERING_TABEL_5 = {
    observation: [
        'Tæt observation efter parenteral benzodiazepinbehandling (i.m. lorazepam el. i.v. BZD). Hvis patienten fremtræder sederet, påsættes kontinuerligt pulsoximeter.',
        'Ved i.m. lorazepam skal der være nem adgang til i.v.-adgang, og læge skal kunne tilkaldes akut.',
        'Mål respirationsfrekvens (RF) og bevidsthedstilstand hvert 10. minut i den første time, og herefter hver 30. minut × 2 (samlet 2 timers observationstid).',
        'Hvis muligt måles også puls, blodtryk og temperatur. Elektrolytter og EKG tages snarest muligt og senest næste dag.',
        'Umiddelbar adgang på stuen/afsnittet til: Rubens ballon, pulsoximeter, akuttaske, ilt, sug og antidot (flumazenil).'
    ],
    flumazenil: [
        'Ved påvirket RF påsættes pulsoximeter. Ved RF < 10/min måles iltsaturation (SAT).',
        'Ved SAT < 92% (trods omlejring): Giv flumazenil 0,3 mg i.v. over 15 sekunder.',
        'Hvis respirationen ikke normaliseres inden for 60 sekunder: Giv ny dosis flumazenil 0,1 mg i.v.',
        'Gentag ved behov med 60 sekunders interval op til totaldosis 1–2 mg.',
        'Manglende respons på de første 2 doser tyder på anden årsag end benzodiazepinforgiftning — overvej medicinsk/intensiv overflytning.',
        'ADVARSEL: Flumazenil kan udløse kramper hos patienter i kronisk benzodiazepinbehandling eller ved misbrug/blandingsforgiftning.'
    ],
    sourceRef: { pdfId: 'rm_akut', page: 9, label: 'RM v19 · Tabel 5, s. 9' }
};

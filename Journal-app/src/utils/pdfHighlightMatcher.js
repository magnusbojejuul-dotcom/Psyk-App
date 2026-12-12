/**
 * Utilities for extracting prioritized clinical search queries from guideline citations
 * and locating/highlighting matching text regions inside rendered PDF.js pages.
 */

const DANISH_STOPWORDS = new Set([
    'af', 'alle', 'alt', 'and', 'andre', 'at', 'behandling', 'behandlingen', 'behandlings',
    'blandt', 'bliver', 'blev', 'bør', 'kan', 'kun', 'kunne', 'da', 'daglig', 'dagligt',
    'de', 'den', 'denne', 'der', 'deres', 'det', 'dette', 'dig', 'dog', 'dosis', 'du',
    'efter', 'eller', 'en', 'end', 'et', 'evt', 'f.eks', 'feks', 'flere', 'for', 'fra',
    'før', 'først', 'første', 'får', 'få', 'god', 'godt', 'har', 'have', 'her', 'hos',
    'hvis', 'hvad', 'hvor', 'ikke', 'imod', 'ind', 'inden', 'ingen', 'intet', 'især',
    'ja', 'jeg', 'jer', 'jeres', 'kan', 'klinisk', 'kliniske', 'kombineres', 'kun',
    'lav', 'lave', 'lægemiddel', 'lægemidler', 'man', 'med', 'mellem', 'men', 'mere',
    'mest', 'mg', 'mindre', 'mindst', 'mod', 'må', 'måske', 'ned', 'nej', 'nogle',
    'noget', 'nu', 'når', 'obs', 'og', 'også', 'om', 'omkring', 'op', 'os', 'over',
    'patient', 'patienten', 'patienter', 'patienterne', 'pr', 'præparat', 'på', 'samme',
    'samt', 'se', 'selv', 'ses', 'side', 'siden', 'sig', 'sin', 'sine', 'sit', 'skal',
    'skulle', 'som', 'sommetider', 'start', 'stor', 'store', 'større', 'så', 'sådan',
    'særligt', 'til', 'time', 'timer', 'ud', 'uden', 'uger', 'under', 'var', 'ved',
    'vejledning', 'vejledningen', 'vi', 'vil', 'ville', 'vores', 'voksne', 'være', 'været',
    'året', 'års', 'år', 'øge', 'øget', 'øges', 'øvrigt', 'anbefales', 'anbefaling',
    'anbefalinger', 'forside', 'dokument', 'kilde', 'originalkilde', 'tabel', 'figur'
]);

const KNOWN_SCALES_AND_METRICS = [
    'y-bocs', 'ham-d6', 'ham-d17', 'ham-d', 'ham-a', 'madrs', 'ymrs', 'asrs',
    'diva', 'scid', 'panss', 'ede-q', 'ede', 'audit', 'dudit', 'ciwa-ar', 'ciwa',
    'bars', 'uku', 'cgi-s', 'cgi', 'gaf', 'mmse', 'moca', 'hba1c', 'qtc', 'ecg', 'ekg',
    'tsh', 'egfr', 'alat', 'asat', 'crp', 'bmi', 'tdm', 'ect', 'cyp2d6', 'cyp2c19', 'cyp1a2'
];

const KNOWN_CLINICAL_TERMS = [
    'aripiprazol', 'olanzapin', 'risperidon', 'paliperidon', 'quetiapin', 'clozapin',
    'haloperidol', 'zuclopenthixol', 'ziprasidon', 'lurasidon', 'cariprazin', 'brexpiprazol',
    'amisulprid', 'sulpirid', 'sertindol', 'promethazin', 'levomepromazin', 'chlorprothixen',
    'flupentixol', 'perphenazin', 'sertralin', 'fluoxetin', 'citalopram', 'escitalopram',
    'paroxetin', 'venlafaxin', 'duloxetin', 'mirtazapin', 'nortriptylin', 'amitriptylin',
    'imipramin', 'clomipramin', 'mianserin', 'bupropion', 'agomelatin', 'vortioxetin',
    'moclobemid', 'isocarboxazid', 'reboxetin', 'trazodon', 'lithium', 'lamotrigin',
    'valproat', 'carbamazepin', 'oxcarbazepin', 'esketamin', 'ketamin', 'lorazepam',
    'diazepam', 'oxazepam', 'chlordiazepoxid', 'clonazepam', 'alprazolam', 'nitrazepam',
    'zolpidem', 'zopiclon', 'melatonin', 'flumazenil', 'biperiden', 'akineton',
    'methylphenidat', 'lisdexamfetamin', 'dexamfetamin', 'atomoxetin', 'guanfacin',
    'buprenorphin', 'methadon', 'naltrexon', 'naloxon', 'acamprosat', 'disulfiram',
    'pregabalin', 'gabapentin', 'propranolol', 'clonidin', 'folinsyre', 'thiamin',
    'agranulocytose', 'neutropeni', 'myokardit', 'kardiomyopati', 'malignt neuroleptikasyndrom',
    'serotonergt syndrom', 'akathisi', 'dystoni', 'tardiv dyskinesi', 'extrapyramidale',
    'hyponatriæmi', 'hypokaliæmi', 'hypomagnesiæmi', 'hyperprolaktinæmi', 'torsades',
    'teratogen', 'graviditet', 'amning', 'selvmordsrisiko', 'suicidal', 'katatoni',
    'delirium', 'mani', 'psykose', 'debuterende', 'skizofreni', 'bipolar', 'depression',
    'anoreksi', 'bulimi', 'binge', 'ocd', 'ptsd', 'adhd', 'autisme', 'angst',
    'panikangst', 'socialfobi', 'generaliseret', 'abstinenser', 'abstinens', 'detox',
    'intoksikation', 'overdosis', 'seponering', 'aftrapning', 'vedligeholdelse'
];

function normalizeSpaces(str) {
    return String(str || '')
        .replace(/\u00AD/g, '')
        .replace(/[\u2012\u2013\u2014\u2212]/g, '-')
        .replace(/\s+/g, ' ')
        .trim();
}

function addUnique(list, seen, raw, priority) {
    const cleaned = normalizeSpaces(raw).toLowerCase();
    if (!cleaned || cleaned.length < 2) return;
    if (seen.has(cleaned)) return;
    seen.add(cleaned);
    list.push({ text: cleaned, priority });
}

/**
 * Extracts prioritized highlight queries from a citation object and surrounding UI context.
 * Returns an ordered array of normalized query strings (highest priority first).
 */
export function buildHighlightQueries({ sourceRef, title, text, name, sectionLabel } = {}) {
    const results = [];
    const seen = new Set();

    // Priority 1: Explicit curated highlights on sourceRef
    if (sourceRef?.highlight) {
        const explicit = Array.isArray(sourceRef.highlight)
            ? sourceRef.highlight
            : [sourceRef.highlight];
        for (const h of explicit) {
            addUnique(results, seen, h, 100);
        }
    }

    const combinedLabel = normalizeSpaces(sourceRef?.label || sectionLabel || '');
    const contextTitle = normalizeSpaces(name || title || '');
    const contextBody = normalizeSpaces(text || '');
    const allContext = [combinedLabel, contextTitle, contextBody].filter(Boolean).join(' ');

    // Priority 2: Structured table/figure/recommendation/chapter labels
    const structSources = [combinedLabel, contextTitle];
    for (const src of structSources) {
        if (!src) continue;
        for (const m of src.matchAll(/\b(tabel\s+\d+[a-z]?|figur\s+\d+[a-z]?|bilag\s+\d+)\b/gi)) {
            addUnique(results, seen, m[1], 92);
        }
        for (const m of src.matchAll(/\b(?:anbefaling|anb\.?)\s*(\d+)\b/gi)) {
            addUnique(results, seen, `anbefaling ${m[1]}`, 90);
            addUnique(results, seen, `anb. ${m[1]}`, 88);
        }
        for (const m of src.matchAll(/\b(?:kapitel|kap\.?)\s*(\d+(?:\.\d+)?)\b/gi)) {
            addUnique(results, seen, `kapitel ${m[1]}`, 86);
            addUnique(results, seen, `${m[1]} -`, 84);
        }

        // Subtitle after middot (·), ignoring generic "Side N" / "Forside" / source prefix
        const parts = src.split('·').map(s => s.trim()).filter(Boolean);
        for (let i = parts.length - 1; i >= 0; i--) {
            const part = parts[i];
            if (/^(side\s+\d+|forside|s\.\s*\d+|sst|dps|dcs|dgs|dpa|rkkp|radet|medicinrådet|dansk selskab)$/i.test(part)) {
                continue;
            }
            if (part.length >= 4 && part.length <= 64) {
                addUnique(results, seen, part, i === parts.length - 1 ? 82 : 70);
            }
        }
    }

    // Priority 3: Distinctive drug names, rating scales, and clinical terms found in context
    const lowerAll = allContext.toLowerCase();
    for (const scale of KNOWN_SCALES_AND_METRICS) {
        const escaped = scale.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (new RegExp(`\\b${escaped}\\b`, 'i').test(lowerAll)) {
            addUnique(results, seen, scale, 80);
        }
    }

    for (const term of KNOWN_CLINICAL_TERMS) {
        if (lowerAll.includes(term)) {
            addUnique(results, seen, term, 78);
        }
    }

    // Extract quantitative clinical thresholds & dosage numbers (e.g., "480 ms", "0,76", "300 mg")
    for (const m of allContext.matchAll(/\b(\d+(?:[.,-]\d+)?\s*(?:ms|mg|µg|ug|mmol\/l|nmol\/l|ml|g|%))\b/gi)) {
        addUnique(results, seen, m[1], 76);
        const numOnly = m[1].match(/^\d+(?:[.,-]\d+)?/)?.[0];
        if (numOnly && numOnly.length >= 3) {
            addUnique(results, seen, numOnly, 65);
        }
    }
    for (const m of allContext.matchAll(/\b(\d{3,4}|0[.,]\d{1,2})\b/g)) {
        if (!/^20\d{2}$/.test(m[1])) { // Skip common years like 2024 unless explicit
            addUnique(results, seen, m[1], 68);
        }
    }

    // Short high-signal phrases from name / title (2-4 word chunks without brackets)
    if (contextTitle) {
        const cleanTitle = contextTitle
            .replace(/\([^)]*\)/g, ' ')
            .replace(/[•·:/]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        if (cleanTitle.length >= 4 && cleanTitle.length <= 55 && !DANISH_STOPWORDS.has(cleanTitle.toLowerCase())) {
            addUnique(results, seen, cleanTitle, 74);
        }
        const titleWords = cleanTitle
            .split(/\s+/)
            .map(w => w.replace(/^[,.;:!?()[\]"'“”]+|[,.;:!?()[\]"'“”]+$/g, ''))
            .filter(w => w.length >= 4 && !DANISH_STOPWORDS.has(w.toLowerCase()));
        if (titleWords.length >= 2) {
            addUnique(results, seen, `${titleWords[0]} ${titleWords[1]}`, 66);
        }
        for (const w of titleWords) {
            addUnique(results, seen, w, 58);
        }
    }

    // Distinctive words from body text (first ~240 chars) for cluster corroboration
    if (contextBody) {
        const bodyWords = contextBody
            .slice(0, 260)
            .split(/[\s,.;:!?()[\]"'“”/]+/)
            .map(w => w.trim())
            .filter(w => w.length >= 5 && !DANISH_STOPWORDS.has(w.toLowerCase()) && !/^\d+$/.test(w));
        for (const w of bodyWords.slice(0, 12)) {
            addUnique(results, seen, w, 46);
        }
    }

    return results
        .sort((a, b) => b.priority - a.priority)
        .slice(0, 28)
        .map(item => item.text);
}

function isWordBoundaryMatch(text, startIdx, length) {
    const prev = startIdx > 0 ? text[startIdx - 1] : ' ';
    const next = startIdx + length < text.length ? text[startIdx + length] : ' ';
    const isWordChar = ch => /[a-zæøå0-9]/i.test(ch);
    return !isWordChar(prev) && !isWordChar(next);
}

function findAllOccurrences(normText, query, requireBoundary) {
    const hits = [];
    if (!query || query.length < 2) return hits;
    let pos = 0;
    while (pos < normText.length) {
        const idx = normText.indexOf(query, pos);
        if (idx === -1) break;
        if (!requireBoundary || isWordBoundaryMatch(normText, idx, query.length)) {
            hits.push({ start: idx, end: idx + query.length });
        }
        pos = idx + Math.max(1, query.length);
    }
    return hits;
}

/**
 * Computes normalized bounding boxes in percentage of baseViewport dimensions for each textItem.
 */
function computeItemBoxes(textItems, baseViewport, utilTransform) {
    const vpW = baseViewport.width || 1;
    const vpH = baseViewport.height || 1;
    const boxes = new Array(textItems.length);

    for (let i = 0; i < textItems.length; i++) {
        const item = textItems[i];
        if (!item || !item.str || !item.str.trim() || !Array.isArray(item.transform)) {
            boxes[i] = null;
            continue;
        }
        const tx = utilTransform
            ? utilTransform(baseViewport.transform, item.transform)
            : item.transform;

        const fontHeight = Math.max(
            Math.hypot(tx[2], tx[3]),
            (item.height || 0) * (baseViewport.scale || 1),
            8
        );
        const rawWidth = Math.max((item.width || 0) * (baseViewport.scale || 1), fontHeight * 0.4);
        const padX = Math.min(2.2, Math.max(1.0, fontHeight * 0.16));
        const leftPx = tx[4];
        const baselineY = tx[5];
        const topPx = baselineY - fontHeight * 0.96 - 1.0;
        const bottomPx = baselineY + fontHeight * 0.30 + 1.0;
        const heightPx = bottomPx - topPx;

        const leftPct = Math.max(0, Math.min(99, ((leftPx - padX) / vpW) * 100));
        const topPct = Math.max(0, Math.min(99, (topPx / vpH) * 100));
        const widthPct = Math.max(0.5, Math.min(100 - leftPct, ((rawWidth + padX * 2) / vpW) * 100));
        const heightPct = Math.max(0.9, Math.min(100 - topPct, (heightPx / vpH) * 100));

        boxes[i] = { leftPct, topPct, widthPct, heightPct };
    }
    return boxes;
}

function buildNormalizedStream(textItems, itemBoxes) {
    let normText = '';
    const charToItem = [];
    let prevY = null;
    let prevEndedHyphen = false;

    const pushChar = (ch, itemIdx) => {
        normText += ch;
        charToItem.push(itemIdx);
    };

    for (let i = 0; i < textItems.length; i++) {
        const raw = textItems[i]?.str;
        if (!raw) continue;

        const cleaned = raw
            .replace(/\u00AD/g, '')
            .replace(/[\u2012\u2013\u2014\u2212]/g, '-')
            .toLowerCase();

        const trimmed = cleaned.trim();
        if (!trimmed) continue;

        const curBox = itemBoxes[i];
        const curY = curBox ? curBox.topPct : prevY;
        const isNewLine = prevY !== null && curY !== null && Math.abs(curY - prevY) > 0.65;

        // Join cross-line hyphenated Danish words cleanly (e.g., "antipsy-\nkotika" -> "antipsykotika")
        if (prevEndedHyphen && isNewLine && /^[a-zæøå]/.test(trimmed) && normText.endsWith('-')) {
            normText = normText.slice(0, -1);
            charToItem.pop();
        } else if (normText.length > 0 && !normText.endsWith(' ')) {
            pushChar(' ', i);
        }

        let lastWasSpace = normText.endsWith(' ');
        for (let k = 0; k < cleaned.length; k++) {
            const ch = /\s/.test(cleaned[k]) ? ' ' : cleaned[k];
            if (ch === ' ') {
                if (!lastWasSpace && normText.length > 0) {
                    pushChar(' ', i);
                    lastWasSpace = true;
                }
            } else {
                pushChar(ch, i);
                lastWasSpace = false;
            }
        }

        prevEndedHyphen = trimmed.endsWith('-') && trimmed.length > 1 && /[a-zæøå]-$/i.test(trimmed);
        if (curY !== null) prevY = curY;
    }

    return { normText: normText.trimEnd(), charToItem };
}

function spanToBoxes(start, end, charToItem, itemBoxes, normText) {
    const matchedItemIndices = new Set();
    for (let idx = start; idx < end && idx < charToItem.length; idx++) {
        if (normText[idx] !== ' ') {
            matchedItemIndices.add(charToItem[idx]);
        }
    }
    const result = [];
    for (const itemIdx of matchedItemIndices) {
        const b = itemBoxes[itemIdx];
        if (b) result.push({ ...b, itemIdx });
    }
    return result;
}

function isRunningHeaderOrFooter(boxes) {
    if (!boxes || boxes.length === 0) return true;
    const avgTop = boxes.reduce((acc, b) => acc + b.topPct, 0) / boxes.length;
    return avgTop < 3.0 || avgTop > 95.5;
}

function mergeAdjacentLineBoxes(boxes) {
    if (!boxes || boxes.length === 0) return [];
    const sorted = [...boxes].sort((a, b) => {
        if (Math.abs(a.topPct - b.topPct) > 0.35) return a.topPct - b.topPct;
        return a.leftPct - b.leftPct;
    });

    const merged = [];
    for (const cur of sorted) {
        const matchIdx = merged.findIndex((prev) => {
            const sameBaseline =
                Math.abs(prev.topPct - cur.topPct) <=
                Math.max(0.25, Math.min(prev.heightPct, cur.heightPct) * 0.35);
            if (!sameBaseline) return false;
            const gapX = Math.max(
                cur.leftPct - (prev.leftPct + prev.widthPct),
                prev.leftPct - (cur.leftPct + cur.widthPct)
            );
            return gapX <= 1.0;
        });

        if (matchIdx !== -1) {
            const prev = merged[matchIdx];
            const nextLeft = Math.min(prev.leftPct, cur.leftPct);
            const nextRight = Math.max(prev.leftPct + prev.widthPct, cur.leftPct + cur.widthPct);
            const nextTop = Math.min(prev.topPct, cur.topPct);
            const nextBottom = Math.max(prev.topPct + prev.heightPct, cur.topPct + cur.heightPct);
            prev.leftPct = nextLeft;
            prev.topPct = nextTop;
            prev.widthPct = nextRight - nextLeft;
            prev.heightPct = nextBottom - nextTop;
        } else {
            merged.push({
                leftPct: cur.leftPct,
                topPct: cur.topPct,
                widthPct: cur.widthPct,
                heightPct: cur.heightPct
            });
        }
    }
    return merged;
}

function computeRegion(boxes) {
    if (!boxes || boxes.length === 0) return null;
    // Focus region around the densest vertical slice if matched lines span > 28% of page
    let scoped = boxes;
    if (boxes.length > 1) {
        const minTop = Math.min(...boxes.map(b => b.topPct));
        const maxBottom = Math.max(...boxes.map(b => b.topPct + b.heightPct));
        if (maxBottom - minTop > 28) {
            const anchorTop = boxes[0].topPct;
            scoped = boxes.filter(b => b.topPct >= anchorTop - 6 && b.topPct <= anchorTop + 22);
            if (scoped.length === 0) scoped = [boxes[0]];
        }
    }

    const left = Math.max(1.5, Math.min(...scoped.map(b => b.leftPct)) - 0.9);
    const top = Math.max(1, Math.min(...scoped.map(b => b.topPct)) - 0.45);
    const right = Math.min(98.5, Math.max(...scoped.map(b => b.leftPct + b.widthPct)) + 0.9);
    const rawBottom = Math.max(...scoped.map(b => b.topPct + b.heightPct)) + 0.45;
    const bottom = Math.min(99, Math.min(rawBottom, top + 30));

    return {
        leftPct: left,
        topPct: top,
        widthPct: Math.max(8, right - left),
        heightPct: Math.max(2.6, bottom - top)
    };
}

/**
 * Matches prioritized queries against PDF.js page text items and returns percentage-based
 * highlight boxes and a focused region box, or null if no reliable clinical match exists.
 */
export function findHighlightsOnPage(textItems, baseViewport, queries, utilTransform) {
    if (!Array.isArray(textItems) || textItems.length === 0) return null;
    if (!Array.isArray(queries) || queries.length === 0) return null;
    if (!baseViewport || !baseViewport.width || !baseViewport.height) return null;

    const cleanQueries = queries
        .map(q => normalizeSpaces(q).toLowerCase())
        .filter(q => q.length >= 2);
    if (cleanQueries.length === 0) return null;

    const itemBoxes = computeItemBoxes(textItems, baseViewport, utilTransform);
    const { normText, charToItem } = buildNormalizedStream(textItems, itemBoxes);
    if (!normText || normText.length < 10) return null;

    // Collect all occurrences across prioritized queries, preferring page body over running header/footer
    const allMatches = [];
    for (let qIdx = 0; qIdx < cleanQueries.length; qIdx++) {
        const query = cleanQueries[qIdx];
        const isShort = query.length <= 4 || /^[a-z0-9-]+$/i.test(query);
        const requireBoundary = isShort || query.split(' ').length === 1;
        const occs = findAllOccurrences(normText, query, requireBoundary);
        const weight = Math.max(10, 100 - qIdx * 3) + (query.includes(' ') ? 20 : 0) + (/^(tabel|figur|anbefaling|bilag)/i.test(query) ? 25 : 0);

        for (const occ of occs) {
            const boxes = spanToBoxes(occ.start, occ.end, charToItem, itemBoxes, normText);
            if (boxes.length === 0) continue;
            const headerFooter = isRunningHeaderOrFooter(boxes);
            allMatches.push({
                query,
                qIdx,
                start: occ.start,
                end: occ.end,
                boxes,
                headerFooter,
                weight: headerFooter ? weight * 0.15 : weight
            });
        }
    }

    const bodyMatches = allMatches.filter(m => !m.headerFooter);
    const candidateMatches = bodyMatches.length > 0 ? bodyMatches : allMatches;
    if (candidateMatches.length === 0) return null;

    // Tier 1: Direct high-priority multi-word phrase or structured label match in body
    const strongStructured = candidateMatches.find(
        m => !m.headerFooter && (
            m.qIdx === 0 && (m.query.includes(' ') || m.query.length >= 6) ||
            /^(tabel\s+\d|figur\s+\d|anbefaling\s+\d|anb\.\s+\d|bilag\s+\d)/i.test(m.query)
        )
    );

    // Tier 2: Score local character clusters so co-occurring drug + dose + context terms win
    // over passing single mentions at the top/bottom of the page.
    let bestCluster = null;
    const CLUSTER_RADIUS = 320;
    for (const anchor of candidateMatches) {
        if (anchor.headerFooter && bodyMatches.length > 0) continue;
        const windowStart = Math.max(0, anchor.start - CLUSTER_RADIUS);
        const windowEnd = anchor.end + CLUSTER_RADIUS;
        const inWindow = candidateMatches.filter(m => m.start >= windowStart && m.end <= windowEnd);

        const uniqueTerms = new Set();
        let score = 0;
        for (const m of inWindow) {
            if (!uniqueTerms.has(m.query)) {
                uniqueTerms.add(m.query);
                score += m.weight;
            } else {
                score += m.weight * 0.12;
            }
        }
        // Extra bonus if the structured/first query is part of this cluster
        if (strongStructured && inWindow.some(m => m.query === strongStructured.query)) {
            score += 95;
        }
        // Prefer clusters in upper/middle body slightly over deep footnotes when tied
        const topBias = Math.max(0, 12 - (anchor.boxes[0]?.topPct || 50) * 0.1);
        score += topBias;

        if (!bestCluster || score > bestCluster.score) {
            bestCluster = { anchor, inWindow, uniqueCount: uniqueTerms.size, score };
        }
    }

    let chosenMatches;
    let primaryTerm;

    if (strongStructured && (!bestCluster || bestCluster.uniqueCount <= 1)) {
        const nearby = candidateMatches.filter(
            m => Math.abs(m.start - strongStructured.start) <= 360
        );
        chosenMatches = nearby.length > 0 ? nearby : [strongStructured];
        primaryTerm = strongStructured.query;
    } else if (bestCluster) {
        // Keep matches within ~260 chars of highest-scoring anchor (or the anchor itself if giant)
        const tight = bestCluster.inWindow.filter(
            m => !m.headerFooter && Math.abs(m.start - bestCluster.anchor.start) <= 280
        );
        chosenMatches = tight.length > 0 ? tight : bestCluster.inWindow;
        const bestInChosen = [...chosenMatches].sort((a, b) => b.weight - a.weight)[0];
        primaryTerm = bestInChosen?.query || bestCluster.anchor.query;
    } else {
        return null;
    }

    // Reject single weak short generic hit that landed only in extreme page margin header/footer
    if (chosenMatches.every(m => m.headerFooter)) {
        const maxLen = Math.max(...chosenMatches.map(m => m.query.length));
        if (maxLen < 5) return null;
    }

    const rawBoxes = chosenMatches.flatMap(m => m.boxes);
    const mergedBoxes = mergeAdjacentLineBoxes(rawBoxes);
    if (mergedBoxes.length === 0) return null;

    // Limit visual boxes if a huge cluster highlighted > 14 disconnected lines; keep strongest nearby lines
    const region = computeRegion(mergedBoxes);
    const focusedBoxes = region
        ? mergedBoxes.filter(
            b => b.topPct >= region.topPct - 1 && b.topPct + b.heightPct <= region.topPct + region.heightPct + 1.5
        )
        : mergedBoxes.slice(0, 12);

    const finalBoxes = focusedBoxes.length > 0 ? focusedBoxes : mergedBoxes.slice(0, 8);

    return {
        boxes: finalBoxes,
        region: computeRegion(finalBoxes) || region,
        matchedTerm: primaryTerm,
        matchCount: finalBoxes.length
    };
}

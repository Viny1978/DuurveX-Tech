// Rashi bhavishya from the panchanga: gochara (transits), chandrabala and tarabala. Needs engine.js.
// Every text is [english, kannada]. Houses are counted from the janma rashi, 1-12.
const B = (() => {
const GOOD = [[3,6,10,11],[1,3,6,7,10,11],[3,6,11],[2,4,6,8,10,11],[2,5,7,9,11],[1,2,3,4,5,8,9,11,12],[3,6,11],[3,6,11],[3,6,11]];
const WEIGHT = [1, 0, 1, .5, 2, .5, 2, 1, .5];     // Sun Moon Mars Mercury Jupiter Venus Saturn Rahu Ketu
const LEVEL = [['Take care','ಎಚ್ಚರಿಕೆ'],['Mixed','ಮಿಶ್ರ'],['Favourable','ಶುಭ']];
const house = (sign, rashi) => (sign - rashi + 12) % 12 + 1;
const isGood = (g, h) => GOOD[g].includes(h);
const HOUSE = [['self and wellbeing','ದೇಹ, ಮನಸ್ಸು'],['money and speech','ಧನ, ಮಾತು'],['courage and siblings','ಧೈರ್ಯ, ಸಹೋದರರು'],['home and comfort','ಮನೆ, ಸುಖ'],['learning and children','ವಿದ್ಯೆ, ಮಕ್ಕಳು'],['competition and daily work','ಸ್ಪರ್ಧೆ, ದೈನಂದಿನ ಕೆಲಸ'],['partnership and marriage','ದಾಂಪತ್ಯ, ಪಾಲುದಾರಿಕೆ'],['delays and sudden change','ವಿಳಂಬ, ಅನಿರೀಕ್ಷಿತ ಬದಲಾವಣೆ'],['dharma, elders and fortune','ಧರ್ಮ, ಹಿರಿಯರು, ಭಾಗ್ಯ'],['career and standing','ವೃತ್ತಿ, ಗೌರವ'],['gains and friends','ಲಾಭ, ಸ್ನೇಹಿತರು'],['expenses and travel','ಖರ್ಚು, ಪ್ರಯಾಣ']];
const PLANET = [ // [favourable, testing]
 [['Confidence and support from people in charge.','ಆತ್ಮವಿಶ್ವಾಸ, ಹಿರಿಯ ಅಧಿಕಾರಿಗಳ ಬೆಂಬಲ.'],['Pride can cause friction. Stay modest and steady.','ಅಹಂ ಬೇಡ. ವಿನಯ, ಸ್ಥಿರತೆ ಇರಲಿ.']],
 [['',''],['','']],
 [['Energy and initiative bring results.','ಉತ್ಸಾಹ ಮತ್ತು ಪ್ರಯತ್ನಕ್ಕೆ ಫಲ.'],['Haste and temper are the risk. Slow down.','ಆತುರ, ಕೋಪ ಬೇಡ. ತಾಳ್ಮೆ ಇರಲಿ.']],
 [['Clear thinking, good for talks and paperwork.','ಸ್ಪಷ್ಟ ಆಲೋಚನೆ, ಮಾತುಕತೆ ಮತ್ತು ಪತ್ರವ್ಯವಹಾರಕ್ಕೆ ಅನುಕೂಲ.'],['Misunderstandings are likely. Check details twice.','ತಪ್ಪು ತಿಳಿವಳಿಕೆ ಸಾಧ್ಯ. ವಿವರಗಳನ್ನು ಎರಡು ಬಾರಿ ನೋಡಿ.']],
 [['Growth, good advice and blessings of elders.','ಅಭಿವೃದ್ಧಿ, ಉತ್ತಮ ಸಲಹೆ, ಹಿರಿಯರ ಆಶೀರ್ವಾದ.'],['Progress is slower. Build knowledge and avoid overpromising.','ಪ್ರಗತಿ ನಿಧಾನ. ಜ್ಞಾನ ಬೆಳೆಸಿ, ಅತಿಯಾದ ಭರವಸೆ ಬೇಡ.']],
 [['Warmth, comfort and pleasant company.','ಪ್ರೀತಿ, ಸುಖ, ಒಳ್ಳೆಯ ಒಡನಾಟ.'],['Relationships need tact. Keep spending simple.','ಸಂಬಂಧಗಳಲ್ಲಿ ಜಾಣ್ಮೆ ಇರಲಿ. ಖರ್ಚು ಮಿತವಾಗಿರಲಿ.']],
 [['Patient work pays off and lasts.','ತಾಳ್ಮೆಯ ದುಡಿಮೆಗೆ ಶಾಶ್ವತ ಫಲ.'],['More duty and slower results. Discipline and rest matter.','ಹೊಣೆ ಹೆಚ್ಚು, ಫಲ ನಿಧಾನ. ಶಿಸ್ತು ಮತ್ತು ವಿಶ್ರಾಂತಿ ಮುಖ್ಯ.']],
 [['Bold or unusual routes open up.','ಹೊಸ, ಭಿನ್ನ ದಾರಿಗಳು ತೆರೆಯುತ್ತವೆ.'],['Confusion and restlessness. Verify before you trust.','ಗೊಂದಲ, ಚಂಚಲತೆ. ನಂಬುವ ಮುನ್ನ ಪರಿಶೀಲಿಸಿ.']],
 [['Focus and inner strength.','ಏಕಾಗ್ರತೆ, ಆಂತರಿಕ ಬಲ.'],['A pull to withdraw. Keep close people informed.','ಒಂಟಿತನದ ಸೆಳೆತ. ಆಪ್ತರೊಂದಿಗೆ ಮಾತನಾಡಿ.']]];
const MOON = [
 ['The Moon is in your own rashi. Feelings run strong and people notice you. Good for personal matters.','ಚಂದ್ರ ನಿಮ್ಮದೇ ರಾಶಿಯಲ್ಲಿ. ಭಾವನೆಗಳು ಗಾಢ. ವೈಯಕ್ತಿಕ ಕೆಲಸಗಳಿಗೆ ಅನುಕೂಲ.'],
 ['Money and words are in focus. Keep both measured and the day goes well.','ಹಣ ಮತ್ತು ಮಾತಿನ ದಿನ. ಎರಡೂ ಮಿತವಾಗಿರಲಿ.'],
 ['Courage is with you. Good for calls, short trips and starting something you have put off.','ಧೈರ್ಯದ ದಿನ. ಕರೆ, ಸಣ್ಣ ಪ್ರಯಾಣ, ಬಾಕಿ ಕೆಲಸ ಆರಂಭಕ್ಕೆ ಒಳ್ಳೆಯದು.'],
 ['Home and peace of mind need attention. Keep plans light and avoid arguments.','ಮನೆ ಮತ್ತು ಮನಶ್ಶಾಂತಿಗೆ ಗಮನ ಕೊಡಿ. ವಾದ ಬೇಡ, ಕೆಲಸ ಹಗುರವಾಗಿರಲಿ.'],
 ['Ideas come easily but so does overthinking. Good for study, puja and time with children.','ಆಲೋಚನೆಗಳು ಹೆಚ್ಚು. ಓದು, ಪೂಜೆ, ಮಕ್ಕಳೊಂದಿಗೆ ಸಮಯಕ್ಕೆ ಒಳ್ಳೆಯದು.'],
 ['A strong day to finish work and settle pending problems.','ಬಾಕಿ ಕೆಲಸ ಮುಗಿಸಲು, ಸಮಸ್ಯೆ ಬಗೆಹರಿಸಲು ಬಲವಾದ ದಿನ.'],
 ['Good for meetings, partners and shared meals. Cooperation comes naturally.','ಭೇಟಿ, ಪಾಲುದಾರಿಕೆ, ಸಹಭೋಜನಕ್ಕೆ ಶುಭ. ಸಹಕಾರ ಸಿಗುತ್ತದೆ.'],
 ['Chandrashtama. Tradition advises routine work only today. Leave big beginnings for another day.','ಚಂದ್ರಾಷ್ಟಮ. ಇಂದು ನಿತ್ಯದ ಕೆಲಸ ಮಾತ್ರ ಸಾಕು. ಹೊಸ ಆರಂಭ ಬೇರೆ ದಿನಕ್ಕೆ ಇರಲಿ.'],
 ['Good for prayer, elders and longer plans. Results may take time.','ಪ್ರಾರ್ಥನೆ, ಹಿರಿಯರ ಭೇಟಿ, ದೀರ್ಘ ಯೋಜನೆಗೆ ಒಳ್ಳೆಯದು. ಫಲ ನಿಧಾನ.'],
 ['Work goes well and effort is seen. A good day to present or decide.','ವೃತ್ತಿಯಲ್ಲಿ ಅನುಕೂಲ, ಶ್ರಮಕ್ಕೆ ಮನ್ನಣೆ. ನಿರ್ಧಾರಕ್ಕೆ ಒಳ್ಳೆಯ ದಿನ.'],
 ['The most supportive Moon position. Good for gains, friends and requests.','ಚಂದ್ರನ ಅತ್ಯಂತ ಶುಭ ಸ್ಥಾನ. ಲಾಭ, ಸ್ನೇಹ, ಕೋರಿಕೆಗೆ ಅನುಕೂಲ.'],
 ['Energy and money flow outward. Rest, keep expenses small and finish old tasks.','ಶಕ್ತಿ ಮತ್ತು ಹಣ ವ್ಯಯ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಿ.']];
const TARA = [['Janma','ಜನ್ಮ','Mixed. Keep to familiar things.','ಮಿಶ್ರ. ಪರಿಚಿತ ಕೆಲಸ ಮಾಡಿ.',1],['Sampat','ಸಂಪತ್','Supports prosperity.','ಸಂಪತ್ತಿಗೆ ಅನುಕೂಲ.',2],['Vipat','ವಿಪತ್','Obstacles are possible. Avoid risks.','ಅಡೆತಡೆ ಸಾಧ್ಯ. ಸಾಹಸ ಬೇಡ.',0],['Kshema','ಕ್ಷೇಮ','Supports wellbeing and comfort.','ಕ್ಷೇಮ, ನೆಮ್ಮದಿ.',2],['Pratyak','ಪ್ರತ್ಯಕ್','Expect some opposition. Be patient.','ವಿರೋಧ ಸಾಧ್ಯ. ತಾಳ್ಮೆ ಇರಲಿ.',0],['Sadhaka','ಸಾಧಕ','Supports completing goals.','ಕಾರ್ಯಸಿದ್ಧಿಗೆ ಅನುಕೂಲ.',2],['Naidhana','ನೈಧನ','Traditionally avoided for new beginnings.','ಹೊಸ ಆರಂಭಕ್ಕೆ ಸಂಪ್ರದಾಯದಲ್ಲಿ ವರ್ಜ್ಯ.',0],['Mitra','ಮಿತ್ರ','Friendly support.','ಸ್ನೇಹಿತರ ಬೆಂಬಲ.',2],['Parama Mitra','ಪರಮ ಮಿತ್ರ','Very friendly support.','ಉತ್ತಮ ಬೆಂಬಲ.',2]];
const GROUP = [['Nanda tithi: suits celebration and new things.','ನಂದಾ ತಿಥಿ: ಉತ್ಸವ, ಹೊಸ ಕೆಲಸಕ್ಕೆ ಸೂಕ್ತ.'],['Bhadra tithi: suits steady, lasting work.','ಭದ್ರಾ ತಿಥಿ: ಸ್ಥಿರ ಕಾರ್ಯಗಳಿಗೆ ಸೂಕ್ತ.'],['Jaya tithi: suits effort and competition.','ಜಯಾ ತಿಥಿ: ಪ್ರಯತ್ನ, ಸ್ಪರ್ಧೆಗೆ ಸೂಕ್ತ.'],['Rikta tithi: better for finishing than for starting.','ರಿಕ್ತಾ ತಿಥಿ: ಆರಂಭಕ್ಕಿಂತ ಮುಗಿಸಲು ಸೂಕ್ತ.'],['Purna tithi: suits completing and giving.','ಪೂರ್ಣಾ ತಿಥಿ: ಪೂರ್ಣಗೊಳಿಸಲು, ದಾನಕ್ಕೆ ಸೂಕ್ತ.']];
const AREA = [ // name, planets, [care, mixed, good]
 [['Work','ವೃತ್ತಿ'],[0,6,3],[['Heavier load. Keep promises small and records clear.','ಹೊರೆ ಹೆಚ್ಚು. ಭರವಸೆ ಮಿತವಾಗಿರಲಿ, ದಾಖಲೆ ಸ್ಪಷ್ಟವಿರಲಿ.'],['Steady, with some delays. Finish before you add.','ಸ್ಥಿರ, ಸ್ವಲ್ಪ ವಿಳಂಬ. ಹೊಸದಕ್ಕೆ ಮುನ್ನ ಹಳೆಯದು ಮುಗಿಸಿ.'],['Effort is noticed. A good time to move work forward.','ಶ್ರಮಕ್ಕೆ ಮನ್ನಣೆ. ಕೆಲಸ ಮುಂದುವರಿಸಲು ಒಳ್ಳೆಯ ಕಾಲ.']]],
 [['Money','ಹಣಕಾಸು'],[4,5,3],[['A time for caution and simple budgets.','ಎಚ್ಚರಿಕೆ, ಸರಳ ಬಜೆಟ್ ಇರಲಿ.'],['Income and expenses balance out.','ಆದಾಯ, ಖರ್ಚು ಸಮ.'],['Traditionally a supportive period for income and saving.','ಆದಾಯ, ಉಳಿತಾಯಕ್ಕೆ ಸಂಪ್ರದಾಯದಂತೆ ಅನುಕೂಲ.']]],
 [['Family','ಕುಟುಂಬ'],[5,4,2],[['Patience matters. Listen first.','ತಾಳ್ಮೆ ಮುಖ್ಯ. ಮೊದಲು ಕೇಳಿಸಿಕೊಳ್ಳಿ.'],['Ordinary ups and downs. Shared time helps.','ಸಾಮಾನ್ಯ ಏರಿಳಿತ. ಒಟ್ಟಿಗೆ ಕಳೆಯುವ ಸಮಯ ಸಹಾಯಕ.'],['Warmth at home and good company.','ಮನೆಯಲ್ಲಿ ಪ್ರೀತಿ, ಒಳ್ಳೆಯ ಒಡನಾಟ.']]],
 [['Learning and travel','ವಿದ್ಯೆ, ಪ್ರಯಾಣ'],[3,4,7],[['Allow extra time and check details.','ಹೆಚ್ಚು ಸಮಯ ಇಡಿ, ವಿವರ ಪರಿಶೀಲಿಸಿ.'],['Progress with regular effort.','ನಿಯಮಿತ ಪ್ರಯತ್ನದಿಂದ ಪ್ರಗತಿ.'],['Good for study, writing and journeys.','ಓದು, ಬರವಣಿಗೆ, ಪ್ರಯಾಣಕ್ಕೆ ಶುಭ.']]],
 [['Energy','ಚೈತನ್ಯ'],[2,0,6],[['Pace yourself and protect your rest.','ವೇಗ ತಗ್ಗಿಸಿ, ವಿಶ್ರಾಂತಿ ಕಾಯ್ದುಕೊಳ್ಳಿ.'],['Uneven. A steady routine helps.','ಏರಿಳಿತ. ನಿಯಮಿತ ದಿನಚರಿ ಸಹಾಯಕ.'],['Good drive for demanding work.','ಕಠಿಣ ಕೆಲಸಕ್ಕೂ ಉತ್ಸಾಹ.']]]];
const SUM = [['A period to go slowly, keep routines and avoid big risks.','ನಿಧಾನವಾಗಿ ಸಾಗುವ, ದೊಡ್ಡ ಸಾಹಸ ತಪ್ಪಿಸುವ ಕಾಲ.'],['Support and tests arrive together. Choose a few priorities.','ಬೆಂಬಲ ಮತ್ತು ಪರೀಕ್ಷೆ ಎರಡೂ ಇವೆ. ಕೆಲವೇ ಆದ್ಯತೆ ಆರಿಸಿ.'],['The transits lean your way. A good time for plans you have prepared.','ಗೋಚಾರ ಅನುಕೂಲ. ಸಿದ್ಧಪಡಿಸಿದ ಯೋಜನೆಗಳಿಗೆ ಒಳ್ಳೆಯ ಕಾಲ.']];
const SATURN = { 12: ['Sade Sati, first phase. Tradition reads it as a time to simplify and save strength.','ಸಾಡೇಸಾತಿ, ಮೊದಲ ಹಂತ. ಸರಳ ಜೀವನ, ಶಕ್ತಿ ಉಳಿಸುವ ಕಾಲ.'], 1: ['Sade Sati, middle phase. Tradition reads it as a time of duty and maturity.','ಸಾಡೇಸಾತಿ, ಮಧ್ಯ ಹಂತ. ಕರ್ತವ್ಯ, ಪ್ರಬುದ್ಧತೆಯ ಕಾಲ.'], 2: ['Sade Sati, last phase. Tradition reads it as pressure slowly easing.','ಸಾಡೇಸಾತಿ, ಕೊನೆಯ ಹಂತ. ಒತ್ತಡ ನಿಧಾನವಾಗಿ ಇಳಿಯುವ ಕಾಲ.'], 8: ['Ashtama Shani. Tradition advises patience and careful planning.','ಅಷ್ಟಮ ಶನಿ. ತಾಳ್ಮೆ, ಎಚ್ಚರಿಕೆಯ ಯೋಜನೆ ಇರಲಿ.'], 4: ['Ardhashtama Shani. Tradition advises care with home matters.','ಅರ್ಧಾಷ್ಟಮ ಶನಿ. ಮನೆಯ ವಿಷಯಗಳಲ್ಲಿ ಎಚ್ಚರಿಕೆ.'] };

// The Sun follows the chosen method; Mars to Ketu always use modern positions.
const signAt = (m, g, J) => Math.floor((g === 0 ? m.sun(J) : P.grahas(J)[g].lon) / 30) % 12;
const signs = (m, J) => { const g = P.grahas(J); return g.map((x, i) => Math.floor((i === 0 ? m.sun(J) : x.lon) / 30) % 12) };
const cache = new Map();
function transits(m, a, b, step = 1.5) { // for each graha: [{sign, start, end}] covering a..b
  const key = m.id + a + '|' + b + '|' + step; if (cache.has(key)) return cache.get(key);
  const out = Array.from({ length: 9 }, () => []), n = Math.ceil((b - a) / step); let pj = a, ps = signs(m, a);
  ps.forEach((s, g) => out[g].push({ sign: s, start: a }));
  for (let i = 1; i <= n; i++) { const J = Math.min(b, a + (b - a) * i / n), s = signs(m, J);
    s.forEach((x, g) => { if (g === 1 || x === ps[g] || (step > 2 && ![4, 6, 7, 8].includes(g))) return; // long spans trace only the slow grahas
      let lo = pj, hi = J; for (let k = 0; k < 12; k++) { const c = (lo + hi) / 2; signAt(m, g, c) === ps[g] ? lo = c : hi = c } out[g].at(-1).end = hi; out[g].push({ sign: x, start: hi }) });
    pj = J; ps = s }
  out.forEach(o => o.at(-1).end = b); cache.set(key, out); return out;
}
// share of a..b that graha g spends in good houses, minus what an average rashi gets
function lean(tr, g, rashi, a, b) { let s = 0; for (const x of tr[g]) { const d = Math.min(b, x.end) - Math.max(a, x.start); if (d > 0 && isGood(g, house(x.sign, rashi))) s += d } return s / (b - a) - GOOD[g].length / 12 }
const lvl = (x, t) => x > t ? 2 : x < -t ? 0 : 1;
function period(m, rashi, tr, a, b) {
  let s = 0; WEIGHT.forEach((w, g) => { if (w) s += w * lean(tr, g, rashi, a, b) });
  return { score: s, level: lvl(s, .75), areas: AREA.map(([name, gs, txt]) => { let x = 0, w = 0; for (const g of gs) { x += WEIGHT[g] * lean(tr, g, rashi, a, b); w += WEIGHT[g] } const l = lvl(x / w, .17); return { name, level: l, text: txt[l] } }) };
}
const chandra = h => isGood(1, h) ? 2 : [2, 5, 9].includes(h) ? 1 : 0;
const tara = (n, birth) => TARA[((n - birth + 27) % 27) % 9];
function moment(sign, nak, rashi, birth) { // one stretch of a day
  const h = house(sign, rashi), c = chandra(h), t = birth == null ? null : tara(nak, birth);
  const level = h === 8 ? 0 : !t || t[4] === 1 ? c : c === 1 ? (t[4] ? 1 : 0) : c === t[4] ? c : 1;
  return { h, level, tara: t };
}
function day(m, rashi, birth, r) { // r = the sunrise the day is read from
  return moment(P.at(m, 'mrasi', r).i, P.at(m, 'nak', r).i, rashi, birth);
}
function chandrashtama(m, rashi, a, b) { const o = []; let s = P.at(m, 'mrasi', a); while (s.start < b) { if (house(s.i, rashi) === 8) o.push(s); s = P.at(m, 'mrasi', s.end + .01) } return o }
// ---------- parihara: simple traditional observances for a testing graha ----------
// weekday 0-6, deity, prayer, namah mantra, dana, everyday practice
const PARI = [
 [0,['Surya','ಸೂರ್ಯ'],['Aditya Hridayam','ಆದಿತ್ಯ ಹೃದಯ'],['Om Suryaya Namah','ಓಂ ಸೂರ್ಯಾಯ ನಮಃ'],['wheat','ಗೋಧಿ'],['Offer water to the rising sun and show respect to your father and elders.','ಉದಯಿಸುವ ಸೂರ್ಯನಿಗೆ ಅರ್ಘ್ಯ ನೀಡಿ; ತಂದೆ, ಹಿರಿಯರನ್ನು ಗೌರವಿಸಿ.']],
 [1,['Shiva','ಶಿವ'],['Shiva Panchakshari','ಶಿವ ಪಂಚಾಕ್ಷರಿ'],['Om Chandraya Namah','ಓಂ ಚಂದ್ರಾಯ ನಮಃ'],['rice','ಅಕ್ಕಿ'],['Keep the day quiet and spend time with your mother or an elder woman.','ದಿನ ಶಾಂತವಾಗಿರಲಿ; ತಾಯಿ ಅಥವಾ ಹಿರಿಯ ಮಹಿಳೆಯೊಂದಿಗೆ ಸಮಯ ಕಳೆಯಿರಿ.']],
 [2,['Subrahmanya','ಸುಬ್ರಹ್ಮಣ್ಯ'],['Subrahmanya Ashtakam','ಸುಬ್ರಹ್ಮಣ್ಯ ಅಷ್ಟಕ'],['Om Mangalaya Namah','ಓಂ ಮಂಗಳಾಯ ನಮಃ'],['toor dal','ತೊಗರಿಬೇಳೆ'],['Put energy into exercise or seva, and pause before you answer in anger.','ಶಕ್ತಿಯನ್ನು ವ್ಯಾಯಾಮ, ಸೇವೆಗೆ ಬಳಸಿ; ಕೋಪದಲ್ಲಿ ಉತ್ತರಿಸಬೇಡಿ.']],
 [3,['Vishnu','ವಿಷ್ಣು'],['Vishnu Sahasranama','ವಿಷ್ಣು ಸಹಸ್ರನಾಮ'],['Om Budhaya Namah','ಓಂ ಬುಧಾಯ ನಮಃ'],['green gram','ಹೆಸರುಕಾಳು'],['Help a student, and speak and write with care.','ವಿದ್ಯಾರ್ಥಿಗೆ ಸಹಾಯ ಮಾಡಿ; ಮಾತು, ಬರಹದಲ್ಲಿ ಎಚ್ಚರ ಇರಲಿ.']],
 [4,['Dakshinamurthy, or your guru','ದಕ್ಷಿಣಾಮೂರ್ತಿ ಅಥವಾ ಗುರು'],['Dakshinamurthy Stotra','ದಕ್ಷಿಣಾಮೂರ್ತಿ ಸ್ತೋತ್ರ'],['Om Gurave Namah','ಓಂ ಗುರವೇ ನಮಃ'],['Bengal gram','ಕಡಲೆಬೇಳೆ'],['Visit a teacher or elder, or support someone’s education.','ಗುರು, ಹಿರಿಯರನ್ನು ಭೇಟಿ ಮಾಡಿ ಅಥವಾ ವಿದ್ಯೆಗೆ ನೆರವಾಗಿ.']],
 [5,['Lakshmi','ಲಕ್ಷ್ಮೀ'],['Lakshmi Ashtottara','ಲಕ್ಷ್ಮೀ ಅಷ್ಟೋತ್ತರ'],['Om Shukraya Namah','ಓಂ ಶುಕ್ರಾಯ ನಮಃ'],['avare (white beans)','ಅವರೆಕಾಳು'],['Keep the home clean and be generous with kind words.','ಮನೆ ಸ್ವಚ್ಛವಾಗಿರಲಿ; ಸವಿ ಮಾತು ಆಡಿ.']],
 [6,['Hanuman or Shiva','ಹನುಮಂತ ಅಥವಾ ಶಿವ'],['Hanuman Chalisa','ಹನುಮಾನ್ ಚಾಲೀಸಾ'],['Om Shanaishcharaya Namah','ಓಂ ಶನೈಶ್ಚರಾಯ ನಮಃ'],['black sesame','ಕಪ್ಪು ಎಳ್ಳು'],['Serve elders or workers, and keep your promises.','ಹಿರಿಯರು, ಶ್ರಮಿಕರಿಗೆ ಸೇವೆ ಮಾಡಿ; ಮಾತು ಉಳಿಸಿಕೊಳ್ಳಿ.']],
 [2,['Durga','ದುರ್ಗಾ'],['Durga Ashtottara','ದುರ್ಗಾ ಅಷ್ಟೋತ್ತರ'],['Om Rahave Namah','ಓಂ ರಾಹವೇ ನಮಃ'],['black gram','ಉದ್ದಿನಕಾಳು'],['Avoid shortcuts and check facts before acting.','ಅಡ್ಡದಾರಿ ಬೇಡ; ಕಾರ್ಯಕ್ಕೆ ಮುನ್ನ ಸತ್ಯ ಪರಿಶೀಲಿಸಿ.']],
 [2,['Ganesha','ಗಣೇಶ'],['Ganapati Atharvashirsha','ಗಣಪತಿ ಅಥರ್ವಶೀರ್ಷ'],['Om Ketave Namah','ಓಂ ಕೇತವೇ ನಮಃ'],['horse gram','ಹುರುಳಿಕಾಳು'],['Spend a few minutes in silence or meditation each day.','ಪ್ರತಿದಿನ ಕೆಲ ನಿಮಿಷ ಮೌನ ಅಥವಾ ಧ್ಯಾನ ಮಾಡಿ.']]];
// dana for a testing tara, by tara number
const TARADANA = { 0: ['vegetables and greens','ತರಕಾರಿ, ಸೊಪ್ಪು'], 2: ['jaggery','ಬೆಲ್ಲ'], 4: ['salt','ಉಪ್ಪು'], 6: ['sesame','ಎಳ್ಳು'] };
// the navagraha temple of each graha in Tamil Nadu and Karaikal
const GTEMPLE = [['Suryanar Kovil','ಸೂರ್ಯನಾರ್ ಕೋವಿಲ್'],['Thingalur','ತಿಂಗಳೂರ್'],['Vaitheeswaran Koil','ವೈತೀಶ್ವರನ್ ಕೋಯಿಲ್'],['Thiruvenkadu','ತಿರುವೆಂಕಾಡು'],['Alangudi','ಆಲಂಗುಡಿ'],['Kanjanur','ಕಂಜನೂರ್'],['Thirunallar','ತಿರುನಳ್ಳಾರ್'],['Thirunageswaram','ತಿರುನಾಗೇಶ್ವರಂ'],['Keezhaperumpallam','ಕೀಳಪೆರುಂಪಳ್ಳಂ']];
// concerns: label, house, deity, search word, prayer, weekday, vrata, temples, practical step
const CONCERN = [
 [['Obstacles, new start','ವಿಘ್ನ, ಹೊಸ ಆರಂಭ'],1,['Ganesha','ಗಣೇಶ'],'Ganesha',['Sankatanashana Ganesha Stotra','ಸಂಕಟನಾಶನ ಗಣೇಶ ಸ್ತೋತ್ರ'],2,'Sankashta Chaturthi',[['Idagunji Maha Ganapati','ಇಡಗುಂಜಿ ಮಹಾಗಣಪತಿ'],['Anegudde Vinayaka, Kumbhashi','ಆನೆಗುಡ್ಡೆ ವಿನಾಯಕ, ಕುಂಭಾಶಿ']],['Write down the smallest next step and finish that one first.','ಮುಂದಿನ ಸಣ್ಣ ಹೆಜ್ಜೆ ಬರೆದು, ಅದನ್ನು ಮೊದಲು ಮುಗಿಸಿ.']],
 [['Studies, exams','ವಿದ್ಯೆ, ಪರೀಕ್ಷೆ'],5,['Sharada (Saraswati)','ಶಾರದೆ (ಸರಸ್ವತಿ)'],'Saraswati',['Saraswati Ashtottara','ಸರಸ್ವತೀ ಅಷ್ಟೋತ್ತರ'],5,null,[['Sringeri Sharadamba','ಶೃಂಗೇರಿ ಶಾರದಾಂಬಾ'],['Kollur Mookambika','ಕೊಲ್ಲೂರು ಮೂಕಾಂಬಿಕಾ']],['Study at a fixed hour each day, sleep well and ask a teacher early.','ಪ್ರತಿದಿನ ನಿಗದಿತ ಸಮಯ ಓದಿ, ಚೆನ್ನಾಗಿ ನಿದ್ರಿಸಿ, ಬೇಗ ಗುರುಗಳನ್ನು ಕೇಳಿ.']],
 [['Work, career','ಉದ್ಯೋಗ, ವೃತ್ತಿ'],10,['Hanuman','ಹನುಮಂತ'],'Hanuman',['Hanuman Chalisa','ಹನುಮಾನ್ ಚಾಲೀಸಾ'],6,null,[['Anjanadri Hill, Anegundi','ಅಂಜನಾದ್ರಿ ಬೆಟ್ಟ, ಆನೆಗುಂದಿ'],['Ragigudda Anjaneya, Bengaluru','ರಾಗಿಗುಡ್ಡ ಆಂಜನೇಯ, ಬೆಂಗಳೂರು']],['Update your skills and résumé, and speak to two people in the field this week.','ಕೌಶಲ, ರೆಸ್ಯೂಮೆ ನವೀಕರಿಸಿ; ಈ ವಾರ ಕ್ಷೇತ್ರದ ಇಬ್ಬರೊಂದಿಗೆ ಮಾತನಾಡಿ.']],
 [['Money, savings','ಹಣ, ಉಳಿತಾಯ'],2,['Lakshmi','ಲಕ್ಷ್ಮೀ'],'Lakshmi',['Sri Suktam or Kanakadhara Stotra','ಶ್ರೀಸೂಕ್ತ ಅಥವಾ ಕನಕಧಾರಾ ಸ್ತೋತ್ರ'],5,null,[['Goravanahalli Mahalakshmi','ಗೊರವನಹಳ್ಳಿ ಮಹಾಲಕ್ಷ್ಮೀ'],['Kollur Mookambika','ಕೊಲ್ಲೂರು ಮೂಕಾಂಬಿಕಾ']],['List income and spending for a month before any big decision.','ದೊಡ್ಡ ನಿರ್ಧಾರಕ್ಕೆ ಮುನ್ನ ಒಂದು ತಿಂಗಳ ಆದಾಯ, ಖರ್ಚು ಬರೆಯಿರಿ.']],
 [['Debt','ಸಾಲ'],6,['Narasimha','ನರಸಿಂಹ'],'Narasimha',['Runa Vimochana Narasimha Stotra','ಋಣ ವಿಮೋಚನ ನರಸಿಂಹ ಸ್ತೋತ್ರ'],6,null,[['Yoga Narasimha, Melukote','ಯೋಗ ನರಸಿಂಹ, ಮೇಲುಕೋಟೆ'],['Devarayanadurga Narasimha','ದೇವರಾಯನದುರ್ಗ ನರಸಿಂಹ']],['List every loan with its interest, and ask a non-profit credit counsellor. Do not borrow for a puja.','ಎಲ್ಲ ಸಾಲ, ಬಡ್ಡಿ ಪಟ್ಟಿ ಮಾಡಿ; ಸಲಹೆಗಾರರನ್ನು ಕೇಳಿ. ಪೂಜೆಗಾಗಿ ಸಾಲ ಮಾಡಬೇಡಿ.']],
 [['Finding a match','ವಿವಾಹ'],7,['Shiva and Parvati','ಶಿವ-ಪಾರ್ವತಿ'],'Shiva Parvati',['Swayamvara Parvati mantra','ಸ್ವಯಂವರ ಪಾರ್ವತೀ ಮಂತ್ರ'],1,'Pradosha',[['Kukke Subramanya','ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ'],['Kollur Mookambika','ಕೊಲ್ಲೂರು ಮೂಕಾಂಬಿಕಾ']],['Be clear about what matters to you, and let the person marrying decide.','ನಿಮಗೆ ಮುಖ್ಯವಾದುದನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ; ಮದುವೆಯಾಗುವವರೇ ನಿರ್ಧರಿಸಲಿ.']],
 [['Peace at home','ಮನೆಯ ನೆಮ್ಮದಿ'],4,['Annapoorneshwari','ಅನ್ನಪೂರ್ಣೇಶ್ವರಿ'],'Annapurna',['Annapurna Stotra','ಅನ್ನಪೂರ್ಣಾ ಸ್ತೋತ್ರ'],5,null,[['Horanadu Annapoorneshwari','ಹೊರನಾಡು ಅನ್ನಪೂರ್ಣೇಶ್ವರಿ'],['Kateel Durga Parameshwari','ಕಟೀಲು ದುರ್ಗಾಪರಮೇಶ್ವರಿ']],['Share one meal a day without phones. If anyone at home feels unsafe, get them to safety and help first.','ದಿನಕ್ಕೊಮ್ಮೆ ಫೋನ್ ಇಲ್ಲದೆ ಒಟ್ಟಿಗೆ ಊಟ ಮಾಡಿ. ಯಾರಿಗಾದರೂ ಅಸುರಕ್ಷಿತ ಎನಿಸಿದರೆ ಮೊದಲು ಸುರಕ್ಷತೆ, ಸಹಾಯ.']],
 [['Hoping for a child','ಸಂತಾನ'],5,['Bala Krishna','ಬಾಲಕೃಷ್ಣ'],'Krishna',['Santana Gopala mantra','ಸಂತಾನ ಗೋಪಾಲ ಮಂತ್ರ'],3,'Ekadashi',[['Udupi Sri Krishna Matha','ಉಡುಪಿ ಶ್ರೀಕೃಷ್ಣ ಮಠ'],['Kukke Subramanya','ಕುಕ್ಕೆ ಸುಬ್ರಹ್ಮಣ್ಯ']],['See a fertility doctor together, both partners. It is a medical matter and nobody’s fault.','ಇಬ್ಬರೂ ಒಟ್ಟಿಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ. ಇದು ವೈದ್ಯಕೀಯ ವಿಷಯ, ಯಾರ ತಪ್ಪೂ ಅಲ್ಲ.']],
 [['Health','ಆರೋಗ್ಯ'],6,['Shiva, as Nanjundeshwara','ನಂಜುಂಡೇಶ್ವರ (ಶಿವ)'],'Shiva',['Maha Mrityunjaya mantra','ಮಹಾ ಮೃತ್ಯುಂಜಯ ಮಂತ್ರ'],1,'Pradosha',[['Nanjangud Srikanteshwara','ನಂಜನಗೂಡು ಶ್ರೀಕಂಠೇಶ್ವರ'],['Gokarna Mahabaleshwara','ಗೋಕರ್ಣ ಮಹಾಬಲೇಶ್ವರ']],['See a doctor first and keep taking prescribed medicine. Ask before fasting.','ಮೊದಲು ವೈದ್ಯರನ್ನು ಕಾಣಿ, ಔಷಧ ನಿಲ್ಲಿಸಬೇಡಿ. ಉಪವಾಸಕ್ಕೆ ಮುನ್ನ ಕೇಳಿ.']],
 [['Fear, worry','ಭಯ, ಚಿಂತೆ'],4,['Durga','ದುರ್ಗಾ'],'Durga',['Durga Ashtottara','ದುರ್ಗಾ ಅಷ್ಟೋತ್ತರ'],2,null,[['Kateel Durga Parameshwari','ಕಟೀಲು ದುರ್ಗಾಪರಮೇಶ್ವರಿ'],['Chamundeshwari, Mysuru','ಚಾಮುಂಡೇಶ್ವರಿ, ಮೈಸೂರು']],['Tell someone you trust today. If it lasts two weeks or feels too heavy, see a doctor or counsellor soon.','ಇಂದೇ ಆಪ್ತರಿಗೆ ಹೇಳಿ. ಎರಡು ವಾರ ಮುಂದುವರಿದರೆ ಅಥವಾ ತುಂಬಾ ಭಾರ ಎನಿಸಿದರೆ ಬೇಗ ವೈದ್ಯರು, ಸಲಹೆಗಾರರನ್ನು ಕಾಣಿ.']],
 [['Drishti, fear of mata-mantra','ದೃಷ್ಟಿ, ಮಾಟ-ಮಂತ್ರದ ಭಯ'],8,['Narasimha, the protector','ರಕ್ಷಕ ನರಸಿಂಹ'],'Narasimha',['Narasimha Kavacha, with Hanuman Chalisa at dusk','ನರಸಿಂಹ ಕವಚ, ಸಂಜೆ ಹನುಮಾನ್ ಚಾಲೀಸಾ'],6,null,[['Yoga Narasimha, Melukote','ಯೋಗ ನರಸಿಂಹ, ಮೇಲುಕೋಟೆ'],['Kateel Durga Parameshwari','ಕಟೀಲು ದುರ್ಗಾಪರಮೇಶ್ವರಿ']],['Look for the everyday cause too. See a doctor for illness, poor sleep, or voices and fears that will not stop, and talk to someone you trust.','ದಿನನಿತ್ಯದ ಕಾರಣವನ್ನೂ ಹುಡುಕಿ. ಅನಾರೋಗ್ಯ, ನಿದ್ರಾಹೀನತೆ, ನಿಲ್ಲದ ಭಯ ಅಥವಾ ಧ್ವನಿಗಳಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ; ಆಪ್ತರೊಂದಿಗೆ ಮಾತನಾಡಿ.'],['No jataka can show that someone did this, or who. Please do not suspect or accuse anyone. The prayer is for your own courage and peace. Do not pay anyone who promises to remove it, and refuse any ritual that hurts, frightens or shames a person.','ಯಾರಾದರೂ ಮಾಟ ಮಾಡಿದ್ದಾರೆ, ಅಥವಾ ಯಾರು ಎಂದು ಯಾವ ಜಾತಕವೂ ತೋರಿಸಲಾರದು. ಯಾರನ್ನೂ ಅನುಮಾನಿಸಬೇಡಿ, ಆರೋಪಿಸಬೇಡಿ. ಪ್ರಾರ್ಥನೆ ನಿಮ್ಮ ಧೈರ್ಯ, ಶಾಂತಿಗಾಗಿ. ತೆಗೆಯುತ್ತೇವೆ ಎಂದು ಹಣ ಕೇಳುವವರಿಗೆ ಕೊಡಬೇಡಿ; ನೋವು, ಭಯ, ಅವಮಾನ ಉಂಟುಮಾಡುವ ಯಾವ ಆಚರಣೆಯನ್ನೂ ಒಪ್ಪಬೇಡಿ.']],
 [['Dispute, court case','ವ್ಯಾಜ್ಯ, ನ್ಯಾಯ'],6,['Manjunatha (Shiva)','ಮಂಜುನಾಥ (ಶಿವ)'],'Shiva',['Shiva Panchakshari','ಶಿವ ಪಂಚಾಕ್ಷರಿ'],1,'Pradosha',[['Dharmasthala Manjunatha','ಧರ್ಮಸ್ಥಳ ಮಂಜುನಾಥ'],['Murudeshwara','ಮುರುಡೇಶ್ವರ']],['Keep every document and date, and get a lawyer’s advice before you sign.','ಎಲ್ಲ ದಾಖಲೆ, ದಿನಾಂಕ ಇಟ್ಟುಕೊಳ್ಳಿ; ಸಹಿಗೆ ಮುನ್ನ ವಕೀಲರ ಸಲಹೆ ಪಡೆಯಿರಿ.']],
 [['Remembering ancestors','ಪಿತೃ ಸ್ಮರಣೆ'],9,['Vishnu and the pitrs','ವಿಷ್ಣು, ಪಿತೃಗಳು'],'Vishnu',['Vishnu Sahasranama','ವಿಷ್ಣು ಸಹಸ್ರನಾಮ'],6,'Amavasya',[['Gokarna Mahabaleshwara','ಗೋಕರ್ಣ ಮಹಾಬಲೇಶ್ವರ'],['Srirangapatna, on the Kaveri','ಶ್ರೀರಂಗಪಟ್ಟಣ, ಕಾವೇರಿ ತೀರ']],['Offer tarpana with your priest’s guidance, or give food in their name.','ಪುರೋಹಿತರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ತರ್ಪಣ, ಅಥವಾ ಅವರ ಹೆಸರಿನಲ್ಲಿ ಅನ್ನದಾನ ಮಾಡಿ.']]];
// up to n grahas that spend a..b mostly in testing houses, heaviest first
function testing(tr, rashi, list, a, b, n) { return list.filter(g => WEIGHT[g]).map(g => ({ g, x: WEIGHT[g] * -(lean(tr, g, rashi, a, b) + GOOD[g].length / 12 - .5) })).filter(o => o.x > 0).sort((p, q) => q.x - p.x).slice(0, n).map(o => o.g) }

// ---------- birth details ----------
// Vimshottari dasha: lords in order, years, and what tradition links with each
const DASHA = [[8,7,['reflection, letting go and spiritual interest','ಆತ್ಮಚಿಂತನೆ, ವೈರಾಗ್ಯ, ಅಧ್ಯಾತ್ಮ']],[5,20,['relationships, comfort and the arts','ಸಂಬಂಧ, ಸುಖ, ಕಲೆ']],[0,6,['recognition, authority and father','ಗೌರವ, ಅಧಿಕಾರ, ತಂದೆ']],[1,10,['mind, home and mother','ಮನಸ್ಸು, ಮನೆ, ತಾಯಿ']],[2,7,['drive, property and siblings','ಉತ್ಸಾಹ, ಆಸ್ತಿ, ಸಹೋದರರು']],[7,18,['ambition, change and unfamiliar places','ಮಹತ್ವಾಕಾಂಕ್ಷೆ, ಬದಲಾವಣೆ, ಹೊಸ ಸ್ಥಳ']],[4,16,['learning, children and dharma','ವಿದ್ಯೆ, ಮಕ್ಕಳು, ಧರ್ಮ']],[6,19,['duty, patience and long work','ಕರ್ತವ್ಯ, ತಾಳ್ಮೆ, ದೀರ್ಘ ಪರಿಶ್ರಮ']],[3,17,['skill, trade and communication','ಕೌಶಲ, ವ್ಯಾಪಾರ, ಸಂವಹನ']]];
const YR = 365.25;
function dashas(moon, J) { // [{lord, start, end, subs:[...]}] for 120 years from birth
  const x = moon / (40 / 3), k = Math.floor(x) % 9; let t = J - (x % 1) * DASHA[k][1] * YR; const out = [];
  for (let i = 0; i < 10; i++) { const a = (k + i) % 9, len = DASHA[a][1] * YR; let u = t; const subs = []; for (let j = 0; j < 9; j++) { const c = (a + j) % 9, l = len * DASHA[c][1] / 120; subs.push({ d: c, start: u, end: u + l }); u += l } out.push({ d: a, start: t, end: t + len, subs }); t += len }
  return out;
}
function lagna(J, pl) { // sidereal longitude rising in the east
  const A = Astronomy, t = A.MakeTime(new Date(J * 864e5)), R = Math.PI / 180, th = (A.SiderealTime(t) * 15 + pl.lon) * R, e = 23.4365 * R;
  const asc = Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(pl.lat * R) * Math.sin(e))) / R;
  return P.mod(asc - (A.SunPosition(t).elon - P.drik.sun(J)), 360);
}
function birth(m, J, pl, timed) {
  let D = Math.floor(J + pl.lon / 360); if (J < P.rs(m, pl, D).rise) D--;
  const moon = m.moon(J), n = P.at(m, 'nak', J), s = P.at(m, 'mrasi', J), mo = P.month(m, J);
  const o = { J, D, nak: n.i, rashi: s.i, pada: Math.floor(moon % (40 / 3) / (10 / 3)) + 1, tithi: P.at(m, 'tithi', J).i, yoga: P.at(m, 'yoga', J).i, karana: P.at(m, 'karana', J).i, vara: P.vara(D), sun: P.at(m, 'srasi', J).i, month: mo, year: P.year(J, mo), dashas: dashas(moon, J) };
  o.near = timed ? Math.min(J - n.start, n.end - J) < 1 / 24 : n.start > J - .5 || n.end < J + .5; // could the nakshatra be a neighbour?
  o.lagna = timed && globalThis.Astronomy ? lagna(J, pl) : null; return o;
}
function tithiDay(m, pl, b, a, z) { // the lunar birthday between days a and z
  let mo = P.month(m, a + 3);
  for (let i = 0; i < 15 && mo.start < z; i++, mo = P.month(m, mo.end + 3)) { if (mo.adhika || (mo.masa !== b.month.masa && !(mo.kshaya && (mo.masa + 1) % 12 === b.month.masa))) continue;
    for (let D = Math.floor(mo.start) - 1; D < mo.end + 1; D++) { const s = P.at(m, 'tithi', P.rs(m, pl, D).rise); if (s.start > mo.start - .01 && s.i === b.tithi) return D; if (s.start > mo.start - .01 && s.i === (b.tithi + 1) % 30 && s.i) return D - 1 } }
  return null;
}
return { GTEMPLE, CONCERN, PARI, TARADANA, TARA, testing, DASHA, birth, tithiDay, lagna, dashas, LEVEL, HOUSE, PLANET, MOON, GROUP, SUM, SATURN, house, isGood, transits, period, day, moment, chandrashtama };
})();
if (typeof module !== 'undefined') module.exports = B;

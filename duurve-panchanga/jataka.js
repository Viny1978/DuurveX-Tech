// Jataka tables and sums. Texts are [english, kannada]. Rashis 0-11, grahas 0-8 (Sun Moon Mars Mercury Jupiter Venus Saturn Rahu Ketu).
const K = (() => {
const LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4], EXALT = [0, 1, 9, 5, 3, 11, 6];
const SHORT = [['Su','ರ'],['Mo','ಚಂ'],['Ma','ಕು'],['Me','ಬು'],['Ju','ಗು'],['Ve','ಶು'],['Sa','ಶ'],['Ra','ರಾ'],['Ke','ಕೇ']];
const DIG = { ex: ['exalted','ಉಚ್ಚ'], own: ['own rashi','ಸ್ವಕ್ಷೇತ್ರ'], de: ['debilitated','ನೀಚ'] };
const dignity = (g, s) => g > 6 ? null : EXALT[g] === s ? 'ex' : (EXALT[g] + 6) % 12 === s ? 'de' : LORD[s] === g ? 'own' : null;
const navamsha = lon => Math.floor(lon / (10 / 3) + 1e-9) % 12;
const GANA = [['Deva','ದೇವ'],['Manushya','ಮನುಷ್ಯ'],['Rakshasa','ರಾಕ್ಷಸ']], gana = [...'012101002211020202211022110'].map(Number);
const NADI = [['Adi','ಆದಿ'],['Madhya','ಮಧ್ಯ'],['Antya','ಅಂತ್ಯ']], nadi = n => [0, 1, 2, 2, 1, 0][n % 6];
const YONI = { horse: ['Horse','ಕುದುರೆ'], elephant: ['Elephant','ಆನೆ'], goat: ['Goat','ಮೇಕೆ'], serpent: ['Serpent','ಸರ್ಪ'], dog: ['Dog','ನಾಯಿ'], cat: ['Cat','ಬೆಕ್ಕು'], rat: ['Rat','ಇಲಿ'], cow: ['Cow','ಹಸು'], buffalo: ['Buffalo','ಎಮ್ಮೆ'], tiger: ['Tiger','ಹುಲಿ'], deer: ['Deer','ಜಿಂಕೆ'], monkey: ['Monkey','ಕೋತಿ'], mongoose: ['Mongoose','ಮುಂಗುಸಿ'], lion: ['Lion','ಸಿಂಹ'] };
const yoni = 'horse elephant goat serpent serpent dog cat goat cat rat rat cow buffalo tiger buffalo tiger deer deer dog monkey mongoose monkey lion horse lion cow elephant'.split(' ');
const NAME = 'Chu Che Cho La,Li Lu Le Lo,A I U E,O Va Vi Vu,Ve Vo Ka Ki,Ku Gha Nga Chha,Ke Ko Ha Hi,Hu He Ho Da,Di Du De Do,Ma Mi Mu Me,Mo Ta Ti Tu,Te To Pa Pi,Pu Sha Na Tha,Pe Po Ra Ri,Ru Re Ro Ta,Ti Tu Te To,Na Ni Nu Ne,No Ya Yi Yu,Ye Yo Bha Bhi,Bhu Dha Pha Dha,Bhe Bho Ja Ji,Ju Je Jo Gha,Ga Gi Gu Ge,Go Sa Si Su,Se So Da Di,Du Tha Jha Na,De Do Cha Chi'.split(',').map(x => x.split(' '));
const NAMEK = 'ಚು ಚೆ ಚೊ ಲ,ಲಿ ಲು ಲೆ ಲೊ,ಅ ಇ ಉ ಎ,ಒ ವ ವಿ ವು,ವೆ ವೊ ಕ ಕಿ,ಕು ಘ ಙ ಛ,ಕೆ ಕೊ ಹ ಹಿ,ಹು ಹೆ ಹೊ ಡ,ಡಿ ಡು ಡೆ ಡೊ,ಮ ಮಿ ಮು ಮೆ,ಮೊ ಟ ಟಿ ಟು,ಟೆ ಟೊ ಪ ಪಿ,ಪು ಷ ಣ ಠ,ಪೆ ಪೊ ರ ರಿ,ರು ರೆ ರೊ ತ,ತಿ ತು ತೆ ತೊ,ನ ನಿ ನು ನೆ,ನೊ ಯ ಯಿ ಯು,ಯೆ ಯೊ ಭ ಭಿ,ಭು ಧ ಫ ಢ,ಭೆ ಭೊ ಜ ಜಿ,ಜು ಜೆ ಜೊ ಘ,ಗ ಗಿ ಗು ಗೆ,ಗೊ ಸ ಸಿ ಸು,ಸೆ ಸೊ ದ ದಿ,ದು ಥ ಝ ಞ,ದೆ ದೊ ಚ ಚಿ'.split(',').map(x => x.split(' '));
const RISING = [['Direct, quick to start and independent.','ನೇರ ಸ್ವಭಾವ, ಚುರುಕು, ಸ್ವತಂತ್ರ.'],['Steady, patient and fond of comfort.','ಸ್ಥಿರ, ತಾಳ್ಮೆ, ಸುಖಪ್ರಿಯ.'],['Curious, talkative and adaptable.','ಕುತೂಹಲ, ಮಾತುಗಾರಿಕೆ, ಹೊಂದಾಣಿಕೆ.'],['Caring, home-loving and sensitive.','ಕಾಳಜಿ, ಮನೆಯ ಪ್ರೀತಿ, ಸೂಕ್ಷ್ಮ ಮನಸ್ಸು.'],['Confident, generous and dignified.','ಆತ್ಮವಿಶ್ವಾಸ, ಔದಾರ್ಯ, ಗಾಂಭೀರ್ಯ.'],['Careful, analytical and helpful.','ಜಾಗರೂಕತೆ, ವಿಶ್ಲೇಷಣೆ, ಸಹಾಯ ಗುಣ.'],['Fair-minded, social and diplomatic.','ನ್ಯಾಯಪ್ರಿಯ, ಸ್ನೇಹಪರ, ಸಮತೋಲನ.'],['Intense, private and determined.','ದೃಢ ನಿರ್ಧಾರ, ಗಂಭೀರ, ಗೌಪ್ಯ ಸ್ವಭಾವ.'],['Optimistic, principled and fond of learning.','ಆಶಾವಾದ, ಧರ್ಮನಿಷ್ಠೆ, ಜ್ಞಾನಪ್ರೀತಿ.'],['Disciplined, practical and patient.','ಶಿಸ್ತು, ವ್ಯಾವಹಾರಿಕತೆ, ತಾಳ್ಮೆ.'],['Independent, inventive and community-minded.','ಸ್ವತಂತ್ರ ಚಿಂತನೆ, ಹೊಸತನ, ಸಮಾಜಮುಖಿ.'],['Imaginative, gentle and spiritual.','ಕಲ್ಪನಾಶೀಲ, ಮೃದು, ಆಧ್ಯಾತ್ಮಿಕ.']];
const CELL = [[1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4], [4, 3], [4, 2], [4, 1], [3, 1], [2, 1], [1, 1]]; // south Indian chart: Mesha..Meena as [row, col]
function chart(m, b) { const g = P.grahas(b.J); g[0].lon = m.sun(b.J); g[1].lon = m.moon(b.J); return g.map((x, i) => { const s = Math.floor(x.lon / 30) % 12; return { ...x, sign: s, deg: x.lon % 30, nak: Math.floor(x.lon * 3 / 40) % 27, pada: Math.floor(x.lon % (40 / 3) / (10 / 3)) + 1, nav: navamsha(x.lon), dig: dignity(i, s) } }) }
// every move from one rashi to the next, in date order
function moves(tr, list) { const o = []; for (const g of list) tr[g].forEach((x, i) => { if (i) { const f = tr[g][i - 1].sign; o.push({ g, from: f, to: x.sign, t: x.start, end: x.end, back: g < 7 && (f + 11) % 12 === x.sign }) } }); return o.sort((a, b) => a.t - b.t) }
// ---------- life so far: which stretches tradition would call testing or supportive ----------
// Each month from birth gets a score from Saturn, Jupiter and Rahu counted from the janma rashi and from
// where the running dasha and bhukti lords sit at birth. The extremes of that one life become stretches.
const lmemo = new Map();
function life(m, b, until) {
  const key = m.id + b.J + '|' + Math.floor(until); if (lmemo.has(key)) return lmemo.get(key);
  const ch = chart(m, b), base = b.lagna == null ? b.rashi : Math.floor(b.lagna / 30), at = B.DASHA.map(d => { const g = d[0], h = B.house(ch[g].sign, base); return { g, h, bad: [6, 8, 12].includes(h) || ch[g].dig === 'de', good: [1, 5, 9, 10, 11].includes(h) && ch[g].dig !== 'de' } });
  const SAT = { 1: 2, 8: 2, 12: 1.5, 2: 1, 4: 1, 3: -1.5, 6: -1.5, 11: -2 }, rows = [], step = 30.4375; let di = 0, si = 0;
  for (let t = b.J; t < until; t += step) {
    while (di < b.dashas.length - 1 && t >= b.dashas[di].end) { di++; si = 0 } const d = b.dashas[di]; while (si < 8 && t >= d.subs[si].end) si++;
    const g = P.grahas(t), sg = x => Math.floor(g[x].lon / 30) % 12, sh = B.house(sg(6), b.rashi), jh = B.house(sg(4), b.rashi), rh = B.house(sg(7), b.rashi), A = at[d.d], C = at[d.subs[si].d];
    const s = (SAT[sh] || 0) + (B.isGood(4, jh) ? -1 : [4, 8, 12].includes(jh) ? .5 : 0) + ([1, 8].includes(rh) ? .75 : B.isGood(7, rh) ? -.5 : 0) + (A.bad ? 1 : A.good ? -.75 : 0) + (C.bad ? 1 : C.good ? -.75 : 0);
    rows.push({ t, s, sh, jh, rh, A, C });
  }
  const o = rows.map(r => r.s).sort((x, y) => x - y), hi = Math.max(.5, o[Math.floor(o.length * .8)] ?? 9), lo = Math.min(-1, o[Math.floor(o.length * .2)] ?? -9);
  const pick = f => { const out = []; let c = null; rows.forEach((r, i) => { if (f(r.s)) { if (c && i - c.z <= 4) c.z = i; else out.push(c = { a: i, z: i }) } }); return out.filter(x => x.z - x.a >= 4).map(x => { const R = rows.slice(x.a, x.z + 1), most = k => { const n = {}; R.forEach(r => { const v = k(r); n[v] = (n[v] || 0) + 1 }); return +Object.keys(n).sort((p, q) => n[q] - n[p])[0] }; return { start: rows[x.a].t, end: Math.min(until, rows[x.z].t + step), open: x.z >= rows.length - 5, score: R.reduce((s, r) => s + r.s, 0), sh: most(r => r.sh), jh: most(r => r.jh), rh: most(r => r.rh), A: at.find(q => q.g === most(r => r.A.g)), C: at.find(q => q.g === most(r => r.C.g)) } }) };
  const res = { hard: pick(s => s >= hi), good: pick(s => s <= lo), base }; lmemo.set(key, res); return res;
}
return { life, LORD, SHORT, DIG, GANA, gana, NADI, nadi, YONI, yoni, NAME, NAMEK, RISING, CELL, navamsha, dignity, chart, moves };
})();
if (typeof module !== 'undefined') module.exports = K;

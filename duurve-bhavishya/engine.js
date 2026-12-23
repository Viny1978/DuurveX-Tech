// Panchanga engine. Times are J = days since 1970-01-01 UTC; D = whole civil day number.
const P = (() => {
const R = Math.PI / 180, mod = (a, b) => ((a % b) + b) % b, wrap = x => mod(x + 180, 360) - 180;
const TITHI = 12, NAK = 40 / 3, RD = 719163, IST = 5.5 / 24;

// ---------- Surya Siddhanta (the printed book's method) ----------
const Y = 365 + 279457 / 1080000, M = 1577917828 / 57753336;           // sidereal year, month
const AY = 1577917828000 / (4320000000 - 387), AM = 1577917828 / (57753336 - 488203); // anomalistic
const CR = -1132959 - 1955880000 * Y, T0 = 739968;
const base = new Map([Y, M, AY, AM].map(p => [p, 360 * mod((T0 - CR) / p, 1)]));
const mean = (t, p) => base.get(p) + 360 * (t - T0) / p;
const eq = (a, s, c) => { const o = Math.sin(a * R); return Math.asin(o * (s - Math.abs(o) * c * s)) / R };
const ssSun = (t, shift) => mean(t, Y) - eq(mean(t, AY) - shift, 14 / 360, 1 / 42);
const ssMoon = t => mean(t, M) - eq(mean(t, AM), 32 / 360, 1 / 96);
const APSIS = 1.179;                       // fitted: extra solar apogee shift the book uses for tithi, yoga
const A0 = 6.02578, A1 = -0.49595;         // fitted: the moment the book counts ghatis from
const SR = [0.0321, 0.0192, -0.0438, -0.0166, 0.0171]; // fitted: book sunrise minus geometric sunrise, hours

// ---------- sunrise ----------
function sunGeo(J) {
  const n = J - 10957.5, g = (357.529 + .98560028 * n) * R, q = 280.459 + .98564736 * n;
  const lam = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * R, e = 23.44 * R;
  const ra = Math.atan2(Math.cos(e) * Math.sin(lam), Math.cos(lam)) / R;
  return { lam, dec: Math.asin(Math.sin(e) * Math.sin(lam)), eot: wrap(q - ra) / 15 };
}
function riseSet(D, pl, alt = -.833) {
  const noonGuess = D + .5 - pl.lon / 360, s = sunGeo(noonGuess);
  const c = (Math.sin(alt * R) - Math.sin(pl.lat * R) * Math.sin(s.dec)) / (Math.cos(pl.lat * R) * Math.cos(s.dec));
  const h = Math.acos(Math.max(-1, Math.min(1, c))) / R / 360, noon = noonGuess - s.eot / 24;
  return { rise: noon - h, set: noon + h, polar: Math.abs(c) > 1 };
}
const SRINGERI = { lat: 13.42, lon: 75.25 };
function bookRise(D) {
  const g = riseSet(D, SRINGERI, 0), l = sunGeo(D + .5 - SRINGERI.lon / 360).lam;
  const d = SR[0] + SR[1] * Math.cos(l) + SR[2] * Math.sin(l) + SR[3] * Math.cos(2 * l) + SR[4] * Math.sin(2 * l);
  return { rise: g.rise + d / 24, set: g.set, polar: false };
}
// J -> the book's own time scale. Interpolated between days so it never jumps.
const offCache = new Map();
function off(D) {
  if (!offCache.has(D)) {
    const L = mean(D + RD + .25, Y) * R, ghati0 = (A0 + A1 * Math.sin(L)) / 24;
    offCache.set(D, bookRise(D).rise - D - ghati0);
  }
  return offCache.get(D);
}
const ssT = J => { const x = J + IST - .27, D = Math.floor(x), f = x - D; return J + RD - (off(D) * (1 - f) + off(D + 1) * f) };
const book = {
  id: 'book',
  sun: J => mod(ssSun(ssT(J), 0), 360),
  moon: J => mod(ssMoon(ssT(J)), 360),
  ti: J => { const t = ssT(J); return mod(ssMoon(t) - ssSun(t, APSIS), 360) },
  yo: J => { const t = ssT(J); return mod(ssMoon(t) + ssSun(t, APSIS), 360) }
};

// ---------- Drik (modern astronomy, Lahiri ayanamsa) ----------
const AE = () => globalThis.Astronomy;
const time = J => AE().MakeTime(new Date(J * 864e5));
const cent = J => (J - 10957.5) / 36525;
const ayan = J => { const T = cent(J), om = (125.04 - 1934.136 * T) * R; return 23.8571 + 1.396971 * T + .000309 * T * T - .00478 * Math.sin(om) };
const dSun = J => AE().SunPosition(time(J)).elon, dMoon = J => AE().EclipticGeoMoon(time(J)).lon;
const drik = {
  id: 'drik',
  sun: J => mod(dSun(J) - ayan(J), 360), moon: J => mod(dMoon(J) - ayan(J), 360),
  ti: J => mod(dMoon(J) - dSun(J), 360), yo: J => mod(dMoon(J) + dSun(J) - 2 * ayan(J), 360)
};

// ---------- boundaries ----------
const RATE = { ti: 12.19, yo: 14.16, moon: 13.18, sun: .9856 };
function solve(m, f, target, J) { for (let i = 0; i < 12; i++) { const d = wrap(target - m[f](J)) / RATE[f]; J += d; if (Math.abs(d) < 2e-6) break } return J }
function span(m, f, step, J) {
  const v = m[f](J), k = Math.floor(v / step + 1e-9), n = Math.round(360 / step);
  return { i: mod(k, n), start: solve(m, f, k * step, J - (v - k * step) / RATE[f]), end: solve(m, f, (k + 1) * step, J + ((k + 1) * step - v) / RATE[f]) };
}
const limbs = { tithi: ['ti', 12], nak: ['moon', NAK], yoga: ['yo', NAK], karana: ['ti', 6], mrasi: ['moon', 30], srasi: ['sun', 30], snak: ['sun', NAK] };
const at = (m, limb, J) => span(m, ...limbs[limb], J);
function during(m, limb, a, b) { const o = []; let s = at(m, limb, a); o.push(s); while (s.end < b && o.length < 6) { s = at(m, limb, s.end + 1e-3); o.push(s) } return o }

function rs(m, pl, D) { return m.id === 'book' && pl.home ? bookRise(D) : riseSet(D, pl) }

// ---------- lunar month ----------
function month(m, J) {
  const v = m.ti(J), a = solve(m, 'ti', 0, J - v / RATE.ti), b = solve(m, 'ti', 0, J + (360 - v) / RATE.ti);
  const r0 = Math.floor(m.sun(a) / 30), r1 = Math.floor(m.sun(b) / 30);
  return { start: a, end: b, masa: (r0 + 1) % 12, adhika: r0 === r1, kshaya: mod(r1 - r0, 12) === 2 }; // kshaya: this month also carries the next month's name
}
function year(J, mo) { const d = new Date(J * 864e5), y = d.getUTCFullYear(), g = d.getUTCMonth(); const s = g < 6 && mo.masa >= 8 ? y - 79 : y - 78; return { shaka: s, sam: mod(s + 11, 60), kali: s + 3179, vikram: s + 135 } }

// ---------- visha and amrita ghatis, offsets in a 60-ghati nakshatra ----------
const VISHA = [50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 56, 24, 20, 10, 10, 18, 16, 24, 30];
const AMRITA = [42, 48, 54, 52, 38, 35, 54, 44, 56, 54, 44, 42, 45, 44, 38, 38, 34, 38, 44, 48, 44, 34, 34, 42, 40, 48, 54];
function nakWindows(m, tab, a, b) {
  return during(m, 'nak', a, b).map(s => { const L = s.end - s.start, x = s.start + L * tab[s.i] / 60; return [x, x + L * 4 / 60] }).filter(w => w[0] >= a && w[0] < b);
}

// ---------- one day ----------
const RAHU = [8, 2, 7, 5, 6, 4, 3], YAMA = [5, 4, 3, 2, 1, 7, 6], GULI = [7, 6, 5, 4, 3, 2, 1];
const vara = D => mod(D + 4, 7);
function day(m, pl, D) {
  const s = rs(m, pl, D), next = rs(m, pl, D + 1).rise, len = s.set - s.rise, w = vara(D);
  const part = n => [s.rise + len * (n - 1) / 8, s.rise + len * n / 8], mu = len / 15;
  const o = { D, ...s, next, vara: w };
  for (const l of ['tithi', 'nak', 'yoga', 'karana', 'mrasi']) o[l] = during(m, l, s.rise, next);
  o.month = month(m, s.rise); o.year = year(s.rise, o.month); o.sun = at(m, 'srasi', s.rise); o.snak = at(m, 'snak', s.rise);
  o.rahu = part(RAHU[w]); o.yama = part(YAMA[w]); o.guli = part(GULI[w]);
  o.abhijit = w === 3 ? null : [s.rise + 7 * mu, s.rise + 8 * mu];
  o.brahma = [s.rise - 96 / 1440, s.rise - 48 / 1440];
  o.visha = nakWindows(m, VISHA, s.rise, next); o.amrita = nakWindows(m, AMRITA, s.rise, next);
  return o;
}

// ---------- festivals: [english, kannada, masa 0-11, tithi 1-30, when it must prevail; two letters = book rule, Drik rule] ----------
const F = [
['Ugadi','ಯುಗಾದಿ',0,1,'u'],['Rama Navami','ಶ್ರೀರಾಮನವಮಿ',0,9,'m'],['Hanuman Jayanti (Chaitra)','ಹನುಮಜ್ಜಯಂತಿ',0,15,'u'],
['Akshaya Tritiya','ಅಕ್ಷಯ ತೃತೀಯಾ',1,3,'f'],['Shankara Jayanti','ಶ್ರೀ ಶಂಕರ ಜಯಂತಿ',1,5,'u'],['Narasimha Jayanti','ನರಸಿಂಹ ಜಯಂತಿ',1,14,'s'],['Buddha Purnima','ಬುದ್ಧ ಪೂರ್ಣಿಮಾ',1,15,'u'],
['Vata Savitri Purnima','ವಟಸಾವಿತ್ರೀ ವ್ರತ',2,15,'u'],['Guru Purnima','ಗುರು ಪೂರ್ಣಿಮಾ',3,15,'u'],['Bhimana Amavasya','ಭೀಮನ ಅಮಾವಾಸ್ಯೆ',3,30,'p'],
['Nagara Panchami','ನಾಗರ ಪಂಚಮಿ',4,5,'u'],['Varamahalakshmi Vrata','ವರಮಹಾಲಕ್ಷ್ಮೀ ವ್ರತ',4,15,'v'],['Shravana Purnima (Raksha Bandhan)','ಶ್ರಾವಣ ಪೂರ್ಣಿಮಾ',4,15,'u'],['Krishna Janmashtami','ಶ್ರೀಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ',4,23,'n'],
['Swarna Gauri Vrata','ಸ್ವರ್ಣಗೌರೀ ವ್ರತ',5,3,'u'],['Ganesha Chaturthi','ಗಣೇಶ ಚತುರ್ಥಿ',5,4,'m'],['Rishi Panchami','ಋಷಿ ಪಂಚಮಿ',5,5,'m'],['Ananta Chaturdashi','ಅನಂತ ಚತುರ್ದಶಿ',5,14,'u'],['Mahalaya Amavasya','ಮಹಾಲಯ ಅಮಾವಾಸ್ಯೆ',5,30,'a'],
['Navaratri begins','ನವರಾತ್ರಿ ಆರಂಭ',6,1,'u'],['Durgashtami','ದುರ್ಗಾಷ್ಟಮಿ',6,8,'u'],['Mahanavami, Ayudha Puja','ಮಹಾನವಮಿ, ಆಯುಧಪೂಜೆ',6,9,'ua'],['Vijayadashami','ವಿಜಯದಶಮಿ',6,10,'ua'],['Naraka Chaturdashi','ನರಕ ಚತುರ್ದಶಿ',6,29,'d'],['Deepavali Lakshmi Puja','ದೀಪಾವಳಿ ಲಕ್ಷ್ಮೀಪೂಜೆ',6,30,'p'],
['Bali Padyami','ಬಲಿಪಾಡ್ಯಮಿ',7,1,'a'],['Tulasi Puja','ತುಳಸೀ ಪೂಜೆ',7,12,'p'],['Kartika Purnima','ಕಾರ್ತಿಕ ಪೂರ್ಣಿಮಾ',7,15,'u'],
['Subrahmanya Shashthi','ಸುಬ್ರಹ್ಮಣ್ಯ ಷಷ್ಠಿ',8,6,'u'],['Gita Jayanti','ಗೀತಾ ಜಯಂತಿ',8,11,'u'],['Hanumad Vrata','ಹನುಮದ್ವ್ರತ',8,13,'u'],['Dattatreya Jayanti','ದತ್ತಾತ್ರೇಯ ಜಯಂತಿ',8,15,'up'],
['Vasanta Panchami','ವಸಂತ ಪಂಚಮಿ',10,5,'m'],['Ratha Saptami','ರಥ ಸಪ್ತಮಿ',10,7,'d'],['Maha Shivaratri','ಮಹಾ ಶಿವರಾತ್ರಿ',10,29,'n'],['Holi (Kamadahana)','ಹೋಳಿ ಹುಣ್ಣಿಮೆ',11,15,'p']];
// the part of the day a tithi must cover; the day it covers most of wins
const M1 = 1 / 1440, day5 = (d, a, b) => [d.rise + (d.set - d.rise) * a, d.rise + (d.set - d.rise) * b];
const WIN = { u: d => [d.rise, d.rise + 1e-6], d: d => [d.rise - 96 * M1, d.rise], f: d => day5(d, 0, .5), m: d => day5(d, .4, .6), a: d => day5(d, .6, .8), s: d => day5(d, .8, 1), p: d => [d.set, d.set + 144 * M1], n: d => { const x = (d.set + d.next) / 2; return [x - 24 * M1, x + 24 * M1] }, c: d => [d.set + .1, d.set + .1 + 1e-6] };
function festivals(m, pl, y) {
  const a = Date.UTC(y, 0, 1) / 864e5, b = Date.UTC(y + 1, 0, 1) / 864e5, out = [], memo = new Map();
  const dd = D => { if (!memo.has(D)) memo.set(D, { ...rs(m, pl, D), next: rs(m, pl, D + 1).rise }); return memo.get(D) };
  const put = (D, en, kn, kind, t) => { if (D >= a && D < b) out.push({ D, en, kn, kind, t }) };
  const dayOf = J => { let D = Math.floor(J + pl.lon / 360); return J < dd(D).rise ? D - 1 : D };
  let mo = month(m, a - 25);
  for (let g = 0; g < 16 && mo.start < b; g++, mo = month(m, mo.end + 3)) {
    const edge = [mo.start]; for (let k = 1; k < 30; k++) edge.push(solve(m, 'ti', 12 * k, mo.start + k * 12 / RATE.ti)); edge.push(mo.end);
    const udaya = ti => { const D = dayOf(edge[ti]); return dd(D).rise >= edge[ti - 1] ? D : dayOf(edge[ti - 1]) };
    const pick = (ti, r) => {
      const s = edge[ti - 1], e = edge[ti], D0 = Math.floor(s + pl.lon / 360) - 1; let best = null, top = 0;
      for (let D = D0; D < D0 + 4; D++) { const [x, y] = WIN[r](dd(D)), o = Math.min(e, y) - Math.max(s, x); if (o > top + M1 / 2 || (top === 0 && o > 0)) { top = o; best = D } }
      return best ?? udaya(ti);
    };
    if (!mo.adhika) for (const [en, kn, ma, ti, rr] of F) { const r = m.id === 'drik' ? rr.at(-1) : rr[0]; if (ma === mo.masa || (mo.kshaya && ma === (mo.masa + 1) % 12)) { let D = pick(ti, r === 'v' ? 'u' : r); if (r === 'v') do D--; while (vara(D) !== 5); put(D, en, kn, 'fest') } }
    for (const ti of [11, 26]) { const D = pick(ti, 'u'), s = Math.floor(m.sun(edge[ti - 1]) / 30); ti === 11 && s === 8 ? put(D, 'Vaikuntha Ekadashi', 'ವೈಕುಂಠ ಏಕಾದಶಿ', 'fest') : put(D, 'Ekadashi', 'ಏಕಾದಶಿ', 'vrata') }
    put(pick(13, 'p'), 'Pradosha', 'ಪ್ರದೋಷ', 'vrata'); put(pick(28, 'p'), 'Pradosha', 'ಪ್ರದೋಷ', 'vrata');
    put(pick(19, 'c'), 'Sankashta Chaturthi', 'ಸಂಕಷ್ಟ ಚತುರ್ಥಿ', 'vrata');
    put(pick(15, 'u'), 'Purnima', 'ಹುಣ್ಣಿಮೆ', 'vrata'); put(pick(30, 'u'), 'Amavasya', 'ಅಮಾವಾಸ್ಯೆ', 'vrata');
  }
  let s = at(m, 'srasi', a - 1);
  for (; s.end < b + 1; s = at(m, 'srasi', s.end + 1)) { const r = (s.i + 1) % 12; out.push({ D: null, sank: r, t: s.end, kind: r === 9 || r === 3 ? 'fest' : 'vrata' }) }
  return out;
}

// ---------- eclipses and grahas (always modern astronomy) ----------
function eclipses(J, pl, n = 3) {
  const A = AE(), ob = new A.Observer(pl.lat, pl.lon, 0), j = t => t.date.getTime() / 864e5, out = [];
  let e = A.SearchLunarEclipse(new Date(J * 864e5));
  for (let i = 0, c = 0; c < n && i < 30; i++, e = A.NextLunarEclipse(e.peak)) {
    if (e.kind === 'penumbral') continue; c++;
    const h = (e.sd_partial) / 1440, p = j(e.peak), up = [p - h, p, p + h].some(x => { const t = time(x), q = A.Equator('Moon', t, ob, true, true); return A.Horizon(t, ob, q.ra, q.dec, 'normal').altitude > 0 });
    out.push({ body: 'moon', kind: e.kind, a: p - h, p, b: p + h, up });
  }
  let s = A.SearchLocalSolarEclipse(new Date(J * 864e5), ob);
  for (let i = 0, c = 0; c < 2 && i < 12; i++, s = A.NextLocalSolarEclipse(s.peak.time, ob)) {
    if (s.peak.altitude <= 0 && s.partial_begin.altitude <= 0 && s.partial_end.altitude <= 0) continue; c++;
    out.push({ body: 'sun', kind: s.kind, a: j(s.partial_begin.time), p: j(s.peak.time), b: j(s.partial_end.time), ob: s.obscuration, up: true });
  }
  return out.sort((x, y) => x.p - y.p);
}
function grahas(J) {
  const A = AE(), t = time(J), ay = ayan(J), L = (b, q) => mod(A.Ecliptic(A.GeoVector(b, q, true)).elon - ayan(J), 360);
  const o = [mod(dSun(J) - ay, 360), mod(dMoon(J) - ay, 360)], retro = [false, false], t2 = time(J + 1);
  for (const b of ['Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']) { const x = L(b, t); o.push(x); retro.push(wrap(L(b, t2) - x) < 0) }
  const ra = mod(125.0445 - 1934.1363 * cent(J) - ay, 360); o.push(ra, mod(ra + 180, 360)); retro.push(true, true);
  return o.map((lon, i) => ({ lon, retro: retro[i] }));
}
return { F, book, drik, day, at, month, year, festivals, eclipses, grahas, vara, rs, mod };
})();
if (typeof module !== 'undefined') module.exports = P;

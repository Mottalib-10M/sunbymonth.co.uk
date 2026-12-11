import { definePage } from '../../lib/page-types';
import type { Helpers } from '../../lib/page-types';
// Easter Sunday 2027 = 28 March (Gregorian computus). School dates: councils read on 11 December 2026 (sources below).
const MAR = 3, APR = 4;
const both = (d: import('../../lib/engine/climate').Dest) => (d.tmax[MAR - 1] + d.tmax[APR - 1]) / 2;
const ranked = (h: Helpers) => [...h.C.DESTS].sort((a, b) => both(b) - both(a));
const shortHaul = (h: Helpers, n: number) => ranked(h).filter((d) => d.km_from_london <= h.C.SHORT_HAUL_KM).slice(0, n);
/** Rise of the daytime high from March to April, in whole degrees. */
const rise = (h: Helpers, id: string) => h.deg(h.C.high(h.D(id), APR) - h.C.high(h.D(id), MAR));
export default definePage({
  id: 'easter-2027', group: 'months', order: 13, slug: 'where-is-hot-at-easter-2027', nav: 'Where is hot at Easter 2027', card: 'Easter falls on 28 March 2027: the holiday straddles March and April, which favours the Canaries',
  title: 'Where Is Hot at Easter 2027: Late March and April Sun',
  description: 'Where is hot at Easter 2027, with Easter Sunday on 28 March: March and April highs, seas and wet days for 62 places side by side, and the school holiday dates.',
  h1: 'Where is hot at Easter 2027',
  intro: (h) => `Where is hot at Easter 2027, short haul: ${shortHaul(h, 4).map((d) => `${d.name}, ${h.deg(h.C.high(d, MAR))} in March and ${h.deg(h.C.high(d, APR))} in April`).join('; ')}. Easter Sunday is 28 March.`,
  tool: { mode: 'month', month: APR },
  resume: (h) => `Easter is early in 2027. Easter Sunday falls on 28 March, so Good Friday is 26 March and Easter Monday 29 March, against 5 April in 2026. Most councils in England have set the school Easter holiday from Friday 26 March to Friday 9 April 2027, which puts the first week in late March and the second in early April. A few, such as Leeds, keep their break in the first two full weeks of April whatever the date of Easter. That matters for the weather, because the Mediterranean warms quickly between the two months while the Atlantic islands barely move: Majorca goes from ${h.hi('majorca', MAR)} to ${h.hi('majorca', APR)} by day, Crete from ${h.hi('crete', MAR)} to ${h.hi('crete', APR)}, but Tenerife only from ${h.hi('tenerife', MAR)} to ${h.hi('tenerife', APR)}. For an early Easter, the Canaries, Marrakech and the Red Sea are the safe short-haul choices; the Mediterranean is better kept for a late April break.`,
  body: (h) => `
<h2>Easter 2027 dates: bank holidays and school holidays</h2>
<p>Easter Sunday 2027 is on 28 March. The bank holidays in England and Wales are Good Friday, 26 March, and Easter Monday, 29 March. School holidays are set by each council, and by academies and trust schools for themselves, so check the dates of your own school. Among the councils we read on 11 December 2026, ${h.src('term_kirklees', 'Kirklees')} and ${h.src('term_ealing', 'Ealing')} close schools from Friday 26 March to Friday 9 April 2027, back on Monday 12 April; ${h.src('term_leeds', 'Leeds')} keeps its break from Monday 5 April to Friday 16 April 2027. Your council's dates are listed through ${h.src('term_govuk', 'GOV.UK')}.</p>
<h2>Where is hot at Easter 2027: March and April side by side</h2>
${h.table(['Place', 'Country', 'March high', 'April high', 'Sea (March, April)', 'Wet days (March, April)', 'From London'], ranked(h).map((d) => [h.place(d), d.country, h.deg(h.C.high(d, MAR)), h.deg(h.C.high(d, APR)), d.sea ? `${h.deg(h.C.sea(d, MAR))}, ${h.deg(h.C.sea(d, APR))}` : 'inland', `${h.days(h.C.wet(d, MAR))}, ${h.days(h.C.wet(d, APR))}`, h.km(d.km_from_london)]), 'Monthly averages 1991 to 2020, sorted by the mean of the March and April highs, warmest first. A late-March week sits nearer the March figure, an early-April week nearer the April one. Distance is a straight line from Heathrow.')}
<h2>An early Easter favours the Atlantic islands</h2>
<p>In the Canaries the daytime high barely moves between March and April, ${h.hi('tenerife', MAR)} then ${h.hi('tenerife', APR)} in Tenerife and ${h.hi('lanzarote', MAR)} then ${h.hi('lanzarote', APR)} in Lanzarote, so a holiday that starts on 26 March gets almost the same weather as one in mid-April. Rain is rare in both months: ${h.wet('fuerteventura', MAR)} in March in Fuerteventura. The sea is the same story, ${h.sea('tenerife', MAR)} then ${h.sea('tenerife', APR)} off Tenerife. ${h.a('madeira', 'Madeira')} is a little cooler, ${h.hi('madeira', MAR)} in March.</p>
<p>Around the Mediterranean the gap is larger: ${rise(h, 'larnaca')} in Larnaca, ${rise(h, 'antalya')} in Antalya, ${rise(h, 'majorca')} in Majorca. In the last week of March, Cyprus averages ${h.hi('larnaca', MAR)} and Malaga ${h.hi('malaga', MAR)}, fine for sightseeing but cool by the pool, with seas still at ${h.sea('larnaca', MAR)} and ${h.sea('malaga', MAR)}. Families on the Leeds dates, in April, get the warmer half of the season.</p>
<h2>Further away for Easter 2027</h2>
<p>Inland, ${h.a('marrakech', 'Marrakech')} gives ${h.hi('marrakech', MAR)} in March and ${h.hi('marrakech', APR)} in April. On the Red Sea, ${h.a('hurghada', 'Hurghada')} climbs from ${h.hi('hurghada', MAR)} to ${h.hi('hurghada', APR)}, and ${h.a('dubai', 'Dubai')} from ${h.hi('dubai', MAR)} to ${h.hi('dubai', APR)}: late March is the more comfortable half there. Long haul, ${h.a('cancun', 'Cancun')} is in its dry season with ${h.wet('cancun', MAR)} of rain in March, and Thailand is hot and humid, ${h.hi('phuket', APR)} in ${h.a('phuket', 'Phuket')} in April. For one month at a time, see ${h.a('march', 'where is hot in March')} and ${h.a('april', 'where is hot in April')}.</p>`,
  faqs: (h) => [
    { q: 'When is Easter 2027?', a: 'Easter Sunday 2027 is on 28 March. Good Friday is 26 March and Easter Monday 29 March, both bank holidays in England and Wales. Many councils have set the school Easter holiday from 26 March to 9 April 2027, but some, such as Leeds, use 5 to 16 April: check with your school.' },
    { q: 'Where is hot at the end of March for Easter?', a: `Short haul, the Canary Islands: ${h.hi('tenerife', MAR)} by day in Tenerife and ${h.hi('lanzarote', MAR)} in Lanzarote in March, with little rain, and Marrakech at ${h.hi('marrakech', MAR)}. The Red Sea is warmer, ${h.hi('hurghada', MAR)} in Hurghada. Most of the Mediterranean is still below 20 °C by day.` },
    { q: 'Is Cyprus warm at Easter 2027?', a: `Pleasant rather than hot. Larnaca averages ${h.hi('larnaca', MAR)} by day in March and ${h.hi('larnaca', APR)} in April, with a sea of ${h.sea('larnaca', MAR)} to ${h.sea('larnaca', APR)}. With Easter on 28 March, the first week of the school holiday is closer to the March figure.` },
  ],
  related: ['march', 'april', 'tenerife', 'larnaca'],
  sources: ['ghcn', 'oisst', 'term_kirklees', 'term_ealing', 'term_leeds', 'term_govuk'],
});

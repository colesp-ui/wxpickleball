import "./globals.css";
import UpcomingActivities from "./UpcomingActivities";

const LOGO = "/Logo.png";

const games = [
  { date: "SEP 29", day: "TUE", year: "2026", time: "8:00 PM - 10:00 PM", title: "Open Play Evaluations", location: "Washington Park", players: "ALL" },
  { date: "OCT 6", day: "TUE", year: "2026", time: "8:00 PM - 10:00 PM", title: "Open Play Evaluations", location: "Washington Park", players: "ALL" },
  { date: "OCT 27", day: "TUE", year: "2026", time: "3:00 PM - 6:00 PM", title: "Official Tryouts", location: "Kaysville Picklr", players: "ALL" },
  { date: "OCT 27", day: "TUE", year: "2026", time: "7:00 PM - 10:00 PM", title: "Formal Offers Extended", location: "Text Msg", players: "ALL" },
  { date: "NOV 3", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #0", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "NOV 9", day: "MON", year: "2026", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "NOV 10", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #1", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "NOV 12", day: "THU", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #1 vs Alta", location: "Sports Mall Murray", players: "Varsity" },
  { date: "NOV 13", day: "FRI", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #1 vs Bonneville", location: "Kitchen Roy", players: "JV" },
  { date: "NOV 16", day: "MON", year: "2026", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "NOV 17", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #2", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "NOV 19", day: "THU", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #2 vs Skyline", location: "Sports Mall Murray", players: "Varsity" },
  { date: "NOV 20", day: "FRI", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #2 vs American Heritage SLC", location: "Kitchen Roy", players: "JV" },
  { date: "NOV 23", day: "MON", year: "2026", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "NOV 30", day: "MON", year: "2026", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "DEC 1", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #3", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "DEC 3", day: "THU", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #3 vs Bountiful", location: "Sports Mall Murray", players: "Varsity" },
  { date: "DEC 4", day: "FRI", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #3 vs Clearfield", location: "Kitchen Roy", players: "JV" },
  { date: "DEC 7", day: "MON", year: "2026", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "DEC 8", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #4", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "DEC 10", day: "THU", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #4 vs Viewmont", location: "Sports Mall Murray", players: "Varsity" },
  { date: "DEC 11", day: "FRI", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #4 vs Bountiful", location: "Kitchen Roy", players: "JV" },
  { date: "DEC 15", day: "TUE", year: "2026", time: "3:00 PM - 5:00 PM", title: "Practice #5", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "DEC 17", day: "THU", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #5 vs Brighton", location: "Sports Mall Murray", players: "Varsity" },
  { date: "DEC 18", day: "FRI", year: "2026", time: "4:00 PM - 5:30 PM", title: "Meet #5 vs West Field", location: "Kitchen Roy", players: "JV" },
  { date: "DEC 19", day: "SAT", year: "2026", time: "12:00 PM - 3:00 PM", title: "WX Snowman Slam Tournament", location: "Kaysville Kitchen", players: "ALL" },
  { date: "JAN 5", day: "TUE", year: "2027", time: "3:00 PM - 5:00 PM", title: "Practice #6", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "JAN 7", day: "THU", year: "2027", time: "4:00 PM - 5:30 PM", title: "Meet #6 vs Alta", location: "Sports Mall Murray", players: "Varsity" },
  { date: "JAN 8", day: "FRI", year: "2027", time: "4:00 PM - 5:30 PM", title: "Meet #6 vs Morgan", location: "Kitchen Roy", players: "JV" },
  { date: "JAN 11", day: "MON", year: "2027", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "JAN 12", day: "TUE", year: "2027", time: "3:00 PM - 5:00 PM", title: "Practice #7", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "JAN 14", day: "THU", year: "2027", time: "4:00 PM - 5:30 PM", title: "Meet #7 vs Skyline", location: "Sports Mall Murray", players: "Varsity" },
  { date: "JAN 15", day: "FRI", year: "2027", time: "4:00 PM - 5:30 PM", title: "Meet #7 vs Box Elder", location: "Kitchen Roy", players: "JV" },
  { date: "JAN 18", day: "MON", year: "2027", time: "3:45 PM - 5:30 PM", title: "Club Kings Court", location: "Choice Academy", players: "Club" },
  { date: "JAN 19", day: "TUE", year: "2027", time: "3:00 PM - 5:00 PM", title: "Practice #8", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "JAN 23", day: "SAT", year: "2027", time: "10:00 AM - 4:00 PM", title: "Regionals — Championship", location: "TBA", players: "Varsity" },
  { date: "JAN 23", day: "SAT", year: "2027", time: "10:00 AM - 4:00 PM", title: "Regionals — Championship", location: "TBA", players: "JV" },
  { date: "JAN 26", day: "TUE", year: "2027", time: "3:00 PM - 5:00 PM", title: "Practice #9", location: "Kaysville Picklr", players: "JV & Varsity" },
  { date: "JAN 29", day: "FRI", year: "2027", time: "TBA", title: "State Championships — Championship", location: "The Picklr, Lehi", players: "JV & Varsity" },
  { date: "JAN 30", day: "SAT", year: "2027", time: "TBA", title: "State Championships — Championship", location: "The Picklr, Lehi", players: "JV & Varsity" },
  { date: "FEB 4", day: "THU", year: "2027", time: "TBA", title: "Individual Championships — Championship", location: "TBA", players: "JV & Varsity" },
  { date: "FEB 9", day: "TUE", year: "2027", time: "6:00 PM - 7:30 PM", title: "Pickleball Banquet", location: "WX Commons", players: "ALL" },
];

const scheduleGroups = [
  { name: "VARSITY", className: "varsity", games: games.filter((g) => ["Varsity", "JV & Varsity", "ALL"].includes(g.players)) },
  { name: "JUNIOR VARSITY", className: "jv", games: games.filter((g) => ["JV", "JV & Varsity", "ALL"].includes(g.players)) },
  { name: "CLUB", className: "development", games: games.filter((g) => g.players === "Club" || g.players === "ALL") },
];

const coaches = [
  { name: "Paul", dupr: "4.5+", phone: "8017921100", displayPhone: "801-792-1100", image: "/IMG_6132.jpeg", bio: "Paul has been playing pickleball for 6 or 7 years, plays nearly every single day, and LOVES it. In his spare time, he has a wife and four kids and runs a wealth management firm." },
  { name: "Heather", dupr: "3.25", phone: "15052157447", displayPhone: "505-215-7447", image: "/IMG_2391.jpeg", bio: "Married to her husband of 25 years and mom of four. Heather loves Jesus and loves watching her kids play the sports they love. She works in the WXHS Teen Center and finds it very rewarding. A native Texan, she has lived in Utah for seven years." },
  { name: "Greg Wood", dupr: "4.25", image: "/greg-wood.jpeg", zoomPhoto: true, bio: "A lifelong tennis player, Greg fell in love with pickleball seven years ago. He brings a competitive spirit and a love for the game’s social side. His 4.0 highlights include gold in Clearfield mixed doubles and St. George PPA singles, plus silver finishes in Brigham City and at the St. George PPA event." },
  { name: "Jake Barlow", dupr: "4.5", image: "/jake-barlow-portrait.jpeg", photoClass: "coach-photo-jake", bio: "Jake is a dad of three smart, athletic kids and has played pickleball for eight years—though he jokes his game peaked five years ago. He knows the rules and is ready to lead the club team to a new level of “better’ness.” For Jake, a great competitive game makes a bad day disappear, and he hopes his players find that same joy." },
];

const FocusIcon = ({ type }) => {
  const common = { width: 42, height: 42, viewBox: "0 0 24 24", "aria-hidden": true };
  if (type === "development") return <svg {...common}><g fill="currentColor"><rect x="2" y="9" width="3" height="6" rx="1"/><rect x="5" y="7" width="3" height="10" rx="1"/><rect x="8" y="11" width="8" height="2" rx="1"/><rect x="16" y="7" width="3" height="10" rx="1"/><rect x="19" y="9" width="3" height="6" rx="1"/></g></svg>;
  if (type === "character") return <svg {...common}><g fill="currentColor"><circle cx="12" cy="7" r="3"/><circle cx="5.5" cy="9" r="2.2"/><circle cx="18.5" cy="9" r="2.2"/><path d="M6.5 20c.2-4.4 2.2-7 5.5-7s5.3 2.6 5.5 7H6.5Z"/><path d="M1.5 19c.1-3.2 1.6-5.2 4-5.2 1.1 0 2 .4 2.8 1.1-.8 1.2-1.3 2.6-1.4 4.1H1.5Z"/><path d="M22.5 19c-.1-3.2-1.6-5.2-4-5.2-1.1 0-2 .4-2.8 1.1.8 1.2 1.3 2.6 1.4 4.1h5.4Z"/></g></svg>;
  if (type === "competition") return <svg {...common}><g fill="currentColor"><path d="M7 3h10v3.7c0 3.7-2.1 6.4-5 6.4s-5-2.7-5-6.4V3Z"/><path d="M5.8 5H3v1.4c0 3.5 1.8 5.7 5 6.2V10C6.5 9.5 5.8 8.4 5.8 6.6V5Z"/><path d="M18.2 5H21v1.4c0 3.5-1.8 5.7-5 6.2V10c1.5-.5 2.2-1.6 2.2-3.4V5Z"/><rect x="10.8" y="12" width="2.4" height="5"/><rect x="8" y="17" width="8" height="2" rx="1"/><rect x="6.5" y="19" width="11" height="2" rx="1"/></g></svg>;
  return <svg {...common} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".8" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r=".8" fill="currentColor" stroke="none"/><path d="M8.5 14c.9 1.5 2.1 2.3 3.5 2.3s2.6-.8 3.5-2.3"/></svg>;
};

const opponentLogos = {
  "Alta": "Alta.png",
  "Skyline": "Skyline.png",
  "Bountiful": "Bountiful.png",
  "Viewmont": "Viewmont.png",
  "Brighton": "Brighton.png",
  "Bonneville": "Bonneville.png",
  "American Heritage SLC": "American%20Heritage.png",
  "Clearfield": "Clearfield.png",
  "West Field": "West%20Field.png",
  "Morgan": "Morgan.png",
  "Box Elder": "Box%20Elder.png"
};

function EventTitle({ title }) {
  const match = title.match(/^(Meet #\d+ vs )(.+)$/);
  if (!match) return title;
  const logo = opponentLogos[match[2]];
  if (!logo) return title;
  return <span className="opponent-event"><span>{title}</span><img className="opponent-logo" src={`https://www.uhsaa.org/Logos/portfolio150/${logo}`} alt={`${match[2]} school logo`} loading="lazy" width="34" height="34" /></span>;
}

function upcomingDateKey(event) {
  const month = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 }[String(event.date).split(" ")[0]];
  return month ? Number(event.year) * 10000 + month * 100 + Number(String(event.date).split(" ")[1]) : 0;
}

function todayInMountainTime() {
  const fields = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const x = Object.fromEntries(fields.map(part => [part.type, part.value]));
  return Number(x.year) * 10000 + Number(x.month) * 100 + Number(x.day);
}

function ScheduleTable({ group, today }) {
  return (
    <details className={`schedule-block ${group.className}`}>
      <summary className="schedule-team-title" style={{cursor:"pointer",listStyle:"none",display:"flex",alignItems:"center",justifyContent:"space-between",gap:20}}>
        <span>{group.name}</span>
        <span className="schedule-toggle" aria-hidden="true"><span className="toggle-label toggle-label-open">Collapse</span><span className="toggle-label toggle-label-closed">Expand</span><svg className="schedule-chevron" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      </summary>
      <div className="schedule-table-wrap"><table className="schedule-table"><thead><tr><th>Date</th><th>Time</th><th>Event</th><th>Location</th><th>Players</th></tr></thead><tbody>{group.games.filter((g) => upcomingDateKey(g) >= today).map((g, i) => <tr key={`${group.name}-${g.date}-${g.title}-${i}`}><td>{g.day.charAt(0)+g.day.slice(1).toLowerCase()} | {g.date.charAt(0)+g.date.slice(1).toLowerCase()}, {g.year}</td><td>{g.time}</td><td><EventTitle title={g.title} /></td><td>{g.location}</td><td><span className={`player-badge ${g.players === "ALL" ? "all" : g.players === "Club" ? "dev" : "team"}`}>{g.players}</span></td></tr>)}</tbody></table></div>
    </details>
  );
}

export const dynamic = "force-dynamic";

export default function Home() {
  const today = todayInMountainTime();
  const iconStyle={color:"#e51f35",marginBottom:18,display:"flex",alignItems:"center"};
  return <><style>{`.opponent-event{display:inline-flex;align-items:center;gap:9px;flex-wrap:wrap}.opponent-logo{width:34px;height:34px;object-fit:contain;vertical-align:middle;border-radius:4px}.schedule-team-title::-webkit-details-marker{display:none}.schedule-toggle{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:900;letter-spacing:.04em;text-transform:uppercase;color:#fff;flex-shrink:0}.schedule-chevron{transition:transform .2s ease}.schedule-block[open] .schedule-chevron{transform:rotate(180deg)}.schedule-block .toggle-label-open{display:none}.schedule-block .toggle-label-closed{display:inline}.schedule-block[open] .toggle-label-open{display:inline}.schedule-block[open] .toggle-label-closed{display:none}.desktop-nav{display:flex;align-items:center;gap:6px;margin-left:auto}.desktop-nav a{display:inline-flex;align-items:center;min-height:42px;padding:0 13px;border-radius:8px;color:#fff;font-size:12px;font-weight:900;letter-spacing:.055em;text-transform:uppercase;white-space:nowrap;transition:background .18s ease,color .18s ease}.desktop-nav a:hover{background:rgba(255,255,255,.09);color:#ff7180}.desktop-nav .fundraiser-link{background:#e51f35;color:#fff;margin-left:4px;padding-left:16px;padding-right:16px}.desktop-nav .fundraiser-link:hover{background:#c9182d;color:#fff}.site-menu{display:none;position:relative;margin-left:auto}.site-menu>summary{list-style:none;cursor:pointer;width:48px;height:48px;border:1px solid rgba(255,255,255,.28);border-radius:9px;display:grid;place-items:center;background:rgba(255,255,255,.06)}.site-menu>summary::-webkit-details-marker{display:none}.hamburger{width:22px;height:16px;display:flex;flex-direction:column;justify-content:space-between}.hamburger span{display:block;height:2px;background:#fff;border-radius:2px;transition:.2s ease}.site-menu[open] .hamburger span:nth-child(1){transform:translateY(7px) rotate(45deg)}.site-menu[open] .hamburger span:nth-child(2){opacity:0}.site-menu[open] .hamburger span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}.site-menu-panel{position:absolute;right:0;top:58px;min-width:250px;background:#071c31;border:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.3);overflow:hidden;padding:8px}.site-menu-panel a{display:flex;align-items:center;justify-content:space-between;min-height:50px;padding:0 15px;border-radius:8px;color:#fff;font-size:13px;font-weight:900;letter-spacing:.06em;text-transform:uppercase}.site-menu-panel a:hover{background:rgba(255,255,255,.08)}.coaches-section{background:#f4f7fa}.coaches-header-photo{display:block;width:100%;height:390px;object-fit:cover;object-position:center 42%;border-radius:18px;margin:30px 0 36px;box-shadow:0 16px 40px rgba(7,28,49,.14)}.coaches-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:0}.coach-card{background:#fff;border-radius:16px;padding:26px 28px 28px;border:1px solid #e1e7ed;border-top:5px solid #e51f35;box-shadow:0 12px 35px rgba(7,28,49,.07);overflow:hidden}.coach-photo{float:left;width:122px;height:150px;margin:0 20px 10px 0;object-fit:cover;object-position:center 25%;border-radius:12px}.coach-photo-frame{float:left;width:122px;height:150px;margin:0 20px 10px 0;overflow:hidden;border-radius:12px;position:relative}.coach-photo-frame .coach-photo{float:none;width:100%;height:100%;margin:0}.coach-photo-zoom .coach-photo{position:absolute;width:311%;height:auto;max-width:none;left:-116%;top:-92%;border-radius:0}.coach-photo-jake .coach-photo{position:absolute;width:170%;height:auto;max-width:none;left:-35%;top:-5%;border-radius:0}.coach-card h3{font-size:30px;margin:2px 0 8px}.coach-dupr{display:block;color:#e51f35;font-size:12px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px}.coach-text{display:inline-flex;align-items:center;gap:6px;color:#071c31;font-size:13px;font-weight:900;text-decoration:none;margin-bottom:12px}.coach-text:hover{color:#e51f35}.coach-text svg{width:16px;height:16px;flex:none}.coach-card p{color:#657487;line-height:1.65;margin:0;font-size:16px}.coach-card::after{content:"";display:block;clear:both}@media(max-width:980px){.desktop-nav a{padding:0 9px;font-size:11px}.brand-copy span{display:none}}@media(max-width:800px){.desktop-nav{display:none}.site-menu{display:block}.coaches-grid{grid-template-columns:1fr}.coach-photo-frame{width:145px;height:175px}.coaches-header-photo{height:320px}}@media(max-width:560px){.schedule-toggle{font-size:11px;gap:5px}.schedule-chevron{width:24px;height:24px}.site-menu-panel{position:fixed;right:14px;left:14px;top:76px;min-width:0}.site-menu>summary{width:44px;height:44px}.coach-card{padding:22px}.coach-photo-frame{width:108px;height:132px;margin:0 16px 8px 0;border-radius:10px}.coach-card h3{font-size:27px}.coach-text{font-size:12px}.coaches-header-photo{height:240px;border-radius:14px;margin:24px 0 28px}}`}</style><header className="topbar"><div className="container nav"><a className="brand" href="#home"><img className="brand-logo" src={LOGO} alt="WX Pickleball logo"/><div className="brand-copy"><strong>WX PICKLEBALL</strong><span>Woods Cross High School</span></div></a><nav className="desktop-nav" aria-label="Site navigation"><a href="#home">Home</a><a href="#team">Our Focus</a><a href="#coaches">Coaches</a><a href="#schedule">Schedule</a><a href="/results">Meet Results</a><a href="/rosters">Rosters</a><a href="/drills">DRILLS</a><a href="/kings-court">Kings Court</a><a href="#contact">Contact</a><a className="fundraiser-link" href="/tournament">Fundraiser</a></nav><details className="site-menu"><summary aria-label="Open site menu"><span className="hamburger" aria-hidden="true"><span></span><span></span><span></span></span></summary><nav className="site-menu-panel"><a href="#home">Home <span>→</span></a><a href="#team">Our Focus <span>→</span></a><a href="#coaches">Coaches Corner <span>→</span></a><a href="#schedule">Schedule <span>→</span></a><a href="/results">Meet Results <span>→</span></a><a href="/rosters">Rosters <span>→</span></a><a href="/drills">DRILLS <span>→</span></a><a href="/kings-court">Kings Court <span>→</span></a><a href="/tournament">Fundraiser <span>→</span></a><a href="#contact">Contact <span>→</span></a></nav></details></div></header><main><section className="wx-wow-hero" id="home"><img className="wx-wow-bg" src="/IMG_2759.jpg" alt="WX Pickleball team"/><div className="wx-wow-overlay"></div><div className="container wx-wow-content"><div className="wx-wow-copy"><div className="wx-wow-season">2026–2027 Season</div><h1 className="wx-wow-title">WX<span>Pickleball</span></h1><p className="wx-wow-school">Woods Cross High School</p><div className="wx-wow-actions"><a className="wx-wow-secondary" href="#schedule">View Schedule</a><a className="wx-wow-secondary" href="/results">Meet Results</a></div></div></div><img className="wx-wow-logo" src="/Logo.png" alt="WX Pickleball logo"/></section>{today <= 20261219 && <section className="snowman-section" id="snowman-slam" aria-labelledby="snowman-title"><style>{`
.snowman-section{padding:38px 0;background:#f1f5f9}
.snowman-card{display:grid;grid-template-columns:1.05fr 1fr;overflow:hidden;border-radius:20px;background:#071c31;color:#fff;border:1px solid #183c58;box-shadow:0 20px 50px rgba(7,28,49,.19)}
.snowman-photos{display:grid;grid-template-rows:auto auto;gap:5px;background:#e51f35;min-width:0;padding:5px}
.snowman-hero-photo{position:relative;min-height:270px;overflow:hidden;background:#102a42}
.snowman-hero-photo img{width:100%;height:100%;display:block;object-fit:cover;object-position:center 52%}
.snowman-photo-label{position:absolute;bottom:12px;left:12px;background:#071c31e8;color:#fff;font-size:12px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;padding:9px 12px;border-radius:5px}
.snowman-photo-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.snowman-photo-grid img{width:100%;height:135px;object-fit:cover;display:block;min-width:0}
.snowman-details{position:relative;padding:clamp(25px,4vw,50px);display:flex;flex-direction:column;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at top right,#174d67 0%,#071c31 64%)}
.snowman-details>*{position:relative;z-index:1}
.snowman-kicker{font-size:12px;letter-spacing:.15em;font-weight:900;color:#bde9ff;text-transform:uppercase;margin:0 0 12px}
.snowman-details h2{font-size:clamp(38px,5vw,66px);line-height:.92;margin:0 0 13px;color:white;font-weight:950;letter-spacing:-.045em;text-transform:uppercase}
.snowman-details h2 span{color:#bde9ff;display:block}
.snowman-meta{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 18px}
.snowman-meta span{font-size:14px;font-weight:800;color:#fff;border:1px solid #6e9bb6;border-radius:5px;padding:8px 10px}
.snowman-details p{font-size:16px;line-height:1.5;color:#e7f1f8;margin:0 0 12px}
.snowman-prize{border-left:4px solid #e51f35;padding:8px 13px;margin:3px 0 17px;background:#ffffff12}
.snowman-prize strong{font-size:23px;color:white;display:block}
.snowman-prize span{font-size:14px;color:#dcebf6}
.snowman-register{display:block;align-self:stretch;text-align:center;padding:16px 24px;background:#e51f35;border-radius:8px;color:#fff!important;font-size:17px;font-weight:900;letter-spacing:.04em;text-transform:uppercase;text-decoration:none;box-shadow:0 8px 22px #0004}
.snowman-register:hover{background:#bf172c}
.snowman-register:focus-visible{outline:3px solid white;outline-offset:4px}
.snowman-decoration{position:absolute!important;z-index:0!important;right:-25px;top:-50px;color:#bde9ff;opacity:.12;font-size:220px;line-height:1;pointer-events:none}
@media(max-width:800px){.snowman-card{grid-template-columns:1fr}.snowman-photos{grid-template-rows:auto auto}.snowman-hero-photo{min-height:0;aspect-ratio:16/9}.snowman-photo-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.snowman-photo-grid img{height:100px}.snowman-details{padding:28px}.snowman-details h2{font-size:clamp(40px,8vw,64px)}}
@media(max-width:480px){.snowman-section{padding:20px 0}.snowman-photo-grid img{height:76px}.snowman-details{padding:23px}.snowman-details h2{font-size:43px}}
`}</style><div className="container"><article className="snowman-card"><div className="snowman-photos"><div className="snowman-hero-photo"><img src="/snowman-slam/IMG_7388.webp" alt="Woods Cross pickleball players and coaches together at the courts"/><span className="snowman-photo-label">One team. One big holiday slam.</span></div><div className="snowman-photo-grid"><img src="/snowman-slam/IMG_7668.webp" alt="WX team celebrating under Christmas lights" loading="lazy"/><img src="/snowman-slam/IMG_7632.webp" alt="WX club pickleball team" loading="lazy"/><img src="/snowman-slam/IMG_7410.webp" alt="WX players and coaches at an indoor meet" loading="lazy"/><img src="/snowman-slam/IMG_7407.webp" alt="WX athlete playing pickleball at The Kitchen" loading="lazy"/></div></div><div className="snowman-details"><span className="snowman-decoration" aria-hidden="true">❄</span><div className="snowman-kicker">WX Pickleball • Holiday Tournament</div><h2 id="snowman-title">WX Snowman <span>Slam Tournament</span></h2><div className="snowman-meta"><span>Sat, Dec 19</span><span>12–3 PM</span><span>Kaysville Kitchen</span></div><p><strong>Club • JV • Varsity • Coaches</strong> — everyone is invited!</p><p>Choose a partner for Mixed, Boys or Girls doubles. No partner? Register solo and we'll assign you a partner and event.</p><div className="snowman-prize"><strong>Win a $200 Holbrook paddle!</strong><span>Raffles, more prizes, food, drinks and plenty of pickleball.</span></div><a className="snowman-register" href="https://forms.gle/PefJ8ZNwRbsVsqEs6" target="_blank" rel="noopener noreferrer">Register Now</a></div></article></div></section>}<UpcomingActivities games={games} /><section className="section" id="team"><div className="container"><div className="kicker">Our Goals</div><h2>Our Focus</h2><div className="grid grid-4 goals-grid" style={{marginTop:36}}><div className="card"><div style={iconStyle}><FocusIcon type="development"/></div><h3>Develop Skill</h3><p>Our goal is to help the athletes develop from wherever they are. We focus on fundamental game play, technical skills, and strategies to win.</p></div><div className="card"><div style={iconStyle}><FocusIcon type="character"/></div><h3>Develop Character</h3><p>Pickleball rewards positive thinking, self-confidence, and attitude. It’s also an extremely social sport. We feel these are wonderful life lessons.</p></div><div className="card"><div style={iconStyle}><FocusIcon type="competition"/></div><h3>Compete</h3><p>We want to compete at the highest levels in the state.</p></div><div className="card"><div style={iconStyle}><FocusIcon type="fun"/></div><h3>Have Fun</h3><p>“I’ll say this about WX pickleball, no other school is having as much fun out there as you guys are!”</p><p style={{marginTop:14,fontWeight:800}}>— American Heritage Head Coach</p></div></div></div></section><section className="photo-section" id="photos"><div className="container"><div className="photo-heading"><div className="kicker">WX Pickleball</div><h2>This is our team.</h2><p className="section-lead">Competition, teammates, tournaments, and the moments that make the program.</p></div><div className="photo-showcase"><figure className="photo-feature"><img src="/IMG_2759.jpg" alt="WX Pickleball full team at a tournament"/></figure><div className="photo-grid"><figure><img src="/IMG_2473.jpg" alt="WX Pickleball team on court"/></figure><figure><img src="/IMG_3092.jpg" alt="WX Pickleball players at The Picklr"/></figure><figure><img src="/IMG_3237.jpg" alt="WX Pickleball team at an indoor event"/></figure><figure><img src="/IMG_2976.jpg" alt="WX Pickleball players on the podium"/></figure></div></div></div></section><section className="section coaches-section" id="coaches"><div className="container"><div className="kicker">Meet the Coaches</div><h2>Coaches Corner</h2><p className="section-lead">The people helping our players develop, compete, and enjoy the game.</p><img className="coaches-header-photo" src="/IMG_2351.jpeg" alt="WX Pickleball coaching team"/><div className="coaches-grid">{coaches.map(coach=><article className="coach-card" key={coach.name}>{coach.image && <span className={`coach-photo-frame${coach.zoomPhoto ? " coach-photo-zoom" : coach.photoClass ? ` ${coach.photoClass}` : ""}`}><img className="coach-photo" src={coach.image} alt={`${coach.name}, WX Pickleball coach`}/></span>}<h3>{coach.name}</h3><div className="coach-dupr">EST. DUPR: {coach.dupr}</div>{coach.phone && <a className="coach-text" href={`sms:+${coach.phone}`} aria-label={`Text ${coach.name} at ${coach.displayPhone}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>Text {coach.displayPhone}</a>}<p>{coach.bio}</p></article>)}</div></div></section><section className="section" id="fundraiser"><div className="container"><div className="cta"><div><div className="kicker dark-kicker">August 22 • Hogan Park</div><h3>WX Fundraising Tournament</h3><p>Grab a partner, compete, and help support the Woods Cross High School Pickleball program.</p></div><a className="btn cta-btn" href="/tournament">Tournament Details</a></div></div></section><section className="section schedule-section" id="schedule"><div className="container"><h2 className="schedule-main-title">2026-2027 Schedule</h2><p style={{margin:"-4px 0 27px",fontWeight:800,color:"#e51f35"}}><a href="/results">See Meet Results →</a></p><div className="schedule-groups">{scheduleGroups.map(group=><ScheduleTable group={group} today={today} key={group.name}/>)}</div><div className="schedule-note"><strong>Schedules are subject to change.</strong> Check back regularly for updates. All times Mountain Time (MT).</div></div></section><section className="section" id="contact"><div className="container"><div className="cta"><div><div className="kicker dark-kicker">WX PICKLEBALL</div><h3>Ready to play or support the team?</h3><p>Registration, volunteer, sponsor, and contact links will live right here.</p></div></div></div></section></main><footer className="footer"><div className="container footer-inner"><span>© 2026 WX Pickleball • Woods Cross, Utah</span><span>Compete • Improve • Represent</span></div></footer></>;
}
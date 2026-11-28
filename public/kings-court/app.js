import {courts,empty,historyStats,orderedWaitlist,plan,record,start} from "./engine.mjs";

const $ = id => document.getElementById(id);
const key = "wx-kings-court-v1";
const getState = () => {
  try { return JSON.parse(localStorage.getItem(key)) || empty(); }
  catch { return empty(); }
};
let state = getState();
let candidate;
let checking = false;
let confirmed = new Set();
let view = "play";
let clockWasRunning = false;
let audio;
const names = ids => ids.map(id=>state.players.find(p=>p.id===id).name).join(" & ");
const escape = v => String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const message = text => $("message").textContent=text;
function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { message("This browser could not save the session. Keep this page open."); }
}
function update(stateNext) {
  state = stateNext;
  candidate = state.matches.length ? null : plan(state);
  save();
  render();
}
function clock() {
  const seconds = state.end ? Math.max(0,Math.ceil((state.end-Date.now())/1000)) : 600;
  const running = Boolean(state.end && seconds);
  const expired = Boolean(state.end && !seconds);
  if (clockWasRunning && expired && audio?.state === "running") {
    [660,880,660].forEach((frequency,i)=>{
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      const time = audio.currentTime+i*.24;
      tone.frequency.value = frequency;
      gain.gain.value = .15;
      tone.connect(gain).connect(audio.destination);
      tone.start(time);
      tone.stop(time+.18);
    });
  }
  clockWasRunning = running;
  $("clock").textContent = [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,"0")).join(":");
  const status = running ? "In play" : expired ? "Time! Enter scores." : "Ready to start";
  if ($("clock-state").textContent !== status) $("clock-state").textContent = status;
  $("clock").parentElement.classList.toggle("expired",expired);
}
function updateTie(court) {
  const draft = state.drafts[court];
  $("tie-"+court).hidden = !(draft.a !== "" && draft.b !== "" && Number(draft.a)===Number(draft.b));
}
function renderCourts() {
  const subtitles = ["Winner stays", "Winner moves to Kings", "Winner moves to Queens"];
  const colors = ["var(--red)","#0c2a47","#657487"];
  $("courts").innerHTML = courts.map((court,i)=>{
    const game = state.matches[i];
    const pending = candidate?.matches?.[i];
    const locked = checking && candidate?.selected.every(id=>confirmed.has(id));
    let body = "<small>Awaiting opening assignments</small>";
    if (state.winners.length) {
      body = '<small>Advancing teams are set. Check in the next players to fill the courts.</small>';
    }
    if (pending && locked) body = '<div class="match"><div class="side"><strong>'+escape(names(pending[0]))+'</strong></div><span class="vs">vs</span><div class="side"><strong>'+escape(names(pending[1]))+'</strong></div></div>';
    if (game) {
      const teams = game.map(ids=>escape(names(ids)));
      const score = (side,team) => '<div class="side"><strong>'+team+'</strong><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="9" placeholder="–" aria-label="'+escape(court+" score for "+names(game[side==="a"?0:1]))+'" data-score="'+i+side+'" value="'+escape(state.drafts[i][side])+'"></div>';
      body = '<div class="match">'+score("a",teams[0])+'<span class="vs">vs</span>'+score("b",teams[1])+'</div><label class="tie" id="tie-'+i+'" hidden>Tied at the buzzer. Who advances? <select data-tie="'+i+'"><option value="">Select team</option>'+teams.map((team,j)=>'<option value="'+j+'" '+(state.drafts[i].tie===String(j)?"selected":"")+'>'+team+'</option>').join("")+'</select></label>';
    }
    return '<article style="--accent:'+colors[i]+'"><div class="court-head"><h3>'+court+' Court</h3><small>'+subtitles[i]+'</small></div>'+body+'</article>';
  }).join("");
  state.matches.forEach((_,i)=>updateTie(i));
}
function renderQueue() {
  const waiting = state.queue.map(id=>state.players.find(p=>p.id===id));
  const {stats} = historyStats(state);
  const active = orderedWaitlist(state, stats).map(id=>stats[id]);
  const away = waiting.filter(p=>p.away);
  const next = candidate?.selected.length ? candidate.selected : active.slice(0,state.round?6:12).map(p=>p.id);
  $("count").textContent = active.length+" waiting";
  const row = (p,i) => {
    const upcoming = next.includes(p.id);
    const name = escape(p.name);
    const games = stats[p.id].w + stats[p.id].l;
    const action = (type,label) => '<button type="button" data-action="'+type+'" data-id="'+p.id+'" aria-label="'+escape(label+" "+p.name)+'">'+label+'</button>';
    return '<div class="queue-row '+(upcoming?"next":"")+'"><span class="pos">'+(p.away?"–":i+1)+'</span><b>'+name+'</b><span class="games-played">'+games+(games===1?' game':' games')+'</span>'+
      (checking&&upcoming ? '<label><input type="checkbox" data-check="'+p.id+'" '+(confirmed.has(p.id)?"checked":"")+' aria-label="Confirm '+name+' is present"> Here</label>' : '')+
      (upcoming && active.length>(state.round?6:12) ? action("bump","Bump") : '')+action("away",p.away?"Return":"Away")+'</div>';
  };
  $("queue").innerHTML = (active.length ? '<h3 class="queue-title">'+(state.round ? "Next up · 6 players" : "Opening call · 12 players")+'</h3><p class="hint queue-rule">Players two or more games behind can move up.</p>'+active.map(row).join("") : '<p class="hint">The waitlist is empty.</p>')+(away.length?'<h3 class="queue-title">Away</h3>'+away.map(row).join(""):"");
}
function renderResults() {
  const stats = Object.values(historyStats(state).stats);
  const played = p => p.w+p.l;
  const winRate = p => played(p) ? p.w/played(p) : -1;
  stats.sort((a,b)=>winRate(b)-winRate(a)||b.pd-a.pd||a.name.localeCompare(b.name));
  const percent = (n,p) => played(p)?(100*n/played(p)).toFixed(1)+"%":"—";
  $("record").textContent = state.history.length+" games scored";
  $("standings").innerHTML = stats.map((p,i)=>'<tr><td>'+(played(p)?i+1:"—")+'</td><td>'+escape(p.name)+'</td><td>'+percent(p.w,p)+'</td><td>'+percent(p.l,p)+'</td><td>'+(p.pd>0?"+":"")+p.pd+'</td><td>'+p.w+'</td><td>'+p.l+'</td><td>'+played(p)+'</td></tr>').join("") || '<tr><td colspan="8">Add players to begin tracking results.</td></tr>';
}
function renderControls() {
  if (state.matches.length) {
    $("controls").innerHTML = '<button class="primary" id="recordScores">Save scores & call next players</button><p class="hint">Enter the score on each court when play ends.</p>';
  } else if (!candidate.matches) {
    const needed = candidate.size-candidate.eligible.length;
    $("controls").innerHTML = '<p class="hint">'+needed+' more '+(needed===1?"player needed":"players needed")+' to fill all three courts.</p>';
  } else if (!checking) {
    $("controls").innerHTML = '<button class="primary" id="checkIn">Check in '+candidate.size+' players</button>';
  } else {
    const ready = candidate.selected.filter(id=>confirmed.has(id)).length;
    $("controls").innerHTML = '<button id="confirmAll">Confirm all present</button><button class="primary" id="startRound" '+(ready===candidate.size?"":"disabled")+'>Start round '+(state.round+1)+' · 10:00</button><p class="hint">'+ready+' of '+candidate.size+' confirmed'+(candidate.skip!==undefined?' · '+escape(names([candidate.eligible[6]]))+' moves up for fresh partnerships.':'')+'</p>';
  }
}
function render() {
  $("play").hidden = view !== "play";
  $("results").hidden = view !== "results";
  $("playTab").setAttribute("aria-pressed",view==="play");
  $("resultsTab").setAttribute("aria-pressed",view==="results");
  $("round").textContent = state.round ? "Round "+state.round : "Pre-game";
  $("subtitle").textContent = state.matches.length ? "Three courts in play. Stop at the buzzer." :
    state.round ? "Check attendance and start the next round." : "Add players to the waitlist to open all three courts.";
  renderCourts();
  renderQueue();
  renderControls();
  renderResults();
  clock();
}
$("add").addEventListener("submit",event=>{
  event.preventDefault();
  const added = [];
  const existing = new Set(state.players.map(p=>p.name.toLowerCase()));
  for (const entry of $("names").value.split(/[,\n]+/)) {
    const name = entry.trim().replace(/\s+/g," ");
    if (!name || existing.has(name.toLowerCase())) continue;
    existing.add(name.toLowerCase());
    added.push({name,id:crypto.randomUUID(),away:false});
  }
  if (!added.length) return message("Enter a new player name. Use a last initial for players with the same name.");
  $("names").value="";
  message(added.length+" "+(added.length===1?"player":"players")+" added to the waitlist.");
  update({...state,players:[...state.players,...added],queue:[...state.queue,...added.map(p=>p.id)]});
});
$("courts").addEventListener("input",event=>{
  const {score,tie}=event.target.dataset;
  if (score) {
    const court=Number(score[0]);
    state.drafts[court][score[1]]=event.target.value;
    state.drafts[court].tie="";
    $("tie-"+court).querySelector("select").value="";
    updateTie(court);
    save();
  }
  if (tie!==undefined) {
    state.drafts[Number(tie)].tie=event.target.value;
    save();
  }
});
$("queue").addEventListener("change",event=>{
  const id=event.target.dataset.check;
  if (!id) return;
  if (event.target.checked) confirmed.add(id);
  else confirmed.delete(id);
  renderControls();
  renderCourts();
});
$("queue").addEventListener("click",event=>{
  const {action,id}=event.target.dataset;
  if (!action) return;
  confirmed.delete(id);
  if (action==="away") {
    update({...state,players:state.players.map(p=>p.id===id?{...p,away:!p.away}:p)});
    return;
  }
  update({...state,bumped:{...state.bumped,[id]:state.round}});
  message(names([id])+" moves to the front of the following group.");
});
$("controls").addEventListener("click",event=>{
  switch(event.target.id) {
    case "recordScores":
      try {
        const scored=record(state);
        checking=true;
        confirmed.clear();
        message("Scores saved. Confirm the next players before starting the clock.");
        update(scored);
      } catch(error) { message(error.message); }
      break;
    case "checkIn":
      checking=true;
      message("");
      render();
      break;
    case "confirmAll":
      candidate.selected.forEach(id=>confirmed.add(id));
      render();
      break;
    case "startRound":
      if (!checking || !candidate?.matches || !candidate.selected.every(id=>confirmed.has(id))) return;
      if ("AudioContext" in window) {
        try { audio ||= new AudioContext(); audio.resume().catch(()=>{}); } catch {}
      }
      checking=false;
      confirmed.clear();
      message("");
      update(start(state,candidate,Date.now()));
      break;
  }
});
for (const [id,target] of [["playTab","play"],["resultsTab","results"]]) {
  $(id).addEventListener("click",()=>{view=target;render();});
}
$("reset").addEventListener("click",()=>{
  if (!window.confirm("Start a new session? This clears the current waitlist and results on this browser.")) return;
  checking=false;
  confirmed.clear();
  view="play";
  message("");
  update(empty());
});
candidate=state.matches.length?null:plan(state);
render();
setInterval(clock,250);

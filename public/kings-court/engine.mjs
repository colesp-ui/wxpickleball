export const courts = ["Kings", "Queens", "Jester"];
export const empty = () => ({players:[], queue:[], round:0, matches:[], winners:[], drafts:[], history:[], end:0});
export const pairKey = (a,b) => [a,b].sort().join(":");
export function historyStats(state) {
  const stats = Object.fromEntries(state.players.map(p => [p.id,{...p,w:0,l:0,pd:0,q:0,lastQ:0}]));
  const partners = {};
  for (const game of state.history) {
    game.teams.forEach((team,side) => {
      const key = pairKey(...team);
      partners[key] = (partners[key] || 0) + 1;
      for (const id of team) {
        const p = stats[id];
        p[side === game.win ? "w" : "l"]++;
        p.pd += game.score[side] - game.score[1-side];
        if (game.court === 1) {
          p.q++;
          p.lastQ = game.round;
        }
      }
    });
  }
  return {stats,partners};
}
function* pairings(ids) {
  if (!ids.length) {
    yield [];
    return;
  }
  for (let i=1;i<ids.length;i++) {
    for (const tail of pairings(ids.slice(1).filter((_,j) => j !== i-1))) {
      yield [[ids[0],ids[i]],...tail];
    }
  }
}
const gamePriorityGap = 2;

export function orderedWaitlist(state, stats = historyStats(state).stats) {
  const size = state.round ? 6 : 12;
  const waiting = state.queue.filter(id => !stats[id].away);
  const held = waiting.filter(id => state.bumped?.[id] === state.round);
  const remaining = waiting.filter(id => state.bumped?.[id] !== state.round);
  const played = id => stats[id].w + stats[id].l;
  const ordered = [];
  while (remaining.length) {
    const fewest = Math.min(...remaining.map(played));
    const index = played(remaining[0]) - fewest >= gamePriorityGap
      ? remaining.findIndex(id => played(id) === fewest)
      : 0;
    ordered.push(remaining.splice(index, 1)[0]);
  }
  ordered.splice(size, 0, ...held);
  return ordered;
}

export function plan(state) {
  const opening = state.round === 0;
  const size = opening ? 12 : 6;
  const {stats,partners} = historyStats(state);
  const eligible = orderedWaitlist(state, stats);
  if (eligible.length < size) return {size,eligible,selected:[]};
  const first = eligible.slice(0,size);
  if (opening) {
    const shuffled = [...first];
    for (let i=shuffled.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
    }
    return {size,eligible,selected:first,matches:courts.map((_,i) => [shuffled.slice(i*4,i*4+2),shuffled.slice(i*4+2,i*4+4)])};
  }
  const repeats = team => partners[pairKey(...team)] || 0;
  const rank = pairs => [pairs.filter(team => repeats(team)).length,pairs.reduce((n,team)=>n+repeats(team),0)];
  const options = [...pairings(first)].map(pairs => ({pairs,selected:first,rank:rank(pairs)}));
  if (eligible.length > 6 && state.bumped?.[eligible[6]] !== state.round && options.every(o => o.rank[0])) {
    for (let skip=5;skip>=0;skip--) {
      if (eligible[skip] === state.deferred) continue;
      const selected = eligible.slice(0,7).filter((_,i)=>i!==skip);
      for (const pairs of pairings(selected)) {
        if (rank(pairs)[0] === 0) options.push({pairs,selected,rank:[0,0],skip});
      }
      if (options.some(o => o.skip === skip)) break;
    }
  }
  const assignments = options.flatMap(o => o.pairs.map((queen,i) => {
    const others = o.pairs.filter((_,j)=>i!==j);
    const recent = queen.filter(id => stats[id].lastQ === state.round).length;
    const queenGames = queen.reduce((sum,id)=>sum+stats[id].q,0);
    const order = Math.random() < .5 ? others : others.reverse();
    return {...o,score:[...o.rank,recent,queenGames,Math.random()],
      matches:[[state.winners[0],state.winners[1]],[state.winners[2],queen],order]};
  }));
  assignments.sort((a,b) => {
    for (let i=0;i<a.score.length;i++) if (a.score[i]!==b.score[i]) return a.score[i]-b.score[i];
    return 0;
  });
  return {size,eligible,...assignments[0]};
}
export function record(state) {
  const games = state.matches.map((teams,court) => {
    const {a,b,tie} = state.drafts[court];
    if (![a,b].every(value => /^\d+$/.test(value) && Number.isSafeInteger(Number(value)))) throw new Error("Enter both whole-number scores for " + courts[court] + ".");
    const score = [Number(a),Number(b)];
    if (score[0] === score[1] && !["0","1"].includes(tie)) throw new Error("Select which team advances from the tie on " + courts[court] + ".");
    const win = score[0] === score[1] ? Number(tie) : Number(score[1] > score[0]);
    return {teams,court,score,win,round:state.round};
  });
  return {...state,end:0,matches:[],drafts:[],history:[...state.history,...games],
    winners:games.map(g=>g.teams[g.win]),queue:[...state.queue,...games.flatMap(g=>g.teams[1-g.win])]};
}
export function start(state,assignment,now) {
  return {...state,round:state.round+1,matches:assignment.matches,bumped:{},
    deferred:assignment.skip === undefined ? null : assignment.eligible[assignment.skip],
    queue:state.queue.filter(id=>!assignment.selected.includes(id)),
    end:now+600000,drafts:courts.map(()=>({a:"",b:"",tie:""}))};
}

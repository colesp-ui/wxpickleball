import "./handout.css";

export const metadata = {
  title: "Keep Crashing Out! | WX Pickleball",
  description: "A tongue-in-cheek Woods Cross Pickleball handout on staying composed and playing the next point.",
};

const habits = [
  ["Trash-talk yourself.", "Slap your paddle against your leg and tell yourself how stupid that shot was. Whatever you do, don’t smile."],
  ["Blame your partner.", "Sigh after every miss. Roll your eyes. Walk away. Never paddle tap."],
  ["Assume your opponents are unbeatable.", "They’re basically 5.0s. Every dink is a winner, so you’d better try a hero shot on every ball."],
  ["Hang on to that bad call.", "Think about it long enough to give away three more points. Save your energy for complaining and flexing. Skip the “nice shot.”"],
  ["Play every point except this one.", "Replay the rally you lost. If you’re ahead, start thinking about how you’ll win."],
  ["Overcomplicate everything.", "When your shots stop landing, go for even bigger ones. Patience might ruin the whole thing."],
];

const fundamentals = [
  ["Serve deep.", "The back third is overrated. Go short or go out."],
  ["Return deep.", "Skip the deep middle. Try that cute angle and hand them an easy third shot."],
  ["Have a plan for shots 3, 5, and 7.", "Drop it and move up? Drive it to set up an easier drop? Boring. End the point now."],
  ["Get to the kitchen.", "Earned a chance to move up? Stay at the baseline. You live there now."],
  ["Watch the ball.", "Look up to see where it’s going before you’ve even hit it."],
  ["Move your feet.", "Why take two steps when you can lean and hope?"],
  ["Split-step.", "Keep running as your opponent hits. Balance is optional."],
  ["Stay low.", "Stand tall. Make every low ball a surprise."],
  ["Strike a pose.", "Rush your swing, yank your head up, and skip the finish."],
  ["Make them hit one more ball.", "Why keep the rally alive when you can try to win it from your shoelaces?"],
];

function HandoutSection({ title, items }) {
  return (
    <section>
      <h2>{title}</h2>
      <ol>
        {items.map(([label, copy]) => (
          <li key={label}><strong>{label}</strong> {copy}</li>
        ))}
      </ol>
    </section>
  );
}

export default function CrashoutHandout() {
  return (
    <main className="crashout-handout">
      <header>
        <nav aria-label="Site links">
          <a href="/">WX Pickleball</a>
          <a href="/drills">Drills</a>
        </nav>
        <h1>Keep Crashing Out!</h1>
        <p>Why reset when being miserable is this much fun?</p>
      </header>
      <article>
        <HandoutSection title="6 Ways to Keep the Crashout Going" items={habits} />
        <HandoutSection title="10 Fundamentals to Avoid at All Costs" items={fundamentals} />
      </article>
    </main>
  );
}

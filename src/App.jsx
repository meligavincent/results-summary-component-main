import results from "../data.json";
import memoryIcon from "../assets/images/icon-memory.svg";
import reactionIcon from "../assets/images/icon-reaction.svg";
import verbalIcon from "../assets/images/icon-verbal.svg";
import visualIcon from "../assets/images/icon-visual.svg";

const iconByCategory = {
  Reaction: reactionIcon,
  Memory: memoryIcon,
  Verbal: verbalIcon,
  Visual: visualIcon,
};

const themeByCategory = {
  Reaction: "bg-light-red/5 text-light-red",
  Memory: "bg-orangey-yellow/5 text-orangey-yellow",
  Verbal: "bg-green-teal/5 text-green-teal",
  Visual: "bg-cobalt-blue/5 text-cobalt-blue",
};

function ResultPanel() {
  return (
    <section
      aria-labelledby="result-title"
      className="flex flex-col items-center rounded-b-[2rem] bg-gradient-to-b from-light-slate-blue to-light-royal-blue px-10 pb-10 pt-6 text-center text-white md:min-h-[32rem] md:rounded-[2rem] md:px-14 md:pb-14 md:pt-9"
    >
      <h1
        id="result-title"
        className="text-lg font-bold text-light-lavender md:text-2xl"
      >
        Your Result
      </h1>

      <div className="mt-6 flex size-[8.75rem] flex-col items-center justify-center rounded-full bg-gradient-to-b from-violet-blue to-persian-blue md:mt-8 md:size-[12.5rem]">
        <strong className="text-[3.5rem] font-extrabold leading-none md:text-7xl">
          76
        </strong>
        <span className="mt-2 font-bold text-light-lavender/60 md:text-lg">
          of 100
        </span>
      </div>

      <div className="mt-6 md:mt-7">
        <h2 className="text-2xl font-bold md:text-[2rem]">Great</h2>
        <p className="mx-auto mt-2 max-w-[17rem] leading-[1.3] text-light-lavender md:mt-3 md:text-lg">
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>
    </section>
  );
}

function SummaryPanel() {
  return (
    <section
      aria-labelledby="summary-title"
      className="px-8 pb-8 pt-6 md:min-h-[32rem] md:px-10 md:pb-11 md:pt-9"
    >
      <h2
        id="summary-title"
        className="text-lg font-bold text-dark-gray-blue md:text-2xl"
      >
        Summary
      </h2>

      <ul aria-label="Detailed test scores" className="mt-6 space-y-4 md:mt-7">
        {results.map(({ category, score, icon }) => (
          <li
            key={category}
            className={`flex h-14 items-center rounded-xl px-4 ${themeByCategory[category]}`}
          >
            <img
              src={iconByCategory[category] ?? icon}
              alt=""
              width="20"
              height="20"
            />
            <span className="ml-3 font-bold">{category}</span>
            <p
              className="ml-auto font-bold text-dark-gray-blue"
              aria-label={`${score} out of 100`}
            >
              {score}{" "}
              <span aria-hidden="true" className="ml-1 text-dark-gray-blue/50">
                / 100
              </span>
            </p>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-6 h-14 w-full rounded-full bg-dark-gray-blue text-lg font-bold text-white transition hover:bg-gradient-to-b hover:from-light-slate-blue hover:to-light-royal-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-slate-blue/30 active:scale-[0.99] md:mt-10"
      >
        Continue
      </button>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-white md:grid md:place-items-center md:bg-pale-blue md:p-6">
      <div className="mx-auto grid w-full max-w-[46rem] grid-cols-1 bg-white md:grid-cols-2 md:overflow-hidden md:rounded-[2rem] md:shadow-card">
        <ResultPanel />
        <SummaryPanel />
      </div>
    </main>
  );
}

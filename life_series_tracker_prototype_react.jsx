import { useState } from 'react';

export default function LiveSeriesTracker() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  const seasons = [
    { season: 1, month: 'May 2026', episodes: 14 },
    { season: 2, month: 'June 2026', episodes: 30 },
    { season: 3, month: 'July 2026', episodes: 31 },
    { season: 4, month: 'August 2026', episodes: 31 },
    { season: 5, month: 'September 2026', episodes: 30 },
    { season: 6, month: 'October 2026', episodes: 31 },
    { season: 7, month: 'November 2026', episodes: 30 },
    { season: 8, month: 'December 2026', episodes: 31 },
  ];

  const [currentSeason, setCurrentSeason] = useState(null);

  const [episodes, setEpisodes] = useState([]);

  const openSeason = (seasonIndex) => {
    if (seasonIndex !== 0) return;

    setCurrentSeason(seasonIndex);
    setSelectedEpisode(null);

    setEpisodes(
      Array.from(
        { length: seasons[seasonIndex].episodes },
        (_, i) => ({
          id: i + 1,
          rating: null,
          submitted: false,
          goals: JSON.parse(JSON.stringify(defaultGoals)),
        })
      )
    );
  };

  const defaultGoals = [
    {
      title: 'Walk 8k Steps',
      target: 8000,
      unit: 'steps',
      completed: 0,
      checked: false,
    },
    {
      title: 'Drink 4L Water',
      target: 4,
      unit: 'litres',
      completed: 0,
      checked: false,
    },
    {
      title: 'Gym Workout',
      target: 1,
      unit: 'session',
      completed: 0,
      checked: false,
    },
    {
      title: 'Read 20 Pages',
      target: 20,
      unit: 'pages',
      completed: 0,
      checked: false,
    },
    {
      title: 'Protein Intake',
      target: 125,
      unit: 'gm',
      completed: 0,
      checked: false,
    },
    {
      title: 'Work 6 Hours',
      target: 6,
      unit: 'hours',
      completed: 0,
      checked: false,
    },
    {
      title: 'Sleep',
      target: 6.5,
      unit: 'hours',
      completed: 0,
      checked: false,
    },
  ];

  const [goals, setGoals] = useState(defaultGoals);

  const calculatePoints = (completed, target, checked) => {
    if (checked) return 10;

    if (completed === '') return 0;

    const score = (completed / target) * 10;
    return Math.min(10, Number(score.toFixed(1)));
  };

  const average = (
    goals.reduce(
      (acc, goal) => acc + calculatePoints(goal.completed, goal.target, goal.checked),
      0
    ) / goals.length
  ).toFixed(1);

  const submitEpisode = () => {
    const updatedEpisodes = [...episodes];

    updatedEpisodes[selectedEpisode - 1] = {
      ...updatedEpisodes[selectedEpisode - 1],
      rating: Number(average),
      submitted: true,
      goals: JSON.parse(JSON.stringify(goals)),
    };

    setEpisodes(updatedEpisodes);
  };

  const updateGoal = (index, value) => {
    const updatedGoals = [...goals];
    updatedGoals[index].completed = value === '' ? '' : Number(value);
    updatedGoals[index].checked = false;
    setGoals(updatedGoals);
  };

  const toggleGoalComplete = (index) => {
    const updatedGoals = [...goals];
    updatedGoals[index].checked = !updatedGoals[index].checked;

    if (updatedGoals[index].checked) {
      updatedGoals[index].completed = updatedGoals[index].target;
    }

    setGoals(updatedGoals);
  };

  const getEpisodeColor = (rating) => {
    if (rating >= 9) {
      return 'bg-green-500/20 border-green-400 text-green-300';
    }

    if (rating >= 7) {
      return 'bg-orange-500/20 border-orange-400 text-orange-300';
    }

    if (rating === null) {
      return 'bg-zinc-900 border-zinc-700 text-zinc-300';
    }

    return 'bg-yellow-500/20 border-yellow-400 text-yellow-300';
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>

            <img
              src="/mnt/data/image.png"
              alt="Live Series Poster"
              className="w-40 md:w-52 rounded-2xl border border-zinc-800 shadow-2xl mb-5"
            />

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              Your Live Series
            </p>
            <h1 className="text-5xl font-bold mt-2">{currentSeason !== null
                ? `Season ${seasons[currentSeason].season} — ${seasons[currentSeason].month}`
                : 'Live Series Tracker'}</h1>
            <p className="text-zinc-400 mt-3 text-lg italic">
              “The Comeback Arc”
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-6 py-4 shadow-2xl">
            <p className="text-zinc-400 text-sm">Season Rating</p>
            <h2 className="text-4xl font-bold text-green-400">0.0 ⭐</h2>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Seasons</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {seasons.map((season, index) => {
              const released = index === 0;

              return (
                <button
                  key={season.season}
                  onClick={() => openSeason(index)}
                  className={`rounded-3xl border p-6 text-left transition ${
                    released
                      ? 'bg-zinc-900 border-zinc-700 hover:scale-105'
                      : 'bg-zinc-950 border-zinc-800 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                    Season {season.season}
                  </p>

                  <h3 className="text-3xl font-bold mt-3">
                    {season.month}
                  </h3>

                  {index === currentSeason && season.episodes <= 5 ? (
                    <p className="mt-4 text-zinc-400">
                      {season.episodes} Episodes
                    </p>
                  ) : (
                    <p className="mt-4 text-zinc-500 italic">
                      Episodes Coming Soon
                    </p>
                  )}

                  <div className="mt-6">
                    {released ? (
                      <span className="text-green-400 font-semibold">
                        Now Streaming
                      </span>
                    ) : (
                      <span className="text-yellow-400 font-semibold">
                        Yet To Release
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {currentSeason !== null && (
          <div>
            <h2 className="text-2xl font-semibold mb-4 mt-6">
              Season {currentSeason !== null ? seasons[currentSeason].season : ''} Episodes
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {episodes.map((episode) => {
                return (
                  <button
                    key={episode.id}
                    onClick={() => {
                      setSelectedEpisode(episode.id);

                      const savedGoals = episode.goals;

                      if (savedGoals) {
                        setGoals(savedGoals);
                      } else {
                        setGoals(JSON.parse(JSON.stringify(defaultGoals)));
                      }
                    }}
                    className={`rounded-2xl border p-4 text-left transition hover:scale-105 ${getEpisodeColor(
                      episode.rating
                    )}`}
                  >
                    <p className="text-sm opacity-80">Episode</p>
                    <h3 className="text-2xl font-bold">{episode.id}</h3>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm">Rating</span>
                      <span className="font-bold">
                        {episode.submitted
                          ? `${episode.rating}/10`
                          : '—'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selectedEpisode && (
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
          <div className="mt-8 bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 mb-8">
            <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs mb-2">
              Episode Recap
            </p>

            <p className="text-lg leading-relaxed text-zinc-300">
              Every legendary series starts with Episode 1. Small wins today become powerful character development tomorrow. Keep building consistency.
            </p>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs">
                Episode Dashboard
              </p>
              <h2 className="text-3xl font-bold mt-2">Episode {selectedEpisode}</h2>
            </div>

            <div className="text-right">
              <p className="text-zinc-500 text-sm">Episode Rating</p>
              <h3 className="text-5xl font-bold text-orange-400">
                {episodes[selectedEpisode - 1].submitted
                  ? `${episodes[selectedEpisode - 1].rating} ⭐`
                  : '—'}
              </h3>
            </div>
          </div>

          <div className="space-y-5">
            {goals.map((goal, index) => {
              const points = calculatePoints(goal.completed, goal.target, goal.checked);
              const completed = goal.checked;

              return (
                <div
                  key={index}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold">{goal.title}</h3>
                      <p className="text-zinc-400 mt-1">
                        Target: {goal.target} {goal.unit}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 flex-wrap">
                      <button
                        onClick={() => toggleGoalComplete(index)}
                        className={`h-10 w-10 rounded-xl flex items-center justify-center text-lg font-bold transition ${
                          completed
                            ? 'bg-green-500 text-black'
                            : 'bg-zinc-800 text-white hover:bg-zinc-700'
                        }`}
                      >
                        {completed ? '✓' : '○'}
                      </button>

                      <input
                        type="number"
                        value={goal.completed}
                        onChange={(e) => updateGoal(index, e.target.value)}
                        placeholder="Enter progress"
                        className="bg-black border border-zinc-700 rounded-xl px-4 py-2 min-w-[120px] text-center outline-none focus:border-green-400 transition"
                      />

                      <div className="bg-purple-500/20 border border-purple-400 text-purple-300 rounded-xl px-4 py-2 font-bold min-w-[90px] text-center">
                        {points}/10
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={submitEpisode}
              className="bg-green-500 hover:bg-green-400 transition text-black font-bold px-8 py-4 rounded-2xl text-lg shadow-2xl"
            >
              Submit Episode
            </button>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

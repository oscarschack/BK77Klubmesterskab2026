import React, { useState, useMemo } from 'react';
import { Clock, Users, Trophy, Search, Target, Swords, FastForward } from 'lucide-react';

// === TURNERINGSDATA ===
const matches = [
  // Single B - Pulje 1
  { time: '10:25', cat: 'Single B', pulje: 'P1', round: 'R1', p1: 'Alfred Jeppesen', p2: 'Laura Mørk Andersen' },
  { time: '10:50', cat: 'Single B', pulje: 'P1', round: 'R2', p1: 'Jacob Kjær Nielsen', p2: 'Alfred Jeppesen' },
  { time: '11:40', cat: 'Single B', pulje: 'P1', round: 'R3', p1: 'Jacob Kjær Nielsen', p2: 'Laura Mørk Andersen' },
  // Single B - Pulje 2
  { time: '10:00', cat: 'Single B', pulje: 'P2', round: 'R2', p1: 'Thomas Borre Jørgensen', p2: 'Jonathan Pabst Klemensen' },
  { time: '10:25', cat: 'Single B', pulje: 'P2', round: 'R3', p1: 'Thomas Borre Jørgensen', p2: 'Rune Heidtmann' },
  { time: '11:15', cat: 'Single B', pulje: 'P2', round: 'R1', p1: 'Jonathan Pabst Klemensen', p2: 'Rune Heidtmann' },
  // Single B - Pulje 3
  { time: '11:40', cat: 'Single B', pulje: 'P3', round: 'R3', p1: 'Robert Christiansen', p2: 'Jens Ullerup' },
  { time: '12:05', cat: 'Single B', pulje: 'P3', round: 'R1', p1: 'Emma Jensen', p2: 'Jens Ullerup' },
  { time: '12:55', cat: 'Single B', pulje: 'P3', round: 'R2', p1: 'Robert Christiansen', p2: 'Emma Jensen' },
  // Single B - Pulje 4
  { time: '10:00', cat: 'Single B', pulje: 'P4', round: 'R1', p1: 'Niclas Siewertsen', p2: 'Sasja Pedersen' },
  { time: '10:25', cat: 'Single B', pulje: 'P4', round: 'R1', p1: 'Rikke Kier', p2: 'Benjamin Reenberg' },
  { time: '11:15', cat: 'Single B', pulje: 'P4', round: 'R3', p1: 'Rikke Kier', p2: 'Sasja Pedersen' },
  { time: '11:40', cat: 'Single B', pulje: 'P4', round: 'R3', p1: 'Niclas Siewertsen', p2: 'Benjamin Reenberg' },
  { time: '12:30', cat: 'Single B', pulje: 'P4', round: 'R2', p1: 'Benjamin Reenberg', p2: 'Sasja Pedersen' },
  { time: '13:45', cat: 'Single B', pulje: 'P4', round: 'R2', p1: 'Niclas Siewertsen', p2: 'Rikke Kier' },
  // Single B - Pulje 5
  { time: '10:50', cat: 'Single B', pulje: 'P5', round: 'R2', p1: 'Oliver Deane', p2: 'Kasper Ploug Kristiansen' },
  { time: '12:05', cat: 'Single B', pulje: 'P5', round: 'R3', p1: 'Oliver Deane', p2: 'Jasmin Thies' },
  { time: '12:30', cat: 'Single B', pulje: 'P5', round: 'R1', p1: 'Kasper Ploug Kristiansen', p2: 'Jasmin Thies' },

  // Single A - Pulje 1
  { time: '10:25', cat: 'Single A', pulje: 'P1', round: 'R2', p1: 'Nicolai Severin Jensen', p2: 'Jesper Andersen' },
  { time: '11:15', cat: 'Single A', pulje: 'P1', round: 'R3', p1: 'Nicolai Severin Jensen', p2: 'Christoffer Brandenhoff' },
  { time: '12:30', cat: 'Single A', pulje: 'P1', round: 'R1', p1: 'Jesper Andersen', p2: 'Christoffer Brandenhoff' },
  // Single A - Pulje 2
  { time: '10:50', cat: 'Single A', pulje: 'P2', round: 'R3', p1: 'Andreas Hansen', p2: 'Andreas Skjøde' },
  { time: '11:15', cat: 'Single A', pulje: 'P2', round: 'R1', p1: 'Bertram Trampedach', p2: 'Andreas Skjøde' },
  { time: '12:05', cat: 'Single A', pulje: 'P2', round: 'R2', p1: 'Andreas Hansen', p2: 'Bertram Trampedach' },
  // Single A - Pulje 3
  { time: '10:50', cat: 'Single A', pulje: 'P3', round: 'R1', p1: 'King Yan', p2: 'Simon Platz Beck-Nielsen' },
  { time: '11:40', cat: 'Single A', pulje: 'P3', round: 'R2', p1: 'Benzhi Pan', p2: 'King Yan' },
  { time: '12:30', cat: 'Single A', pulje: 'P3', round: 'R3', p1: 'Benzhi Pan', p2: 'Simon Platz Beck-Nielsen' },
  // Single A - Pulje 4
  { time: '10:00', cat: 'Single A', pulje: 'P4', round: 'R2', p1: 'Victor Süberkrüb', p2: 'Joakim Slej-Hasselstrøm' },
  { time: '10:25', cat: 'Single A', pulje: 'P4', round: 'R1', p1: 'Oscar Schack Madsen', p2: 'Victor Süberkrüb' },
  { time: '11:15', cat: 'Single A', pulje: 'P4', round: 'R3', p1: 'Larsole Hansen', p2: 'Victor Süberkrüb' },
  { time: '11:40', cat: 'Single A', pulje: 'P4', round: 'R3', p1: 'Oscar Schack Madsen', p2: 'Joakim Slej-Hasselstrøm' },
  { time: '12:05', cat: 'Single A', pulje: 'P4', round: 'R2', p1: 'Larsole Hansen', p2: 'Oscar Schack Madsen' },
  { time: '12:55', cat: 'Single A', pulje: 'P4', round: 'R1', p1: 'Larsole Hansen', p2: 'Joakim Slej-Hasselstrøm' },
  // Single A - Pulje 5
  { time: '10:00', cat: 'Single A', pulje: 'P5', round: 'R1', p1: 'Asbjørn Simmelsgaard', p2: 'Jeff Kristensen' },
  { time: '10:50', cat: 'Single A', pulje: 'P5', round: 'R3', p1: 'Tobias Enslev', p2: 'Jeff Kristensen' },
  { time: '12:05', cat: 'Single A', pulje: 'P5', round: 'R2', p1: 'Tobias Enslev', p2: 'Asbjørn Simmelsgaard' },

  // Double - Pulje 1
  { time: '10:50', cat: 'Double', pulje: 'P1', round: 'R2', p1: 'Niclas Siewertsen / Asbjørn Simmelsgaard', p2: 'Jasmin Thies / Joakim Slej-Hasselstrøm' },
  { time: '12:55', cat: 'Double', pulje: 'P1', round: 'R3', p1: 'Niclas Siewertsen / Asbjørn Simmelsgaard', p2: 'Laura Mørk Andersen / Simon Platz Beck-Nielsen' },
  { time: '13:45', cat: 'Double', pulje: 'P1', round: 'R1', p1: 'Jasmin Thies / Joakim Slej-Hasselstrøm', p2: 'Laura Mørk Andersen / Simon Platz Beck-Nielsen' },
  // Double - Pulje 2
  { time: '12:55', cat: 'Double', pulje: 'P2', round: 'R1', p1: 'Jonathan Pabst Klemensen / Oscar Schack Madsen', p2: 'Jeff Kristensen / Rune Heidtmann' },
  { time: '13:20', cat: 'Double', pulje: 'P2', round: 'R3', p1: 'Christoffer Brandenhoff / Sasja Pedersen', p2: 'Jeff Kristensen / Rune Heidtmann' },
  { time: '14:10', cat: 'Double', pulje: 'P2', round: 'R2', p1: 'Christoffer Brandenhoff / Sasja Pedersen', p2: 'Jonathan Pabst Klemensen / Oscar Schack Madsen' },
  // Double - Pulje 3
  { time: '10:00', cat: 'Double', pulje: 'P3', round: 'R3', p1: 'Jacob Kjær Nielsen / King Yan', p2: 'Claudi Cramer / Nicolai Severin Jensen' },
  { time: '12:30', cat: 'Double', pulje: 'P3', round: 'R1', p1: 'Andreas Skjøde / Rikke Kier', p2: 'Claudi Cramer / Nicolai Severin Jensen' },
  { time: '13:20', cat: 'Double', pulje: 'P3', round: 'R2', p1: 'Jacob Kjær Nielsen / King Yan', p2: 'Andreas Skjøde / Rikke Kier' },
  // Double - Pulje 4
  { time: '10:00', cat: 'Double', pulje: 'P4', round: 'R2', p1: 'Bertram Trampedach / Oliver Deane', p2: 'Emma Jensen / Benzhi Pan' },
  { time: '11:15', cat: 'Double', pulje: 'P4', round: 'R1', p1: 'Emma Jensen / Benzhi Pan', p2: 'Jesper Andersen / Thomas Borre Jørgensen' },
  { time: '12:55', cat: 'Double', pulje: 'P4', round: 'R3', p1: 'Bertram Trampedach / Oliver Deane', p2: 'Jesper Andersen / Thomas Borre Jørgensen' },
  { time: '13:20', cat: 'Double', pulje: 'P4', round: 'R3', p1: 'Emma Jensen / Benzhi Pan', p2: 'Andreas Hansen / Kasper Ploug Kristiansen' },
  { time: '14:35', cat: 'Double', pulje: 'P4', round: 'R2', p1: 'Jesper Andersen / Thomas Borre Jørgensen', p2: 'Andreas Hansen / Kasper Ploug Kristiansen' },
  { time: '17:30', cat: 'Double', pulje: 'P4', round: 'R1', p1: 'Bertram Trampedach / Oliver Deane', p2: 'Andreas Hansen / Kasper Ploug Kristiansen' },
  // Double - Pulje 5
  { time: '10:25', cat: 'Double', pulje: 'P5', round: 'R3', p1: 'Robert Christiansen / Tobias Enslev', p2: 'Jens Ullerup / Larsole Hansen' },
  { time: '13:20', cat: 'Double', pulje: 'P5', round: 'R2', p1: 'Robert Christiansen / Tobias Enslev', p2: 'Benjamin Reenberg / Victor Süberkrüb' },
  { time: '14:10', cat: 'Double', pulje: 'P5', round: 'R1', p1: 'Benjamin Reenberg / Victor Süberkrüb', p2: 'Jens Ullerup / Larsole Hansen' },
];

// Cup-data — opdelt i ægte kampe og automatisk-videre (byes)
const cupMatches = {
  'Single B': {
    quarters: [
      { time: '15:25', match: 'Pulje 5 #1 vs Pulje 3 #1' },
    ],
    quarterByes: ['Pulje 1', 'Pulje 2', 'Pulje 4'],
    semis: [
      { time: '14:35', label: 'Semifinale 1', match: 'Vinder P1 vs Vinder P4' },
      { time: '15:50', label: 'Semifinale 2', match: 'Vinder P5/P3 vs Vinder P2' },
    ],
    final: { time: '16:40', match: 'Vinder semi 1 vs Vinder semi 2' },
  },
  'Single A': {
    quarters: [
      { time: '14:35', match: 'Pulje 5 #1 vs Pulje 3 #1' },
    ],
    quarterByes: ['Pulje 1', 'Pulje 2', 'Pulje 4'],
    semis: [
      { time: '15:50', label: 'Semifinale 1', match: 'Vinder P1 vs Vinder P4' },
      { time: '15:25', label: 'Semifinale 2', match: 'Vinder P5/P3 vs Vinder P2' },
    ],
    final: { time: '16:40', match: 'Vinder semi 1 vs Vinder semi 2' },
  },
  'Double': {
    quarters: [
      { time: '17:05', match: 'Pulje 5 #1 vs Pulje 3 #1' },
    ],
    quarterByes: ['Pulje 1', 'Pulje 2', 'Pulje 4'],
    semis: [
      { time: '17:55', label: 'Semifinale 1', match: 'Vinder P1 vs Vinder P4' },
      { time: '17:55', label: 'Semifinale 2', match: 'Vinder P5/P3 vs Vinder P2' },
    ],
    final: { time: '18:45', match: 'Vinder semi 1 vs Vinder semi 2' },
  },
};

const pulje = {
  'Single B': {
    P1: ['Jacob Kjær Nielsen', 'Alfred Jeppesen', 'Laura Mørk Andersen'],
    P2: ['Thomas Borre Jørgensen', 'Jonathan Pabst Klemensen', 'Rune Heidtmann'],
    P3: ['Robert Christiansen', 'Emma Jensen', 'Jens Ullerup'],
    P4: ['Niclas Siewertsen', 'Rikke Kier', 'Benjamin Reenberg', 'Sasja Pedersen'],
    P5: ['Oliver Deane', 'Kasper Ploug Kristiansen', 'Jasmin Thies'],
  },
  'Single A': {
    P1: ['Nicolai Severin Jensen', 'Jesper Andersen', 'Christoffer Brandenhoff'],
    P2: ['Andreas Hansen', 'Bertram Trampedach', 'Andreas Skjøde'],
    P3: ['Benzhi Pan', 'King Yan', 'Simon Platz Beck-Nielsen'],
    P4: ['Larsole Hansen', 'Oscar Schack Madsen', 'Victor Süberkrüb', 'Joakim Slej-Hasselstrøm'],
    P5: ['Tobias Enslev', 'Asbjørn Simmelsgaard', 'Jeff Kristensen'],
  },
  'Double': {
    P1: ['Niclas Siewertsen / Asbjørn Simmelsgaard', 'Jasmin Thies / Joakim Slej-Hasselstrøm', 'Laura Mørk Andersen / Simon Platz Beck-Nielsen'],
    P2: ['Christoffer Brandenhoff / Sasja Pedersen', 'Jonathan Pabst Klemensen / Oscar Schack Madsen', 'Jeff Kristensen / Rune Heidtmann'],
    P3: ['Jacob Kjær Nielsen / King Yan', 'Andreas Skjøde / Rikke Kier', 'Claudi Cramer / Nicolai Severin Jensen'],
    P4: ['Bertram Trampedach / Oliver Deane', 'Emma Jensen / Benzhi Pan', 'Jesper Andersen / Thomas Borre Jørgensen', 'Andreas Hansen / Kasper Ploug Kristiansen'],
    P5: ['Robert Christiansen / Tobias Enslev', 'Benjamin Reenberg / Victor Süberkrüb', 'Jens Ullerup / Larsole Hansen'],
  },
};

// Tre tydeligt forskellige farver — én blå (BK), én grøn, én orange
const catColors = {
  'Single B': { bg: 'bg-blue-50',    border: 'border-blue-300',    text: 'text-blue-800',     dot: 'bg-blue-600',     solid: 'bg-blue-700',     ring: 'ring-blue-200' },
  'Single A': { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800',  dot: 'bg-emerald-600',  solid: 'bg-emerald-700',  ring: 'ring-emerald-200' },
  'Double':   { bg: 'bg-orange-50',  border: 'border-orange-300',  text: 'text-orange-800',   dot: 'bg-orange-600',   solid: 'bg-orange-700',   ring: 'ring-orange-200' },
};

export default function TournamentApp() {
  const [view, setView] = useState('schedule');
  const [filterCat, setFilterCat] = useState('Alle');
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('Single B');

  // Saml puljekampe + cup-kampe til ét samlet program
  const allMatches = useMemo(() => {
    const pool = matches.map(m => ({ ...m, stage: 'pool' }));
    const cup = [];
    Object.entries(cupMatches).forEach(([cat, data]) => {
      data.quarters.forEach(q => {
        cup.push({ time: q.time, cat, stage: 'quarter', label: 'Kvartfinale', match: q.match });
      });
      data.semis.forEach(s => {
        cup.push({ time: s.time, cat, stage: 'semi', label: s.label, match: s.match });
      });
      cup.push({ time: data.final.time, cat, stage: 'final', label: 'Finale', match: data.final.match });
    });
    return [...pool, ...cup].sort((a, b) => a.time.localeCompare(b.time));
  }, []);

  const filtered = useMemo(() => {
    return allMatches.filter(m => {
      const matchesCat = filterCat === 'Alle' || m.cat === filterCat;
      const s = search.toLowerCase();
      const matchesSearch = !s || (m.p1 && m.p1.toLowerCase().includes(s)) || (m.p2 && m.p2.toLowerCase().includes(s));
      return matchesCat && matchesSearch;
    });
  }, [allMatches, filterCat, search]);

  const groupedByTime = useMemo(() => {
    const groups = {};
    filtered.forEach(m => {
      if (!groups[m.time]) groups[m.time] = [];
      groups[m.time].push(m);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const playerMatches = useMemo(() => {
    if (!search) return null;
    const s = search.toLowerCase();
    const found = matches.filter(m => m.p1.toLowerCase().includes(s) || m.p2.toLowerCase().includes(s));
    return found.sort((a, b) => a.time.localeCompare(b.time));
  }, [search]);

  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      {/* HEADER */}
      <header className="border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1.5 h-7 bg-blue-600 rounded-sm"></div>
            <span className="text-xs uppercase tracking-[0.35em] text-blue-700 font-semibold">Lørdag · 23-05-2026 · Bunkeren</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-none" style={{ fontFamily: "'Bebas Neue', 'Oswald', sans-serif", letterSpacing: '0.01em' }}>
            BATTLE OF THE BUNKER
          </h1>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-blue-600 text-xl">🔵</span>
            <p className="text-slate-600 text-sm sm:text-base">Klubmesterskaberne · BK77</p>
          </div>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {[
              { id: 'schedule', label: 'Program', icon: Clock },
              { id: 'puljer', label: 'Puljer', icon: Users },
              { id: 'cup', label: 'Slutspil', icon: Trophy },
              { id: 'find', label: 'Find din kamp', icon: Search },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`flex items-center gap-2 px-4 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all ${
                  view === id
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* PROGRAM */}
        {view === 'schedule' && (
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Alle', 'Single B', 'Single A', 'Double'].map(c => {
                const isActive = filterCat === c;
                const cc = c !== 'Alle' ? catColors[c] : null;
                return (
                  <button
                    key={c}
                    onClick={() => setFilterCat(c)}
                    className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                      isActive
                        ? (cc ? `${cc.solid} text-white border-transparent shadow-sm` : 'bg-slate-900 text-white border-slate-900 shadow-sm')
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="space-y-6">
              {groupedByTime.map(([time, items]) => (
                <div key={time}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-3xl font-black tabular-nums text-slate-900" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      {time}
                    </div>
                    <div className="flex-1 h-px bg-slate-200"></div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{items.length} kamp{items.length > 1 ? 'e' : ''}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {items.map((m, i) => {
                      const c = catColors[m.cat];
                      const isCup = m.stage !== 'pool';
                      const isFinal = m.stage === 'final';

                      if (isCup) {
                        // Cup-kamp (kvart/semi/finale) — distinkt look med ikon og stage-label
                        const StageIcon = isFinal ? Trophy : m.stage === 'semi' ? Swords : Target;
                        return (
                          <div
                            key={i}
                            className={`${isFinal ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border-amber-400' : c.bg + ' ' + c.border} border-2 border-dashed rounded-lg p-3 flex items-center gap-3 relative`}
                          >
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${isFinal ? 'bg-amber-200' : c.solid}`}>
                              <StageIcon className={isFinal ? 'text-amber-700' : 'text-white'} size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>{m.cat}</span>
                                <span className="text-xs text-slate-400">·</span>
                                <span className={`text-xs font-bold uppercase tracking-wider ${isFinal ? 'text-amber-700' : 'text-slate-700'}`}>
                                  {isFinal ? '🏆 ' : ''}{m.label}
                                </span>
                              </div>
                              <div className="text-sm text-slate-900 font-medium">{m.match}</div>
                            </div>
                          </div>
                        );
                      }

                      // Almindelig puljekamp
                      return (
                        <div key={i} className={`${c.bg} ${c.border} border rounded-lg p-3 flex items-center gap-3`}>
                          <div className={`w-1.5 h-12 ${c.solid} rounded-full flex-shrink-0`}></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-bold ${c.text} uppercase tracking-wider`}>{m.cat}</span>
                              <span className="text-xs text-slate-400">·</span>
                              <span className="text-xs text-slate-500">{m.pulje} · {m.round}</span>
                            </div>
                            <div className="text-sm">
                              <span className="text-slate-900">{m.p1}</span>
                              <span className="text-slate-400 mx-2">vs</span>
                              <span className="text-slate-900">{m.p2}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PULJER */}
        {view === 'puljer' && (
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Single B', 'Single A', 'Double'].map(c => (
                <button
                  key={c}
                  onClick={() => setActiveCat(c)}
                  className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                    activeCat === c
                      ? `${catColors[c].solid} text-white border-transparent shadow-sm`
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(pulje[activeCat]).map(([puljeName, players]) => {
                const c = catColors[activeCat];
                const puljeMatches = matches.filter(m => m.cat === activeCat && m.pulje === puljeName).sort((a,b) => a.time.localeCompare(b.time));
                return (
                  <div key={puljeName} className={`${c.bg} ${c.border} border rounded-xl p-5`}>
                    <div className="flex items-baseline justify-between mb-4">
                      <h3 className={`text-2xl font-black ${c.text}`} style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        Pulje {puljeName.slice(1)}
                      </h3>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">{players.length} {activeCat === 'Double' ? 'par' : 'spillere'}</span>
                    </div>
                    <div className="space-y-1.5 mb-4 pb-4 border-b border-slate-200">
                      {players.map((p, i) => (
                        <div key={i} className="text-sm text-slate-800 flex items-center gap-2">
                          <span className={`w-1 h-1 rounded-full ${c.dot}`}></span>
                          {p}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      {puljeMatches.map((m, i) => (
                        <div key={i} className="text-xs flex items-center gap-2">
                          <span className="font-mono text-slate-900 font-semibold tabular-nums">{m.time}</span>
                          <span className="text-slate-500">{m.round}</span>
                          <span className="text-slate-700 truncate">{m.p1.split(' / ')[0]} vs {m.p2.split(' / ')[0]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CUP */}
        {view === 'cup' && (() => {
          const c = catColors[activeCat];
          const data = cupMatches[activeCat];
          return (
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Single B', 'Single A', 'Double'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                      activeCat === cat
                        ? `${catColors[cat].solid} text-white border-transparent shadow-sm`
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-8">
                {/* KVARTFINALER */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Target className={c.text} size={20} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-slate-900" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      Kvartfinaler
                    </h3>
                    <div className="flex-1 h-px bg-slate-200"></div>
                  </div>

                  {/* Bye-strip */}
                  {data.quarterByes.length > 0 && (
                    <div className={`${c.bg} ${c.border} border rounded-lg px-4 py-3 mb-3 flex items-center gap-3`}>
                      <FastForward className={c.text} size={16} />
                      <div className="text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">Vinderne af {data.quarterByes.join(', ')}</span>
                        <span className="text-slate-500"> går automatisk videre til semifinalen</span>
                      </div>
                    </div>
                  )}

                  {/* Ægte kvartfinaler */}
                  {data.quarters.length > 0 ? (
                    <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
                      {data.quarters.map((m, i) => (
                        <div key={i} className={`${c.bg} ${c.border} border rounded-lg p-4`}>
                          <div className="flex items-center justify-between mb-2">
                            <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>Kvartfinale</span>
                            <span className="text-sm font-mono tabular-nums text-slate-700 font-semibold">{m.time}</span>
                          </div>
                          <div className="text-sm text-slate-900 font-medium">{m.match}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-slate-500 italic">Ingen kvartfinaler skal spilles</div>
                  )}
                </div>

                {/* SEMIFINALER */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Swords className={c.text} size={20} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-slate-900" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      Semifinaler
                    </h3>
                    <div className="flex-1 h-px bg-slate-200"></div>
                  </div>
                  <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
                    {data.semis.map((m, i) => (
                      <div key={i} className={`${c.bg} ${c.border} border rounded-lg p-4`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs font-bold uppercase tracking-wider ${c.text}`}>{m.label}</span>
                          <span className="text-sm font-mono tabular-nums text-slate-700 font-semibold">{m.time}</span>
                        </div>
                        <div className="text-sm text-slate-900 font-medium">{m.match}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FINALE */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Trophy className="text-amber-500" size={20} />
                    <h3 className="text-xl font-black uppercase tracking-wider text-slate-900" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      Finale
                    </h3>
                    <div className="flex-1 h-px bg-slate-200"></div>
                  </div>
                  <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border-2 border-amber-300 rounded-lg p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-700">🏆 Finale</span>
                      <span className="text-sm font-mono tabular-nums text-slate-900 font-bold">{data.final.time}</span>
                    </div>
                    <div className="text-base text-slate-900 font-semibold">{data.final.match}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* FIND DIN KAMP */}
        {view === 'find' && (
          <div>
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Søg spillernavn..."
                  className="w-full bg-white border border-slate-300 rounded-lg pl-12 pr-4 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Skriv et navn for at se alle kampe — fx "Oscar" eller "Rikke"</p>
            </div>

            {!search && (
              <div className="text-center py-16 text-slate-400">
                <Search size={48} className="mx-auto mb-4 opacity-40" />
                <p>Søg efter en spiller for at se deres kampprogram</p>
              </div>
            )}

            {search && playerMatches && playerMatches.length === 0 && (
              <div className="text-center py-16 text-slate-500">
                Ingen kampe fundet for "{search}"
              </div>
            )}

            {search && playerMatches && playerMatches.length > 0 && (
              <div>
                <div className="text-sm text-slate-600 mb-4">
                  Fandt <span className="text-slate-900 font-bold">{playerMatches.length}</span> kamp{playerMatches.length > 1 ? 'e' : ''}
                </div>
                <div className="space-y-2">
                  {playerMatches.map((m, i) => {
                    const c = catColors[m.cat];
                    return (
                      <div key={i} className={`${c.bg} ${c.border} border rounded-lg p-4 flex items-center gap-4`}>
                        <div className="text-2xl font-black text-slate-900 tabular-nums w-20" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                          {m.time}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-bold ${c.text} uppercase tracking-wider`}>{m.cat}</span>
                            <span className="text-xs text-slate-400">·</span>
                            <span className="text-xs text-slate-500">{m.pulje} · {m.round}</span>
                          </div>
                          <div className="text-sm text-slate-900">
                            {m.p1} <span className="text-slate-400">vs</span> {m.p2}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-xs text-slate-500 text-center">
          BK77 · Klubmesterskaberne · Battle of the Bunker · 23. maj 2026 · 🔵💙
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;900&display=swap');
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

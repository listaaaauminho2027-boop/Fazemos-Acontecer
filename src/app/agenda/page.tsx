import siteContent from '@/data/siteContent.json';
import { Calendar, Clock, MapPin, CheckCircle2 } from 'lucide-react';

interface AgendaActivity {
  time: string;
  title: string;
  location: string;
}

interface AgendaDay {
  id: string;
  dayLabel: string;
  date: string;
  weekday: string;
  dayNumber: number;
  isHighlight?: boolean;
  items: AgendaActivity[];
}

const DECEMBER_DAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const HIGHLIGHTED_DATES = [2, 3, 4, 7];

export default function AgendaPage() {
  const days = siteContent.agenda as AgendaDay[];

  return (
    <div className="min-h-screen bg-[#06112E]">
      {/* Cabeçalho com Mini-Calendário de Dezembro */}
      <section className="relative bg-gradient-to-br from-[#06112E] via-[#081B46] to-[#0B2868] text-white py-16 lg:py-24 overflow-hidden border-b border-[#EAF2FF]/12">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2478FF]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#155CEB]/20 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#155CEB]/25 text-[#EAF2FF] font-extrabold text-xs uppercase tracking-wider mb-5 border border-[#2478FF]/40">
                <Calendar className="w-4 h-4 text-[#2478FF]" />
                <span>Dezembro 2026 • Campanha Oficial</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                Calendário da Campanha
              </h1>

              <p className="text-[#EAF2FF]/85 mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed font-medium">
                Acompanha o roteiro da Lista A pelos campi, cantinas, residências universitárias, núcleos e grupos culturais da Universidade do Minho.
              </p>
            </div>

            {/* Widget Mini-Calendário Dezembro (inspirado no cartaz oficial) */}
            <div className="lg:col-span-5">
              <div className="card-immersive rounded-3xl p-6 sm:p-7 border border-[#2478FF]/35 bg-[#081B46]/80 backdrop-blur-md">
                <div className="text-center mb-4">
                  <span className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#EAF2FF]">
                    Dezembro 2026
                  </span>
                </div>

                {/* Dias da semana */}
                <div className="grid grid-cols-7 text-center py-2 px-3 rounded-full bg-[#EAF2FF] text-[#06112E] font-extrabold text-xs mb-4">
                  <span>D</span>
                  <span>S</span>
                  <span>T</span>
                  <span>Q</span>
                  <span>Q</span>
                  <span>S</span>
                  <span>S</span>
                </div>

                {/* Grelha 1 a 12 de dezembro (1 dez = terça-feira -> 2 espaços vazios antes) */}
                <div className="grid grid-cols-7 gap-y-3 text-center text-sm font-bold">
                  <span />
                  <span />
                  {DECEMBER_DAYS.map((day) => {
                    const isCampaign = HIGHLIGHTED_DATES.includes(day);
                    const isElection = day === 9;
                    return (
                      <div key={day} className="flex items-center justify-center">
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                            isCampaign
                              ? 'border-2 border-white bg-[#155CEB] text-white font-extrabold shadow-lg shadow-[#2478FF]/40'
                              : isElection
                              ? 'border border-[#2478FF] bg-[#2478FF]/25 text-white font-extrabold'
                              : 'text-[#EAF2FF]/65'
                          }`}
                        >
                          {day}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-[#EAF2FF]/12 flex items-center justify-center gap-6 text-xs font-bold text-[#EAF2FF]/80">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#155CEB] border border-white" />
                    Dias de Campanha (2, 3, 4 e 7)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#2478FF]/30 border border-[#2478FF]" />
                    Eleições (9)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cartões por Dia de Campanha */}
      <section className="py-16 lg:py-20 bg-mesh-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {days.map((day) => (
            <article
              key={day.id}
              className={`rounded-3xl p-6 sm:p-8 transition-all ${
                day.isHighlight
                  ? 'bg-gradient-to-r from-[#155CEB] to-[#2478FF] text-white shadow-2xl shadow-[#155CEB]/35 border border-white/25'
                  : 'card-immersive'
              }`}
            >
              {/* Cabeçalho do Dia */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 font-extrabold ${
                      day.isHighlight
                        ? 'bg-white text-[#06112E]'
                        : 'bg-[#155CEB]/30 border border-[#2478FF]/50 text-white'
                    }`}
                  >
                    <span className="text-xl leading-none">{day.dayNumber}</span>
                    <span className="text-[10px] uppercase tracking-wider mt-0.5 opacity-80">
                      DEZ
                    </span>
                  </div>

                  <div>
                    <span
                      className={`inline-block text-xs font-extrabold uppercase tracking-wider mb-1 ${
                        day.isHighlight ? 'text-white/90' : 'text-[#2478FF]'
                      }`}
                    >
                      {day.dayLabel} • {day.weekday}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {day.date}
                    </h2>
                  </div>
                </div>

                {day.isHighlight && (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-xs font-extrabold uppercase tracking-wider self-start sm:self-center">
                    <CheckCircle2 className="w-4 h-4" />
                    Votação Oficial
                  </span>
                )}
              </div>

              {/* Lista de Atividades e Horários */}
              <div className="mt-6 space-y-3.5">
                {day.items.map((activity, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 p-4 rounded-2xl ${
                      day.isHighlight
                        ? 'bg-white/15 border border-white/20'
                        : 'bg-[#06112E]/70 border border-[#EAF2FF]/10 hover:border-[#2478FF]/40 transition-colors'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`inline-flex items-center justify-center gap-1.5 min-w-[4.5rem] px-3 py-1.5 rounded-xl text-sm font-extrabold tracking-wide ${
                          day.isHighlight
                            ? 'bg-white text-[#06112E]'
                            : 'bg-[#155CEB] text-white'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {activity.time}
                      </span>

                      <span className="text-base sm:text-lg font-bold text-white">
                        {activity.title}
                      </span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-bold pl-22 sm:pl-0 ${
                        day.isHighlight ? 'text-white/90' : 'text-[#EAF2FF]/75'
                      }`}
                    >
                      <MapPin className="w-4 h-4 text-[#2478FF] shrink-0" />
                      <span>{activity.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

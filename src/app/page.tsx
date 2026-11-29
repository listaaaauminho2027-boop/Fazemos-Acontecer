import Link from 'next/link';
import siteContent from '@/data/siteContent.json';
import {
  ArrowRight,
  Users,
  Calendar,
  Vote,
  MessageSquarePlus,
  Image as ImageIcon,
  Instagram,
  Newspaper,
  Sparkles,
} from 'lucide-react';

export default function Home() {
  const { home, agenda } = siteContent;
  const highlightedDays = agenda.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#06112E] text-white">
      {/* Secção Hero */}
      <section className="relative bg-gradient-to-br from-[#06112E] via-[#081B46] to-[#0B2868] py-16 lg:py-24 overflow-hidden border-b border-[#EAF2FF]/12">
        <div className="absolute -top-28 -right-28 w-[28rem] h-[28rem] rounded-full bg-[#2478FF]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#155CEB]/20 blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Texto e Botões */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#155CEB]/25 text-[#EAF2FF] font-extrabold text-xs uppercase tracking-wider border border-[#2478FF]/40">
                <Sparkles className="w-4 h-4 text-[#2478FF]" />
                <span>Candidatura AAUMinho • Mandato 2027</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                Lista A —{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2478FF] to-[#8FB8FF]">
                  Fazemos Acontecer
                </span>
              </h1>

              <p className="text-[#EAF2FF]/85 text-lg sm:text-xl leading-relaxed font-medium">
                {home.visionParagraph1}
              </p>

              {home.visionParagraph2 && (
                <p className="text-[#EAF2FF]/75 text-base sm:text-lg leading-relaxed">
                  {home.visionParagraph2}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/equipa"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#155CEB] hover:bg-[#2478FF] text-white font-extrabold text-base transition-all shadow-lg shadow-[#155CEB]/35 hover:-translate-y-0.5"
                >
                  <Users className="w-5 h-5" />
                  <span>Conhecer a Equipa</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/agenda"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-[#EAF2FF]/20 text-white font-extrabold text-base transition-all hover:-translate-y-0.5"
                >
                  <Calendar className="w-5 h-5 text-[#2478FF]" />
                  <span>Calendário de Campanha</span>
                </Link>
              </div>
            </div>

            {/* Moldura da Fotografia Principal (16:11) */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full rounded-3xl overflow-hidden border-2 border-[#2478FF]/45 bg-gradient-to-br from-[#0B2868] via-[#10388C] to-[#081B46] shadow-2xl shadow-[#000]/50">
                {home.heroPhotoUrl ? (
                  <img
                    src={encodeURI(home.heroPhotoUrl)}
                    alt="Candidatura Lista A — Fazemos Acontecer"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/25 flex items-center justify-center mb-4">
                      <ImageIcon className="w-7 h-7 text-white" />
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-white text-[#06112E] text-xs font-extrabold uppercase tracking-wider mb-4">
                      Fotografia Principal
                    </span>
                    <p className="text-xl sm:text-2xl font-extrabold text-white max-w-md">
                      [PLACEHOLDER: Fotografia de Candidatura da Lista A — Fazemos Acontecer]
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atalhos Rápidos */}
      <section className="py-16 lg:py-20 bg-mesh-dark border-b border-[#EAF2FF]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/equipa"
              className="card-immersive rounded-3xl p-7 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#155CEB]/25 border border-[#2478FF]/45 flex items-center justify-center mb-5 text-[#2478FF]">
                  <Users className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  A Nossa Equipa
                </h2>
                <p className="text-sm text-[#EAF2FF]/75 leading-relaxed">
                  Conhece os 35 estudantes que integram a candidatura aos órgãos da AAUMinho.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#2478FF] group-hover:translate-x-1 transition-transform">
                <span>Ver membros</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              href="/agenda"
              className="card-immersive rounded-3xl p-7 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#155CEB]/25 border border-[#2478FF]/45 flex items-center justify-center mb-5 text-[#2478FF]">
                  <Calendar className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  Agenda de Campanha
                </h2>
                <p className="text-sm text-[#EAF2FF]/75 leading-relaxed">
                  Consulta os horários das visitas aos campi, cantinas, residências e reuniões.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#2478FF] group-hover:translate-x-1 transition-transform">
                <span>Ver calendário</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              href="/como-votar"
              className="card-immersive rounded-3xl p-7 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#155CEB]/25 border border-[#2478FF]/45 flex items-center justify-center mb-5 text-[#2478FF]">
                  <Vote className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  Como Votar
                </h2>
                <p className="text-sm text-[#EAF2FF]/75 leading-relaxed">
                  Guia passo a passo para participares nas eleições de 9 de dezembro de 2026.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#2478FF] group-hover:translate-x-1 transition-transform">
                <span>Saber mais</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              href="/sugestoes"
              className="card-immersive rounded-3xl p-7 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#155CEB]/25 border border-[#2478FF]/45 flex items-center justify-center mb-5 text-[#2478FF]">
                  <MessageSquarePlus className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  Caixa de Sugestões
                </h2>
                <p className="text-sm text-[#EAF2FF]/75 leading-relaxed">
                  Partilha ideias, propostas ou problemas do teu curso, núcleo ou campus.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#2478FF] group-hover:translate-x-1 transition-transform">
                <span>Enviar contributo</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Próximos Dias de Campanha */}
      <section className="py-16 lg:py-20 bg-[#06112E] border-b border-[#EAF2FF]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2478FF]">
                Roteiro Dezembro 2026
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                Próximos Dias de Campanha
              </h2>
            </div>

            <Link
              href="/agenda"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#2478FF] hover:text-white transition-colors"
            >
              <span>Ver agenda completa</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlightedDays.map((day) => (
              <div
                key={day.id}
                className="card-immersive rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-xl bg-[#155CEB]/25 border border-[#2478FF]/45 text-[#EAF2FF] text-xs font-extrabold uppercase tracking-wider">
                      {day.dayLabel}
                    </span>
                    <span className="text-xs font-bold text-[#EAF2FF]/65">
                      {day.date}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mt-4">
                    {day.items.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between gap-3 text-sm py-2 px-3 rounded-xl bg-[#06112E]/70 border border-[#EAF2FF]/10"
                      >
                        <span className="font-extrabold text-[#2478FF] shrink-0">
                          {item.time}
                        </span>
                        <span className="font-bold text-white truncate">
                          {item.title}
                        </span>
                        <span className="text-xs font-semibold text-[#EAF2FF]/65 shrink-0">
                          {item.location}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Novidades e Instagram */}
      <section className="py-16 lg:py-20 bg-mesh-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2478FF] mb-1">
                <Newspaper className="w-4 h-4" />
                <span>Atualizações</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Novidades da Candidatura
              </h2>
            </div>

            {home.instagramUrl && (
              <a
                href={home.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#155CEB]/25 hover:bg-[#155CEB]/40 border border-[#2478FF]/45 text-white text-sm font-extrabold transition-all"
              >
                <Instagram className="w-4 h-4 text-[#2478FF]" />
                <span>Seguir no Instagram</span>
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {home.news.map((item, idx) => (
              <article
                key={idx}
                className="card-immersive rounded-3xl overflow-hidden flex flex-col justify-between"
              >
                {item.imageUrl && (
                  <div className="aspect-video w-full bg-[#081B46] overflow-hidden">
                    <img
                      src={encodeURI(item.imageUrl)}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-[#2478FF]">
                      {item.date}
                    </span>
                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#EAF2FF]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import { useState } from 'react';
import siteContent from '@/data/siteContent.json';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface Proposal {
  title: string;
  description: string;
}

interface ManifestoCategory {
  id: string;
  title: string;
  proposals: Proposal[];
}

export default function ManifestoPage() {
  const { intro, categories } = siteContent.manifesto as {
    intro: string;
    categories: ManifestoCategory[];
  };

  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [key]: prev[key] === false ? true : false,
    }));
  };

  const visibleCategories =
    selectedCategory === 'todos'
      ? categories
      : categories.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#06112E] text-white">
      {/* Cabeçalho */}
      <section className="relative bg-gradient-to-br from-[#06112E] via-[#081B46] to-[#0B2868] py-16 lg:py-24 overflow-hidden border-b border-[#EAF2FF]/12">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2478FF]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#155CEB]/20 blur-2xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#155CEB]/25 text-[#EAF2FF] font-extrabold text-xs uppercase tracking-wider mb-5 border border-[#2478FF]/40">
            <BookOpen className="w-4 h-4 text-[#2478FF]" />
            <span>Programa Eleitoral 2027</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Manifesto Eleitoral
          </h1>

          <p className="text-[#EAF2FF]/85 mt-6 text-lg sm:text-xl leading-relaxed font-medium">
            {intro}
          </p>
        </div>
      </section>

      {/* Barra de Filtro por Departamento / Eixo */}
      <section className="sticky top-16 z-20 bg-[#06112E]/95 backdrop-blur-md border-b border-[#EAF2FF]/10 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('todos')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'todos'
                  ? 'bg-[#155CEB] text-white shadow-lg shadow-[#155CEB]/30'
                  : 'bg-white/8 text-[#EAF2FF]/75 hover:bg-white/15 hover:text-white'
              }`}
            >
              Todos os Eixos ({categories.length})
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#155CEB] text-white shadow-lg shadow-[#155CEB]/30'
                    : 'bg-white/8 text-[#EAF2FF]/75 hover:bg-white/15 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Conteúdo das Propostas */}
      <section className="py-14 lg:py-20 bg-mesh-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-[#EAF2FF]/12">
                <span className="w-2.5 h-7 rounded-full bg-[#2478FF]" />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {category.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {category.proposals.map((proposal, idx) => {
                  const key = `${category.id}-${idx}`;
                  const isOpen = expandedItems[key] !== false;

                  return (
                    <article
                      key={key}
                      className="card-immersive rounded-2xl p-5 sm:p-6 border border-[#EAF2FF]/12 hover:border-[#2478FF]/45 transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(key)}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="flex items-start sm:items-center gap-3.5">
                          <CheckCircle2 className="w-5 h-5 text-[#2478FF] shrink-0 mt-0.5 sm:mt-0" />
                          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                            {proposal.title}
                          </h3>
                        </div>

                        <span className="p-1.5 rounded-xl bg-white/8 text-[#EAF2FF]/75 shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <p className="mt-3.5 pl-8.5 text-sm sm:text-base text-[#EAF2FF]/80 leading-relaxed">
                          {proposal.description}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Chamada Final */}
          <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#155CEB] to-[#2478FF] text-white text-center shadow-2xl shadow-[#155CEB]/30 border border-white/20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Lista A — Fazemos Acontecer</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Contigo, Fazemos Acontecer na AAUMinho!
            </h3>
            <p className="mt-2 text-white/90 font-semibold text-base sm:text-lg">
              Vota Lista A para a Direção da Associação Académica da Universidade do Minho.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

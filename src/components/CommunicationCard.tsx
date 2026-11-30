'use client';

import { useState } from 'react';
import { Calendar, ArrowRight, ChevronUp } from 'lucide-react';

interface CommunicationCardProps {
  index?: number;
  title: string;
  description: string;
  date: string;
  imageUrl?: string;
  linkUrl?: string;
}

export default function CommunicationCard({
  index,
  title,
  description,
  date,
  imageUrl,
  linkUrl,
}: CommunicationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="card-immersive rounded-3xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all">
      <div>
        {imageUrl && (
          <div className="relative w-full aspect-video bg-[#081B46] overflow-hidden">
            <img
              src={encodeURI(imageUrl)}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}

        <div className="p-6 sm:p-7 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2478FF]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{date}</span>
            </div>

            {index && (
              <span className="text-xs font-extrabold text-[#EAF2FF]/40">
                #{index}
              </span>
            )}
          </div>

          <h3 className="text-xl font-extrabold text-white leading-snug">
            {title}
          </h3>

          <p
            className={`text-sm sm:text-base text-[#EAF2FF]/80 leading-relaxed whitespace-pre-line ${
              expanded ? '' : 'line-clamp-3'
            }`}
          >
            {description}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-2">
        {linkUrl ? (
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EAF2FF] text-[#06112E] font-extrabold px-5 py-3 rounded-xl transition-all shadow-lg shadow-black/25 hover:-translate-y-0.5 text-sm"
          >
            <span>Ler notícia completa</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EAF2FF] text-[#06112E] font-extrabold px-5 py-3 rounded-xl transition-all shadow-lg shadow-black/25 hover:-translate-y-0.5 text-sm cursor-pointer"
          >
            {expanded ? (
              <>
                <span>Mostrar menos</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Ler notícia completa</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
}

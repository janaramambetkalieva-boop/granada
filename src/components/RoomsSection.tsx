import {useState} from 'react';
import {BedDouble, Maximize2, Users} from 'lucide-react';
import {Locale, ROOM_TYPES, RoomCategory, RoomType} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';
import {ResilientImage} from './ResilientImage';

interface RoomsSectionProps {
  locale: Locale;
  t: TranslationSchema['rooms'];
  onBookRoom: (roomId: string) => void;
}

export function RoomsSection({locale, t, onBookRoom}: RoomsSectionProps) {
  const [filter, setFilter] = useState<'all' | RoomCategory>('all');

  const filteredRooms: RoomType[] =
    filter === 'all' ? ROOM_TYPES : ROOM_TYPES.filter((r) => r.category === filter);

  const tabs: {id: 'all' | RoomCategory; label: string}[] = [
    {id: 'all', label: t.filterAll},
    {id: 'standard', label: t.filterStandard},
    {id: 'family', label: t.filterFamily},
    {id: 'suite', label: t.filterSuite},
  ];

  return (
    <section id="rooms-section" className="py-20 bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E5A64] uppercase">{t.eyebrow}</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-[#111C24] tracking-tight">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-[#4E5A63] leading-relaxed">{t.subtitle}</p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-stone-200 rounded-xl self-start">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#111C24] text-white'
                    : 'text-[#4E5A63] hover:text-[#111C24]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredRooms.map((room) => (
            <article
              key={room.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <ResilientImage
                    src={room.image}
                    alt={`${room.name[locale]} — Granada Luxury Okurcalar`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  {/* Quiet 1-line text metadata with separators (zero pills) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E5A63] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-[#B08D57]" aria-hidden="true" />
                      {room.areaSqm} {t.sqmUnit}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{room.view[locale]}</span>
                  </div>

                  <h3 className="mt-2.5 text-2xl font-semibold text-[#111C24] leading-tight">
                    {room.name[locale]}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#4E5A63] leading-relaxed">
                    {room.description[locale]}
                  </p>

                  <div className="mt-4 pt-4 border-t border-stone-100 space-y-2 text-xs text-[#2A3740]">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-[#0E5A64] shrink-0" aria-hidden="true" />
                      <span>{room.beds[locale]}</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <Users className="w-4 h-4 text-[#0E5A64] shrink-0" aria-hidden="true" />
                      <span>
                        {room.maxAdults}+{room.maxChildren} {t.guestsLabel}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-[#4E5A63]">
                    {room.highlights[locale].join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F7F6F2] border-t border-stone-200/80 flex items-center justify-between gap-4">
                <div className="tabular-nums">
                  <div className="font-serif text-2xl font-semibold text-[#111C24] leading-none">
                    €{room.pricePerNightEur}
                  </div>
                  <div className="text-xs text-[#4E5A63] mt-1">{t.perNight}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onBookRoom(room.id)}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#111C24] hover:bg-[#B08D57] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.bookRoom}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

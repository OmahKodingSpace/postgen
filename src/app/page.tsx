import Link from 'next/link';
import { eventTypes } from '@/lib/templates';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b-[3px] border-[#444] px-6 lg:px-12 py-4 flex items-center justify-between">
        <span className="text-sm font-bold tracking-wide">OK_POSTGEN</span>
        <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
          <span className="w-2 h-2 bg-[#e0e0e0] inline-block" />
          CAROUSEL_GENERATOR
        </div>
      </nav>

      {/* Hero */}
      <div className="px-6 lg:px-12 py-16 lg:py-24 border-b-[3px] border-[#444]">
        <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-4">[SYS] // OMAH KODING</p>
        <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
          EVENT_RECAP<br />GENERATOR<span className="animate-pulse">_</span>
        </h1>
        <p className="text-[#AAAAAA] text-sm lg:text-base max-w-xl leading-relaxed">
          Upload your event photos, pick the event type, and we generate a full Instagram carousel — cover, grid layouts, recap, and closing slide. All in the OK brutalist style.
        </p>
      </div>

      {/* Event type selection */}
      <div className="px-6 lg:px-12 py-12">
        <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-8">SELECT_EVENT_TYPE</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {eventTypes.map((evt, i) => (
            <Link
              key={evt.type}
              href={`/editor?event=${evt.type}`}
              className="border-[2px] border-[#444] p-6 hover:bg-[#e0e0e0] hover:text-[#141414] transition-all group"
              style={{
                marginLeft: i % 4 !== 0 ? '-3px' : 0,
                marginTop: i >= 4 ? '-3px' : 0,
              }}
            >
              <p className="text-xs tracking-wide text-[#AAAAAA] group-hover:text-[#666] mb-2">[{evt.code}]</p>
              <h2 className="text-base font-bold mb-1">{evt.label}</h2>
              <p className="text-xs text-[#AAAAAA] group-hover:text-[#666] leading-relaxed">{evt.description}</p>
              <div className="mt-3 text-xs tracking-wide text-[#AAAAAA] group-hover:text-[#666]">&gt; START_</div>
            </Link>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="px-6 lg:px-12 py-12 border-t-[3px] border-[#444]">
        <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-8">HOW_IT_WORKS</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {[
            { step: '01', title: 'UPLOAD_PHOTOS', desc: 'Drop your event photos. We handle the rest.' },
            { step: '02', title: 'CUSTOMIZE_', desc: 'Edit text, reorder slides, pick layouts.' },
            { step: '03', title: 'EXPORT_ZIP', desc: 'Download all slides as PNGs + auto-generated caption.' },
          ].map((item, i) => (
            <div key={item.step} className={`border-[2px] border-[#444] p-6 ${i > 0 ? 'md:-ml-[2px]' : ''}`}>
              <p className="text-3xl font-extrabold text-[#222] mb-3" style={{ WebkitTextStroke: '1px #555' }}>{item.step}</p>
              <h3 className="text-sm font-bold mb-2">{item.title}</h3>
              <p className="text-xs text-[#AAAAAA] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 lg:px-12 py-8 border-t-[3px] border-[#444] flex items-center justify-between">
        <span className="text-xs text-[#AAAAAA] tracking-wider">OMAH KODING // SEMARANG</span>
        <span className="text-xs text-[#AAAAAA] tracking-wider">LEARN_SHARE_GROW</span>
      </div>
    </div>
  );
}

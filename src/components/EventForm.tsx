'use client';

import { eventTypes, type EventType } from '@/lib/templates';

interface EventData {
  eventType: EventType;
  eventLabel: string;
  eventCode: string;
  date: string;
  recap: string;
  tags: string[];
}

interface Props {
  data: EventData;
  onChange: (data: EventData) => void;
}

export default function EventForm({ data, onChange }: Props) {
  const update = (field: keyof EventData, value: unknown) => {
    onChange({ ...data, [field]: value });
  };

  const handleEventTypeChange = (type: EventType) => {
    const config = eventTypes.find(e => e.type === type);
    if (config) {
      onChange({
        ...data,
        eventType: type,
        eventLabel: config.label,
        eventCode: config.code,
        recap: config.defaultRecap,
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* Event type selector */}
      <div>
        <label className="block text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">EVENT_TYPE</label>
        <div className="grid grid-cols-2 gap-0">
          {eventTypes.map((evt, i) => (
            <button
              key={evt.type}
              onClick={() => handleEventTypeChange(evt.type)}
              className={`border-[2px] border-[#444] px-3 py-2 text-xs tracking-wide text-left transition-all ${
                i % 2 !== 0 ? '-ml-[2px]' : ''
              } ${i >= 2 ? '-mt-[2px]' : ''} ${
                data.eventType === evt.type
                  ? 'bg-[#e0e0e0] text-[#141414]'
                  : 'text-[#AAAAAA] hover:bg-[#e0e0e0] hover:text-[#141414]'
              }`}
            >
              {evt.label}
            </button>
          ))}
        </div>
      </div>

      <Field label="EVENT_NAME" value={data.eventLabel} onChange={(v) => update('eventLabel', v)} />
      <Field label="EVENT_CODE" value={data.eventCode} onChange={(v) => update('eventCode', v)} />
      <Field label="DATE" value={data.date} onChange={(v) => update('date', v)} placeholder="e.g. 28 MAR 2026 // 19:00 WIB" />

      <div>
        <label className="block text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">RECAP</label>
        <textarea
          value={data.recap}
          onChange={(e) => update('recap', e.target.value)}
          rows={4}
          className="w-full bg-[#1a1a1a] border-[2px] border-[#444] text-[#e0e0e0] px-4 py-3 text-sm font-mono focus:outline-none focus:bg-[#121212] resize-none"
        />
      </div>

      <div>
        <label className="block text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">TAGS</label>
        <input
          type="text"
          value={data.tags.join(' ')}
          onChange={(e) => update('tags', e.target.value.split(/\s+/).filter(Boolean))}
          className="w-full bg-[#1a1a1a] border-[2px] border-[#444] text-[#e0e0e0] px-4 py-3 text-sm font-mono focus:outline-none focus:bg-[#121212]"
          placeholder="#omahkoding #semarang"
        />
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#1a1a1a] border-[2px] border-[#444] text-[#e0e0e0] px-4 py-3 text-sm font-mono focus:outline-none focus:bg-[#121212]"
      />
    </div>
  );
}

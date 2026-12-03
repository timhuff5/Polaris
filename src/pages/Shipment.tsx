import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Blueprint, Button, Tag } from '../components/ui';
import { PackageIcon, PlaneIcon, TruckIcon } from '../components/icons';

type Stop = {
  name: string;
  sub: string;
  mode?: { icon: ReactNode; label: string };
  extra?: string;
  state: 'done' | 'now' | 'next' | 'last';
};

const STOPS: Stop[] = [
  { name: 'Puurs plant', sub: 'Shipper · dep 1 Dec 06:10', mode: { icon: <TruckIcon size={16} />, label: 'Reefer truck · 52 km' }, state: 'done' },
  { name: 'BRU airport', sub: 'Forwarder · Expeditors', mode: { icon: <PlaneIcon size={16} />, label: 'Air feeder · BRU→CDG' }, state: 'done' },
  { name: 'CDG hub', sub: 'FedEx · handoff 22 min at 7.2 °C', mode: { icon: <PlaneIcon size={16} />, label: 'FX5 · CDG→MEM' }, state: 'done' },
  { name: 'MEM hub · now', sub: 'CBP hold since 01:52 · 9.8 °C', mode: { icon: <TruckIcon size={16} />, label: 'Linehaul · 740 km' }, state: 'now' },
  { name: 'IND station', sub: 'FedEx · ETA Thu 23:10', mode: { icon: <PackageIcon size={16} />, label: 'Courier van · 14 km' }, state: 'next' },
  { name: 'IU Health pharmacy', sub: 'Receiver · Fri 08:40', extra: 'Cover 2.1 days · 3 patient orders', state: 'last' },
];

function JourneyStop({ stop }: { stop: Stop }) {
  const done = stop.state === 'done';
  const now = stop.state === 'now';
  const future = stop.state === 'next' || stop.state === 'last';
  return (
    <li className={`stop${now ? ' stop--now' : ''}`} aria-current={now ? 'step' : undefined}>
      {done && <div className="stop-line" aria-hidden="true" />}
      {now && <div className="stop-line stop-line--pending" style={{ top: 29, left: 34, borderTopColor: 'var(--color-neutral-500)' }} aria-hidden="true" />}
      {stop.state === 'next' && <div className="stop-line stop-line--pending" aria-hidden="true" />}
      <div
        className="stop-node"
        aria-hidden="true"
        style={
          done
            ? { background: 'var(--color-accent)' }
            : now
              ? { background: 'var(--color-accent-900)', outline: '3px solid var(--color-accent-300)' }
              : { border: '1.5px solid var(--color-neutral-600)' }
        }
      />
      <div className="stop-name" style={future ? { color: 'var(--color-neutral-800)' } : undefined}>
        {stop.name}
      </div>
      <div className="small" style={{ color: now ? 'var(--color-accent-900)' : 'var(--color-neutral-700)' }}>
        {stop.sub}
      </div>
      {stop.mode && (
        <div className="stop-mode" style={done ? undefined : { color: 'var(--color-neutral-700)' }}>
          {stop.mode.icon}
          {stop.mode.label}
        </div>
      )}
      {stop.extra && <div className="small muted" style={{ marginTop: 10 }}>{stop.extra}</div>}
    </li>
  );
}

function TemperatureChart() {
  return (
    <svg
      role="img"
      aria-label="Temperature trace from Puurs to Memphis, rising above 8 °C during the customs hold"
      viewBox="0 0 600 210"
      style={{ width: '100%', height: 'auto', display: 'block', marginTop: 8, fontFamily: 'var(--font-body)' }}
    >
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#2c455d" strokeWidth="1.2" opacity=".35" />
        </pattern>
      </defs>
      <rect x="40" y="20" width="545" height="96" fill="url(#hatch)" opacity=".5" />
      <rect x="40" y="116" width="545" height="48" fill="#d6ebff" />
      <rect x="433" y="20" width="52" height="160" fill="#2c455d" opacity=".08" />
      <line x1="40" y1="116" x2="585" y2="116" stroke="#416180" strokeWidth=".8" />
      <line x1="40" y1="164" x2="585" y2="164" stroke="#416180" strokeWidth=".8" />
      <text x="34" y="119" fontSize="10" textAnchor="end" fill="#5d5d60">8°</text>
      <text x="34" y="167" fontSize="10" textAnchor="end" fill="#5d5d60">2°</text>
      <text x="34" y="23" fontSize="10" textAnchor="end" fill="#5d5d60">20°</text>
      {[76, 148, 413].map((x) => (
        <line key={x} x1={x} y1="20" x2={x} y2="180" stroke="#98989b" strokeDasharray="2 3" />
      ))}
      <text x="58" y="196" fontSize="10" textAnchor="middle" fill="#5d5d60">Road</text>
      <text x="112" y="196" fontSize="10" textAnchor="middle" fill="#5d5d60">Feeder</text>
      <text x="280" y="196" fontSize="10" textAnchor="middle" fill="#5d5d60">FX5 · CDG → MEM</text>
      <text x="450" y="196" fontSize="10" textAnchor="middle" fill="#1d2d3d">Hold</text>
      <text x="540" y="196" fontSize="10" textAnchor="middle" fill="#5d5d60">Linehaul ›</text>
      <text x="148" y="14" fontSize="10" textAnchor="middle" fill="#416180">CDG handoff 7.2°</text>
      <path d="M40,140 L58,144 L76,138 L94,142 L121,146 L148,122 L157,140 L220,146 L265,144 L337,148 L413,142 L433,136 L445,120 L463,108 L485,102" fill="none" stroke="#2c455d" strokeWidth="2" />
      <path d="M485,102 L505,94 L525,86 L545,80" fill="none" stroke="#2c455d" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M485,102 L500,116 L515,132 L545,140 L585,142" fill="none" stroke="#5980a6" strokeWidth="2" strokeDasharray="2 3" />
      <line x1="485" y1="20" x2="485" y2="180" stroke="#1d2d3d" strokeWidth="1" />
      <rect x="461" y="4" width="48" height="14" fill="#1d2d3d" />
      <text x="485" y="14" fontSize="10" textAnchor="middle" fill="#f2f2f3">NOW 9.8°</text>
      <circle cx="485" cy="102" r="3.5" fill="#1d2d3d" />
    </svg>
  );
}

const EVENTS = [
  ['03 Dec 07:38', 'Temperature 9.8 °C, above 8 °C for 34 min', 'Controlant CT-2291', 'Risk'],
  ['03 Dec 01:52', 'Customs hold, documentation review', 'CBP ACE', 'Documentation'],
  ['02 Dec 23:40', 'Arrived Memphis hub, offloaded to ramp', 'FedEx scan', 'Routing'],
  ['02 Dec 07:05', 'Departed CDG on FX5', 'FedEx scan', 'Routing'],
  ['01 Dec 18:22', 'Handoff dwell 22 min at 7.2 °C, in range', 'Controlant CT-2291', 'Risk'],
  ['01 Dec 06:10', 'Picked up at Puurs plant, loggers active', 'SAP TM', 'Packaging'],
];

const REPORTS = [
  { code: 'RK', agent: 'Risk', team: 'Integrity', time: '07:41', text: 'At 17 °C on the ramp, the lot exhausts its stability budget by 13:20. Excursion started at 07:04.' },
  { code: 'DC', agent: 'Documentation', team: 'Transit', time: '07:39', text: 'Hold cause: HS code on CI-88120 lists 3002.90 instead of 3002.15. Corrected invoice drafted for the broker.' },
  { code: 'RT', agent: 'Routing', team: 'Transit', time: '07:36', text: 'MEM cold room Bay 4 is free until 22:00. Linehaul MEM→IND departs 13:00 and 17:30.' },
  { code: 'IN', agent: 'Inventory', team: 'Planner', time: '07:30', text: 'Receiver has 2.1 days of cover. Louisville DC holds lot A-7702 as a backup.' },
];

export function ShipmentPage() {
  return (
    <>
      <div className="ship-head">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Command</Link> / Shipments / PLR-48213
          </nav>
          <h1 className="page-title" style={{ margin: '6px 0 8px' }}>Puurs, BE → IU Health Indianapolis</h1>
          <div className="row" style={{ gap: 8, fontSize: 14, flexWrap: 'wrap' }}>
            <Tag tone="dark">Held · CBP Memphis</Tag>
            <Tag>Biologic · 2–8 °C</Tag>
            <Tag>240 vials · Lot A-7713</Tag>
            <Tag>4 legs · Road · Air · Air · Road · Van</Tag>
            <span className="muted">Loggers: Controlant CT-2291, CT-2292</span>
          </div>
        </div>
        <div className="cells" style={{ gridTemplateColumns: 'repeat(3, auto)' }}>
          <div style={{ padding: '10px 18px' }}>
            <div className="kicker kicker-muted">Promised</div>
            <div className="num" style={{ fontSize: 22 }}>Fri 10:00</div>
          </div>
          <div style={{ padding: '10px 18px' }}>
            <div className="kicker kicker-muted">Predicted</div>
            <div className="num" style={{ fontSize: 22 }}>Fri 08:40</div>
          </div>
          <div className="cell-dark" style={{ padding: '10px 18px' }}>
            <div className="kicker kicker-light">Budget left</div>
            <div className="num" style={{ fontSize: 22 }}>5 h 40 m</div>
          </div>
        </div>
      </div>

      <Blueprint as="section" className="journey" aria-label="Shipment journey">
        <div className="journey-miles">
          <div style={{ gridColumn: '1 / 2', background: 'var(--color-accent-100)', color: 'var(--color-accent-800)', borderRight: '1px solid var(--color-divider)' }}>
            First mile · done
          </div>
          <div
            style={{
              gridColumn: '2 / 5',
              background: 'repeating-linear-gradient(135deg, var(--color-accent-100) 0 6px, var(--color-bg) 6px 12px)',
              color: 'var(--color-accent-900)',
              borderRight: '1px solid var(--color-divider)',
            }}
          >
            Middle mile · multimodal · 3 legs · 2 carriers · 1 border
          </div>
          <div style={{ gridColumn: '5 / 7', color: 'var(--color-neutral-700)' }}>Last mile · scheduled</div>
        </div>
        <ol className="journey-stops" style={{ listStyle: 'none', margin: 0 }}>
          {STOPS.map((s) => (
            <JourneyStop key={s.name} stop={s} />
          ))}
        </ol>
      </Blueprint>

      <div className="ship-body">
        <div className="stack" style={{ gap: 24, minWidth: 0 }}>
          <Blueprint style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
              <h2 className="heading" style={{ fontSize: 20, margin: 0 }}>Temperature, end to end</h2>
              <div className="row small muted" style={{ gap: 16, flexWrap: 'wrap' }}>
                <span className="row" style={{ gap: 6 }}><span style={{ width: 18, height: 2, background: 'var(--color-accent-800)' }} />Logger</span>
                <span className="row" style={{ gap: 6 }}><span style={{ width: 18, borderTop: '2px dashed var(--color-accent-800)' }} />No action</span>
                <span className="row" style={{ gap: 6 }}><span style={{ width: 18, borderTop: '2px dotted var(--color-accent)' }} />With cold room</span>
              </div>
            </div>
            <TemperatureChart />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginTop: 12, fontSize: 13 }}>
              <div>
                <div className="small muted">Stability budget used</div>
                <div className="bar" style={{ margin: '6px 0 4px' }} role="img" aria-label="62% used">
                  <div style={{ width: '62%', background: 'var(--color-accent-800)' }} />
                </div>
                22 h 20 m of 28 h (lot rule SR-14)
              </div>
              <div>
                <div className="small muted">Time above 8 °C</div>
                <div className="num" style={{ fontSize: 22 }}>34 min</div>
              </div>
              <div>
                <div className="small muted">Root cause (Risk agent)</div>
                Pallet left on ramp during CBP document review, no cold room assigned
              </div>
            </div>
          </Blueprint>
          <div>
            <h2 className="heading" style={{ fontSize: 20, margin: '0 0 6px' }}>Custody &amp; event log</h2>
            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr><th>Time (CST)</th><th>Event</th><th>Source</th><th>Agent</th></tr>
                </thead>
                <tbody>
                  {EVENTS.map(([time, event, source, agent]) => (
                    <tr key={time}>
                      <td style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>{time}</td>
                      <td>{event}</td>
                      <td className="muted">{source}</td>
                      <td><Tag tone="accent">{agent}</Tag></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <section className="amy-thread" aria-label="Amy on PLR-48213">
          <div className="amy-thread-head">
            <span aria-hidden="true" className="amy-mark amy-mark--ring" style={{ width: 28, height: 28, fontSize: 16 }}>A</span>
            <div>
              <div className="heading" style={{ fontSize: 18, lineHeight: 1.1 }}>Amy on PLR-48213</div>
              <div className="small" style={{ color: 'var(--color-accent-300)' }}>4 agents reported in the last 12 min</div>
            </div>
          </div>
          <div className="stack" style={{ padding: 18, gap: 14 }}>
            {REPORTS.map((r) => (
              <div key={r.code} className="report">
                <span aria-hidden="true" className="agent-code agent-code--outline" style={{ width: 28, height: 28 }}>{r.code}</span>
                <div>
                  <div className="small muted">
                    <b style={{ color: 'var(--color-text)', fontWeight: 500 }}>{r.agent}</b> · {r.team} · {r.time}
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.45 }}>{r.text}</div>
                </div>
              </div>
            ))}
            <Blueprint className="stack" style={{ padding: 16, borderColor: 'var(--color-accent)', gap: 10, marginTop: 4 }}>
              <div className="kicker">Amy · synthesis</div>
              <div style={{ fontSize: 15, lineHeight: 1.45 }}>
                The hold is a paperwork fix, not a product fault. If we cool the pallet now and refile, the lot keeps 52% of its budget and arrives before the
                10:00 promise. Reshipping isn't needed yet.
              </div>
              <div className="small muted">Assumes CBP releases by 12:00. Median 3 h 10 m on this lane after corrected docs.</div>
              <div className="row" style={{ gap: 8 }}>
                <Button variant="primary" marked to="/decisions/PLR-48213" style={{ flex: 1 }}>See 3 options</Button>
                <Button>Ask why</Button>
              </div>
            </Blueprint>
          </div>
          <form className="reply" onSubmit={(e) => e.preventDefault()}>
            <input type="text" aria-label="Reply to Amy" placeholder="Reply to Amy…" />
          </form>
        </section>
      </div>
    </>
  );
}

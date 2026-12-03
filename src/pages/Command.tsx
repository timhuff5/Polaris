import { Link } from 'react-router-dom';
import { ACTIVITY, CREW } from '../data';
import { autonomyLevel, useAmy } from '../state/amy';
import { AgentCode, AmyMark, Blueprint, Button, Tag } from '../components/ui';
import { PlaneIcon, ShipIcon, TrainIcon, TruckIcon } from '../components/icons';

const OVERNIGHT = [
  'Overnight your crew drafted 31 actions for review. I held back 212 delay alerts where stock cover was enough.',
  'Overnight 31 actions waited for your approval. I held back 212 delay alerts where stock cover was enough.',
  'Overnight I handled 31 routine actions under your rules and held back 212 delay alerts where stock cover was enough.',
];

type EventCardProps = {
  n: string;
  numColor: string;
  emphasis?: boolean;
  tags: string[];
  reference: string;
  title: string;
  detail: React.ReactNode;
  workedBy: string[];
  recommendation: string;
  actions: React.ReactNode;
};

function EventCard({ n, numColor, emphasis, tags, reference, title, detail, workedBy, recommendation, actions }: EventCardProps) {
  return (
    <Blueprint as="article" className="event-card" style={emphasis ? { borderColor: 'var(--color-accent)' } : undefined}>
      <div className="event-num" style={{ background: numColor }} aria-hidden="true">
        {n}
      </div>
      <div className="event-body">
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <Tag tone="accent">{tags[0]}</Tag>
          {tags.slice(1).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          <span className="small muted">{reference}</span>
        </div>
        <h2 className="event-title" style={{ margin: 0 }}>
          {title}
        </h2>
        <div className="muted-strong" style={{ fontSize: 14 }}>
          {detail}
        </div>
        <div className="row small muted" style={{ flexWrap: 'wrap', gap: 6 }}>
          Worked by
          {workedBy.map((w) => (
            <Tag key={w} tone="outline">
              {w}
            </Tag>
          ))}
        </div>
      </div>
      <div className="event-rec">
        <div className="kicker">Amy recommends</div>
        <div style={{ fontSize: 14, lineHeight: 1.4 }}>{recommendation}</div>
        <div className="row" style={{ gap: 8, marginTop: 'auto' }}>
          {actions}
        </div>
      </div>
    </Blueprint>
  );
}

const MILES = [
  { name: 'First mile', count: 312, risk: 4, pct: 92 },
  { name: 'Middle mile', count: 704, risk: 9, pct: 86 },
  { name: 'Last mile', count: 268, risk: 1, pct: 96 },
];

const MODES = [
  { label: 'Road', count: 742, Icon: TruckIcon },
  { label: 'Air', count: 318, Icon: PlaneIcon },
  { label: 'Ocean', count: 156, Icon: ShipIcon },
  { label: 'Rail', count: 68, Icon: TrainIcon },
];

export function CommandPage({ showQuiet = true }: { showQuiet?: boolean }) {
  const { autonomy } = useAmy();
  const mode = autonomyLevel(autonomy);

  return (
    <div className="command-grid">
      <aside className="crew-rail" aria-label="Agent crew">
        <div>
          <div className="heading" style={{ fontSize: 18 }}>Agent crew</div>
          <div className="small muted">11 agents · 4,906 actions today</div>
        </div>
        <div className="amy-banner">
          <AmyMark size={32} fontSize={18} />
          <div style={{ flex: 1 }}>
            <div className="heading" style={{ fontSize: 17, lineHeight: 1.1 }}>Amy</div>
            <div className="small" style={{ color: 'var(--color-accent-300)' }}>Orchestrator · briefing you</div>
          </div>
        </div>
        {CREW.map((agent) => (
          <div key={agent.code} className="stack" style={{ gap: 2 }}>
            <div className="row" style={{ gap: 10, padding: '6px 0' }}>
              <AgentCode code={agent.code} />
              <div style={{ flex: 1, lineHeight: 1.2 }}>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{agent.name}</div>
                <div className="small muted">{agent.role}</div>
              </div>
              <span className="small muted">{agent.actions} actions</span>
            </div>
            <div className="crew-branch">
              {agent.specialists.map((s) => (
                <div key={s.name} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span className="crew-dot" />
                  <div style={{ lineHeight: 1.25 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div>
                    <div className="small muted">{s.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="small muted" style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--color-divider)' }}>
          Decision rights
          <div style={{ fontSize: 14, color: 'var(--color-text)', fontWeight: 500 }}>{autonomy}</div>
          <Link to="/agents">Edit in Agents</Link>
        </div>
      </aside>

      <section className="brief" aria-labelledby="brief-title">
        <div>
          <div className="kicker">Thursday 3 Dec · 07:42 CST · Amy</div>
          <h1 id="brief-title">Good morning, Michelle. Three shipments need a decision from you.</h1>
          <p className="muted-strong" style={{ fontSize: 16, maxWidth: 720, margin: 0 }}>
            1,284 shipments are moving across road, air, ocean and rail. {OVERNIGHT[mode]}
          </p>
        </div>
        <div className="stack" style={{ gap: 20 }}>
          <EventCard
            n="01"
            numColor="var(--color-accent-900)"
            emphasis
            tags={['Excursion · Integrity', 'Customs hold']}
            reference="PLR-48213 · Air → Road"
            title="240 vials held by CBP at Memphis, warming above 8 °C"
            detail={
              <>
                Stability budget runs out in <b>5 h 40 m</b>. IU Health Indianapolis has 2.1 days of cover and 3 patient orders on Friday.
              </>
            }
            workedBy={['Risk', 'Documentation', 'Routing', 'Inventory']}
            recommendation="Move pallet to MEM cold room and file the corrected invoice. Arrives Fri 08:40, all 3 orders covered."
            actions={
              <>
                <Button variant="primary" marked to="/decisions/PLR-48213" style={{ flex: 1 }}>
                  Review &amp; approve
                </Button>
                <Button to="/shipments/PLR-48213">Track</Button>
              </>
            }
          />
          <EventCard
            n="02"
            numColor="var(--color-accent-700)"
            tags={['Transit delay · Availability']}
            reference="PLR-47990 · Ocean → Rail"
            title="Port dwell at Newark pushes API supply past Raleigh's cover"
            detail="New ETA Wed 9 Dec. Raleigh plant runs short on Mon 7 Dec, line 3 batch at risk."
            workedBy={['Routing', 'Inventory', 'Ordering']}
            recommendation="Transfer 18 drums from Durham DC by road. $1,120 vs $9,400 to expedite by air."
            actions={<Button style={{ flex: 1 }}>Compare options</Button>}
          />
          <EventCard
            n="03"
            numColor="var(--color-accent-500)"
            tags={['Inventory balance · Value']}
            reference="Lot B-2291 · Louisville DC"
            title="4,200 usable units idle in Louisville while Phoenix runs short"
            detail="Expires in 74 days. QA rules confirm lot is usable and movable to AZ."
            workedBy={['Inventory', 'Packaging', 'Returns']}
            recommendation="Stage a 1,600-unit STO in SAP; ship Mon in passive 96 h shippers."
            actions={<Button style={{ flex: 1 }}>Compare options</Button>}
          />
        </div>
        {showQuiet && (
          <div className="cells quiet-stats">
            <div>
              <div className="kicker kicker-muted">Handled under your rules</div>
              <div className="num" style={{ fontSize: 34 }}>{mode === 2 ? '31' : '0'}</div>
              <div className="muted" style={{ fontSize: 13 }}>ETA updates to SAP, docs completed, packaging advisories</div>
            </div>
            <div>
              <div className="kicker kicker-muted">Held back, enough cover</div>
              <div className="num" style={{ fontSize: 34 }}>212</div>
              <div className="muted" style={{ fontSize: 13 }}>Delays where stock lasts past the new ETA. No alert sent.</div>
            </div>
            <div>
              <div className="kicker kicker-muted">Watching</div>
              <div className="num" style={{ fontSize: 34 }}>14</div>
              <div className="muted" style={{ fontSize: 13 }}>Handoffs and holds trending toward a decision in the next 24 h</div>
            </div>
          </div>
        )}
      </section>

      <aside className="motion-rail" aria-label="Network in motion">
        <div>
          <div className="heading" style={{ fontSize: 18, marginBottom: 12 }}>In motion, by mile</div>
          <div className="stack" style={{ gap: 14 }}>
            {MILES.map((m) => (
              <div key={m.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ fontWeight: 500 }}>{m.name}</span>
                  <span className="muted">
                    {m.count} · <b style={{ color: 'var(--color-accent-800)' }}>{m.risk} at risk</b>
                  </span>
                </div>
                <div className="bar" style={{ marginTop: 5 }} role="img" aria-label={`${m.pct}% on track`}>
                  <div style={{ width: `${m.pct}%`, background: 'var(--color-accent-300)' }} />
                  <div className="hatch" style={{ flex: 1 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="cells mode-cells">
          {MODES.map(({ label, count, Icon }) => (
            <div key={label}>
              <Icon />
              <div className="num" style={{ fontSize: 22, marginTop: 4 }}>{count}</div>
              <div className="small muted">{label}</div>
            </div>
          ))}
        </div>
        <div className="stack" style={{ gap: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <div className="heading" style={{ fontSize: 18 }}>Crew activity</div>
            <span className="small muted">live</span>
          </div>
          {ACTIVITY.map((a) => (
            <div key={a.time} className="activity-row">
              <span className="small muted" style={{ fontVariantNumeric: 'tabular-nums' }}>{a.time}</span>
              <div style={{ fontSize: 13, lineHeight: 1.4 }}>
                <b style={{ fontWeight: 500, color: 'var(--color-accent-800)' }}>{a.agent}</b> {a.text}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

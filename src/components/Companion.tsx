import { useState, type CSSProperties, type ReactNode } from 'react';
import { useAmy, useCountdown, formatClock } from '../state/amy';
import { AmyMark, Blueprint, Button } from './ui';

/* ── Desktop frame: the OS tray bar plus "your other apps" underneath ── */

type TrayState = 'calm' | 'risk' | 'snoozed' | 'emergency';

function TrayBadge({ state, label, count }: { state: TrayState; label: string; count?: number }) {
  const glyph: Record<TrayState, ReactNode> = {
    calm: (
      <span className="tray-glyph" style={{ border: '1.5px solid var(--color-accent)', color: 'var(--color-accent-800)' }}>A</span>
    ),
    risk: <span className="tray-glyph hatch" style={{ border: '1.5px solid var(--color-accent-800)' }} />,
    snoozed: <span className="tray-glyph" style={{ border: '1.5px dashed var(--color-accent-800)' }} />,
    emergency: (
      <span className="tray-glyph" style={{ background: 'var(--color-bg)', color: 'var(--color-accent-900)' }}>{count ?? '!'}</span>
    ),
  };
  const cls = state === 'risk' ? ' tray-amy--risk' : state === 'emergency' ? ' tray-amy--emergency' : '';
  return (
    <span className={`tray-amy${cls}`}>
      {glyph[state]}
      {label}
    </span>
  );
}

export function DesktopFrame({
  height,
  time,
  tray,
  dimmed,
  children,
}: {
  height: number;
  time: string;
  tray: ReactNode;
  dimmed?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="desktop" style={{ height }}>
      <div className="tray">
        <span>Outlook</span>
        <span>SAP GUI</span>
        <span>Teams</span>
        {tray}
        <span>{time}</span>
      </div>
      <div className="workspace" style={{ height: height - 30 }}>
        <div className="other-apps">Your other apps (email, SAP, Teams)</div>
        {dimmed && <div className="dim" />}
        {children}
      </div>
    </div>
  );
}

function CardHeader({ mark, title, sub, onDismiss }: { mark: ReactNode; title: ReactNode; sub: ReactNode; onDismiss?: () => void }) {
  return (
    <div className="row" style={{ gap: 10 }}>
      {mark}
      <div style={{ flex: 1, lineHeight: 1.2 }}>
        {title}
        <div className="small muted">{sub}</div>
      </div>
      {onDismiss && (
        <button type="button" className="icon-btn-x" aria-label="Dismiss" onClick={onDismiss}>
          ×
        </button>
      )}
    </div>
  );
}

const toastStyle = (pos: CSSProperties, width: number): CSSProperties => ({ ...pos, width });

/* ── 2a · Status ── */

export function CompanionStatus() {
  const [open, setOpen] = useState(true);
  return (
    <DesktopFrame height={490} time="07:12" tray={<TrayBadge state="calm" label="Amy · on track" />}>
      {open && (
        <Blueprint className="toast elev-lg" style={{ ...toastStyle({ right: 20, top: 12 }, 320), padding: '14px 16px', gap: 10 }}>
          <CardHeader
            mark={<AmyMark size={26} fontSize={15} variant="outline" />}
            title={<div className="heading" style={{ fontSize: 17 }}>All on track</div>}
            sub="Shift digest · hides in 8 s"
            onDismiss={() => setOpen(false)}
          />
          <div className="cells" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {[
              ['1,284', 'moving'],
              ['31', 'handled'],
              ['14', 'watching'],
            ].map(([n, l]) => (
              <div key={l} style={{ padding: '8px 10px' }}>
                <div className="num" style={{ fontSize: 20 }}>{n}</div>
                <div className="xsmall muted">{l}</div>
              </div>
            ))}
          </div>
          <div className="small muted">Quiet hours 22:00–06:00 · emergencies only</div>
        </Blueprint>
      )}
    </DesktopFrame>
  );
}

/* ── 2b · Risk ── */

export function CompanionRisk() {
  return (
    <DesktopFrame height={490} time="07:20" tray={<TrayBadge state="risk" label="Amy · 1 risk" />}>
      <Blueprint className="toast elev-lg" style={toastStyle({ right: 20, bottom: 20 }, 360)}>
        <div style={{ height: 6, background: 'repeating-linear-gradient(135deg, var(--color-accent-800) 0 3px, transparent 3px 7px)' }} />
        <div className="stack" style={{ padding: '14px 16px', gap: 10 }}>
          <CardHeader
            mark={<AmyMark size={26} fontSize={15} variant="solid" />}
            title={<div className="kicker" style={{ color: 'var(--color-accent-800)' }}>Risk · availability</div>}
            sub="PLR-47990 · Ocean → Rail"
            onDismiss={() => undefined}
          />
          <div className="heading" style={{ fontSize: 21, lineHeight: 1.15 }}>Newark port dwell will leave Raleigh short on Monday</div>
          <div className="cells" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div style={{ padding: '8px 10px' }}>
              <div className="xsmall muted">Impact in</div>
              <div className="num" style={{ fontSize: 20 }}>3 d 14 h</div>
            </div>
            <div style={{ padding: '8px 10px' }}>
              <div className="xsmall muted">At stake</div>
              <div className="num" style={{ fontSize: 20 }}>Line 3 batch</div>
            </div>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.45 }}>
            <b style={{ fontWeight: 500 }}>Amy suggests:</b> transfer 18 drums from Durham DC by road. $1,120 vs $9,400 to fly them.
          </div>
          <div className="row" style={{ gap: 8 }}>
            <Button variant="primary" marked style={{ flex: 1 }}>Approve transfer</Button>
            <Button>Snooze 4 h</Button>
            <Button variant="ghost" to="/">Open</Button>
          </div>
        </div>
      </Blueprint>
    </DesktopFrame>
  );
}

/* ── 2d · Risk, compact ── */

export function CompanionRiskCompact() {
  const [mode, setMode] = useState<'pending' | 'approved' | 'snoozed'>('pending');
  const snoozed = mode === 'snoozed';
  return (
    <DesktopFrame
      height={490}
      time="07:20"
      tray={snoozed ? <TrayBadge state="snoozed" label="Amy · 1 snoozed" /> : <TrayBadge state="risk" label="Amy · 1 risk" />}
    >
      {!snoozed && (
        <Blueprint className="toast elev-lg" style={toastStyle({ right: 20, bottom: 20 }, 320)}>
          <div style={{ height: 4, background: 'repeating-linear-gradient(135deg, var(--color-accent-800) 0 3px, transparent 3px 7px)' }} />
          <div className="stack" style={{ padding: '12px 14px', gap: 10 }}>
            <CardHeader
              mark={<AmyMark size={26} fontSize={15} variant="solid" />}
              title={<div className="heading" style={{ fontSize: 17 }}>Raleigh short Monday</div>}
              sub="Risk · PLR-47990 · Newark port dwell"
              onDismiss={() => setMode('snoozed')}
            />
            {mode === 'pending' ? (
              <div className="stack" style={{ gap: 10 }}>
                <div className="cells" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                  {[
                    ['3 d 14 h', 'to impact'],
                    ['Line 3', 'batch at stake'],
                    ['$1,120', 'vs $9,400 air'],
                  ].map(([n, l]) => (
                    <div key={l} style={{ padding: '8px 10px' }}>
                      <div className="num" style={{ fontSize: 20 }}>{n}</div>
                      <div className="xsmall muted">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="small muted-strong" style={{ lineHeight: 1.4 }}>
                  <b style={{ fontWeight: 500, color: 'var(--color-text)' }}>Amy suggests:</b> move 18 drums from Durham DC by road.
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <Button variant="primary" className="btn-sm" style={{ flex: 1 }} onClick={() => setMode('approved')}>Approve</Button>
                  <Button className="btn-sm" onClick={() => setMode('snoozed')}>Snooze 4 h</Button>
                  <Button variant="ghost" className="btn-sm" to="/">Open</Button>
                </div>
              </div>
            ) : (
              <div className="stack" style={{ gap: 8 }} role="status">
                <div className="small" style={{ padding: '8px 10px', background: 'var(--color-accent-100)', lineHeight: 1.4, color: 'var(--color-accent-900)' }}>
                  Transfer approved. Inventory is staging 18 drums at Durham DC. Amy will confirm pickup.
                </div>
                <div className="row small muted" style={{ justifyContent: 'space-between' }}>
                  <span>Hides in 8 s</span>
                  <Button variant="ghost" className="btn-sm" onClick={() => setMode('pending')}>Undo</Button>
                </div>
              </div>
            )}
          </div>
        </Blueprint>
      )}
      {snoozed && (
        <Blueprint className="toast row elev-md" style={{ ...toastStyle({ right: 20, bottom: 20 }, 320), flexDirection: 'row', padding: '10px 14px', gap: 10 }}>
          <span aria-hidden="true" style={{ width: 20, height: 20, flex: 'none', border: '1.5px dashed var(--color-accent-800)' }} />
          <div style={{ flex: 1, lineHeight: 1.25 }} role="status">
            <div style={{ fontSize: 13, fontWeight: 500 }}>Snoozed until 11:20</div>
            <div className="small muted">Amy re-checks the ETA before it comes back</div>
          </div>
          <Button variant="ghost" className="btn-sm" onClick={() => setMode('pending')}>Undo</Button>
        </Blueprint>
      )}
    </DesktopFrame>
  );
}

/* ── Emergency building blocks ── */

function EmergencyHeader({
  badge,
  kicker,
  reference,
  title,
  clock,
  facts,
  clockSize = 40,
}: {
  badge: string;
  kicker: string;
  reference: string;
  title: string;
  clock: string;
  facts: ReactNode;
  clockSize?: number;
}) {
  return (
    <div className="em-head">
      <div className="row" style={{ gap: 10 }}>
        <AmyMark size={badge === 'A' ? 28 : 24} fontSize={badge === 'A' ? 16 : 14} glyph={badge} />
        <div className="kicker kicker-light" style={{ flex: 1 }}>{kicker}</div>
        <span className="small" style={{ color: 'var(--color-accent-300)' }}>{reference}</span>
      </div>
      <div className="heading" style={{ fontSize: badge === 'A' ? 24 : 22, lineHeight: 1.1 }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, marginTop: 4 }}>
        <div>
          <div className="kicker kicker-light">Stability budget left</div>
          <div className="num" style={{ fontSize: clockSize, lineHeight: 1 }} role="timer" aria-label={`Stability budget left ${clock}`}>
            {clock}
          </div>
        </div>
        <div className="small" style={{ flex: 1, color: 'var(--color-accent-200)', lineHeight: 1.4 }}>{facts}</div>
      </div>
    </div>
  );
}

type Fix = { title: string; sub: string };
type Alt = { title: string; sub: string; to?: string };

function FixNow({ fix, alts, onApprove, footer }: { fix: Fix; alts: Alt[]; onApprove: () => void; footer: ReactNode }) {
  return (
    <div className="em-body">
      <div className="kicker">Fix it now</div>
      <Button variant="primary" marked className="em-primary" onClick={onApprove}>
        <span className="stack" style={{ alignItems: 'flex-start', gap: 2 }}>
          <span style={{ fontSize: 16 }}>{fix.title}</span>
          <span className="em-primary-sub">{fix.sub}</span>
        </span>
        <span style={{ fontSize: 13 }}>Approve ›</span>
      </Button>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {alts.map((a) => (
          <Button key={a.title} className="em-alt" to={a.to}>
            <span>{a.title}</span>
            <span className="em-alt-sub">{a.sub}</span>
          </Button>
        ))}
      </div>
      {footer}
    </div>
  );
}

function Executing({ steps, actions }: { steps: [string, string][]; actions: ReactNode }) {
  return (
    <div className="em-body" role="status">
      <div className="kicker">Approved · crew executing</div>
      {steps.map(([text, agent]) => (
        <div key={text} className="step-row">
          <span className="step-dot" aria-hidden="true" />
          <span>{text}</span>
          <span className="small muted">{agent}</span>
        </div>
      ))}
      {actions}
    </div>
  );
}

const MEM_FIX: Fix = { title: 'Cold room + corrected invoice', sub: 'Arrives Fri 08:40 · 52% budget kept · $640' };
const MEM_ALTS: Alt[] = [
  { title: 'Call MEM ramp lead', sub: 'Dana Ortiz · on shift' },
  { title: 'See all 3 options', sub: 'Expedite · Reship', to: '/decisions/PLR-48213' },
];
const MEM_FACTS = (
  <>
    9.8 °C now · 34 min above 8 °C
    <br />
    3 patient orders Fri, IU Health
  </>
);
const Backup = () => (
  <>
    No reply in <b style={{ color: 'var(--color-text)', fontWeight: 500 }}>15 min</b> → goes to your backup, Raj P.
  </>
);

/* ── 2c · Emergency ── */

export function CompanionEmergency() {
  const { decisionApproved: acted, setDecisionApproved } = useAmy();
  const [secs, resetClock] = useCountdown(20400);
  return (
    <DesktopFrame height={650} time="07:42" dimmed tray={<TrayBadge state="emergency" label="Amy · emergency" />}>
      <Blueprint
        as="section"
        aria-label="Emergency from Amy"
        className="toast elev-lg"
        style={{ ...toastStyle({ right: 20, top: 16 }, 420), borderColor: 'var(--color-accent-900)' }}
      >
        <EmergencyHeader
          badge="A"
          kicker="Emergency · product integrity"
          reference="PLR-48213"
          title="240 vials warming on the Memphis ramp during a customs hold"
          clock={formatClock(secs)}
          facts={MEM_FACTS}
        />
        {!acted ? (
          <FixNow
            fix={MEM_FIX}
            alts={MEM_ALTS}
            onApprove={() => setDecisionApproved(true)}
            footer={
              <>
                <input
                  type="text"
                  className="input"
                  aria-label="Tell Amy"
                  placeholder="Tell Amy… “hold until 10:00, then reship”"
                  style={{ fontSize: 13 }}
                />
                <div className="row small muted" style={{ justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--color-divider)', gap: 8, flexWrap: 'wrap' }}>
                  <span><Backup /></span>
                  <span>Snooze is off for emergencies</span>
                </div>
              </>
            }
          />
        ) : (
          <Executing
            steps={[
              ['Pallet moving to cold room Bay 4', 'Routing'],
              ['Corrected invoice filed with CBP', 'Documentation'],
              ['SAP ETA → Fri 08:40', 'Ordering'],
              ['QA review opened for 34 min excursion', 'Risk'],
            ]}
            actions={
              <>
                <div className="small" style={{ padding: '10px 12px', background: 'var(--color-accent-100)', color: 'var(--color-accent-900)' }}>
                  Signed · audit AR-2026-12-03-0142. Amy will check in when CBP releases.
                </div>
                <div className="row" style={{ gap: 8 }}>
                  <Button to="/shipments/PLR-48213" style={{ flex: 1 }}>Track in Polaris</Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setDecisionApproved(false);
                      resetClock();
                    }}
                  >
                    Reset demo
                  </Button>
                </div>
              </>
            }
          />
        )}
      </Blueprint>
    </DesktopFrame>
  );
}

/* ── 2e · Two emergencies at once ── */

function QueueRow({
  n,
  title,
  sub,
  clock,
  action,
  handed,
}: {
  n: string;
  title: string;
  sub: string;
  clock: string;
  action: ReactNode;
  handed?: boolean;
}) {
  return (
    <div
      className={`queue-row${handed ? '' : ' elev-md'}`}
      style={handed ? { background: 'var(--color-surface)', border: '1px dashed var(--color-neutral-500)' } : undefined}
    >
      <span
        aria-hidden="true"
        className="amy-mark"
        style={
          handed
            ? { width: 24, height: 24, fontSize: 14, border: '1.5px solid var(--color-accent-700)', color: 'var(--color-accent-800)' }
            : { width: 24, height: 24, fontSize: 14, background: n === '1' ? 'var(--color-accent-900)' : 'var(--color-accent-700)', color: 'var(--color-bg)' }
        }
      >
        {n}
      </span>
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{title}</div>
        <div className="small muted">{sub}</div>
      </div>
      <span className="num" style={{ fontSize: 18, color: handed ? 'var(--color-neutral-700)' : undefined }}>{clock}</span>
      {action}
    </div>
  );
}

export function CompanionEmergencyQueue() {
  const [front, setFront] = useState<'a' | 'b'>('a');
  const [doneA, setDoneA] = useState(false);
  const [doneB, setDoneB] = useState(false);
  const [handedB, setHandedB] = useState(false);
  const [secsA, resetA] = useCountdown(8100);
  const [secsB, resetB] = useCountdown(20400);
  const clockA = formatClock(secsA);
  const clockB = formatClock(secsB);

  const reset = () => {
    setFront('a');
    setDoneA(false);
    setDoneB(false);
    setHandedB(false);
    resetA();
    resetB();
  };

  const backupNote = (
    <div className="small muted" style={{ paddingTop: 8, borderTop: '1px solid var(--color-divider)' }}>
      <Backup />
    </div>
  );

  return (
    <DesktopFrame height={680} time="07:43" dimmed tray={<TrayBadge state="emergency" count={2} label="Amy · 2 emergencies" />}>
      <section aria-label="Emergency queue" className="stack" style={{ position: 'absolute', right: 20, top: 16, width: 420, gap: 8 }}>
        <div className="queue-row elev-lg" style={{ borderColor: 'var(--color-accent-900)', padding: '10px 14px' }}>
          <AmyMark size={26} fontSize={15} variant="inverse" />
          <div style={{ flex: 1, lineHeight: 1.25 }}>
            <div className="heading" style={{ fontSize: 17 }}>2 emergencies · ranked by time to impact</div>
            <div className="small muted">Amy brings the next one forward when you act on this one.</div>
          </div>
        </div>

        {front === 'a' ? (
          <Blueprint className="stack elev-lg" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-accent-900)' }}>
            <EmergencyHeader
              badge="1"
              kicker="1 of 2 · product integrity · last mile"
              reference="PLR-48261"
              title="Courier van reefer failed outside IND, 60 vials at 8.6 °C"
              clock={clockA}
              clockSize={36}
              facts={
                <>
                  Van 14 km from receiver
                  <br />2 patient orders today
                </>
              }
            />
            {!doneA ? (
              <FixNow
                fix={{ title: 'Swap to backup van from IND station', sub: 'Arrives 10:05 · 70% budget kept · $380' }}
                alts={[
                  { title: 'Call the driver', sub: 'Van 7 · pulled over' },
                  { title: 'See all options', sub: 'Re-ice · Return to station' },
                ]}
                onApprove={() => {
                  setDoneA(true);
                  if (!doneB && !handedB) setFront('b');
                }}
                footer={backupNote}
              />
            ) : (
              <Executing
                steps={[
                  ['Backup van leaving IND station', 'Routing'],
                  ['Receiver told new ETA 10:05', 'Ordering'],
                ]}
                actions={
                  <div className="row" style={{ justifyContent: 'flex-end' }}>
                    <Button variant="ghost" onClick={reset}>Reset demo</Button>
                  </div>
                }
              />
            )}
          </Blueprint>
        ) : (
          <QueueRow
            n="1"
            title="Reefer failed outside IND"
            sub={`PLR-48261 · ${doneA ? 'Approved · backup van dispatched' : 'Waiting on you'}`}
            clock={clockA}
            action={<Button className="btn-sm" onClick={() => setFront('a')}>Open</Button>}
          />
        )}

        {front === 'b' ? (
          <Blueprint className="stack elev-lg" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-accent-900)' }}>
            <EmergencyHeader
              badge="2"
              kicker="2 of 2 · product integrity · customs hold"
              reference="PLR-48213"
              title="240 vials warming on the Memphis ramp during a customs hold"
              clock={clockB}
              clockSize={36}
              facts={MEM_FACTS}
            />
            {!doneB ? (
              <FixNow fix={MEM_FIX} alts={MEM_ALTS} onApprove={() => setDoneB(true)} footer={backupNote} />
            ) : (
              <Executing
                steps={[
                  ['Pallet moving to cold room Bay 4', 'Routing'],
                  ['Corrected invoice filed with CBP', 'Documentation'],
                ]}
                actions={
                  <div className="row" style={{ gap: 8 }}>
                    <Button to="/shipments/PLR-48213" style={{ flex: 1 }}>Track in Polaris</Button>
                    <Button variant="ghost" onClick={reset}>Reset demo</Button>
                  </div>
                }
              />
            )}
          </Blueprint>
        ) : handedB ? (
          <QueueRow
            n="2"
            handed
            title="With Raj P., your backup"
            sub="PLR-48213 · you stay copied on every step"
            clock={clockB}
            action={<Button variant="ghost" className="btn-sm" onClick={() => setHandedB(false)}>Take back</Button>}
          />
        ) : (
          <>
            <QueueRow
              n="2"
              title="240 vials on the Memphis ramp"
              sub={`PLR-48213 · ${doneB ? 'Approved · crew executing' : 'Queued behind 1'}`}
              clock={clockB}
              action={<Button className="btn-sm" onClick={() => setFront('b')}>Open</Button>}
            />
            {!doneB && (
              <div className="row small" style={{ gap: 10, padding: '8px 12px', background: 'var(--color-accent-100)', color: 'var(--color-accent-900)' }}>
                <span style={{ flex: 1 }}>You can't work both at once. Raj P. (backup) is free and can take this one.</span>
                <Button className="btn-sm" style={{ background: 'var(--color-bg)' }} onClick={() => setHandedB(true)}>Give to Raj P.</Button>
              </div>
            )}
          </>
        )}
      </section>
    </DesktopFrame>
  );
}

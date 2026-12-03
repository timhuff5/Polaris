import { Link } from 'react-router-dom';
import { DECISION_PLAN } from '../data';
import { useAmy } from '../state/amy';
import { Blueprint, Button, Tag } from '../components/ui';

type Option = {
  key: 'A' | 'B' | 'C';
  title: string;
  kind: string;
  arrives: string;
  budget: string;
  cost: string;
  orders: string;
  note: string;
  risk: string;
  recommended?: boolean;
};

const OPTIONS: Option[] = [
  {
    key: 'A',
    title: 'Cold room + corrected invoice',
    kind: 'Intervene · Transit, Documentation',
    arrives: 'Fri 08:40',
    budget: '52%',
    cost: '$640',
    orders: '3 / 3',
    note: 'MEM Bay 4 confirmed free until 22:00. FedEx leg, acts directly.',
    risk: 'Risk: CBP release slips past 15:00 (12% on this lane).',
    recommended: true,
  },
  {
    key: 'B',
    title: 'Expedite by air after release',
    kind: 'Reroute · Routing',
    arrives: 'Thu 21:15',
    budget: '31%',
    cost: '$4,180',
    orders: '3 / 3',
    note: 'Faster, but the pallet keeps warming during the hold.',
    risk: 'Still depends on the same CBP release.',
  },
  {
    key: 'C',
    title: 'Reship from Louisville, quarantine this lot',
    kind: 'Reship · Inventory, Ordering, Returns',
    arrives: 'Fri 10:30',
    budget: '96%',
    cost: '$2,950',
    orders: '2 / 3',
    note: 'Misses the 10:00 promise and drops Louisville to 0.8 days cover.',
    risk: '240 vials go to QA disposition.',
  },
];

function OptionCard({ o }: { o: Option }) {
  return (
    <Blueprint
      as="article"
      className="stack"
      style={o.recommended ? { borderColor: 'var(--color-accent)', borderWidth: 2 } : undefined}
    >
      {o.recommended ? (
        <div className="option-band" style={{ background: 'var(--color-accent)', color: 'var(--color-bg)' }}>Amy recommends · {o.key}</div>
      ) : (
        <div className="option-band" style={{ borderBottom: '1px solid var(--color-divider)', color: 'var(--color-neutral-700)' }}>{o.key}</div>
      )}
      <div style={{ padding: 16 }}>
        <h2 className="heading" style={{ fontSize: 24, lineHeight: 1.1, margin: 0 }}>{o.title}</h2>
        <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>{o.kind}</div>
      </div>
      <div className="option-metrics">
        <div><div className="small muted">Arrives IND</div><div className="num">{o.arrives}</div></div>
        <div><div className="small muted">Budget at arrival</div><div className="num">{o.budget}</div></div>
        <div><div className="small muted">Cost</div><div className="num">{o.cost}</div></div>
        <div><div className="small muted">Orders protected</div><div className="num">{o.orders}</div></div>
      </div>
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--color-divider)', fontSize: 13, lineHeight: 1.45 }}>
        {o.note} <span className="muted">{o.risk}</span>
      </div>
    </Blueprint>
  );
}

export function DecisionPage() {
  const { decisionApproved: ok, setDecisionApproved } = useAmy();

  return (
    <>
      <div className="page-head">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Command</Link> / Decision 01 / <Link to="/shipments/PLR-48213">PLR-48213</Link>
        </nav>
        <h1 className="page-title">Protect lot A-7713 at Memphis</h1>
        <p className="lede">Three responses Amy's crew can actually execute. Ranked by patient orders protected, then product kept, then cost.</p>
      </div>

      <div className="options">
        {OPTIONS.map((o) => (
          <OptionCard key={o.key} o={o} />
        ))}
      </div>

      <div className="decision-foot">
        <div style={{ minWidth: 0 }}>
          <h2 className="heading" style={{ fontSize: 20, margin: '0 0 6px' }}>When you approve A, the crew will</h2>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr><th style={{ width: 36 }}>#</th><th>Action</th><th>System</th><th>Mode</th><th>Status</th></tr>
              </thead>
              <tbody>
                {DECISION_PLAN.map((step, i) => (
                  <tr key={step.action}>
                    <td className="heading" style={{ fontSize: 18, fontWeight: 400 }}>{i + 1}</td>
                    <td>
                      {step.action}
                      <div className="small muted">{step.agent}</div>
                    </td>
                    <td className="muted-strong">{step.system}</td>
                    <td><Tag tone="outline">{step.mode}</Tag></td>
                    <td style={{ color: 'var(--color-accent-800)' }} aria-live="polite">{ok ? step.done : 'Ready'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Blueprint className="stack" style={{ padding: 20, gap: 12, alignSelf: 'start' }}>
          {!ok ? (
            <form
              className="stack"
              style={{ gap: 12 }}
              onSubmit={(e) => {
                e.preventDefault();
                setDecisionApproved(true);
              }}
            >
              <h2 className="heading" style={{ fontSize: 22, margin: 0 }}>Sign to approve A</h2>
              <div className="field">
                <label htmlFor="sig-meaning">Meaning of signature</label>
                <input id="sig-meaning" className="input" type="text" defaultValue="Approve intervention: logistics" />
              </div>
              <div className="field">
                <label htmlFor="sig-pass">Password (21 CFR Part 11)</label>
                <input id="sig-pass" className="input" type="password" autoComplete="current-password" style={{ letterSpacing: '.3em' }} />
              </div>
              <div className="small muted">
                Signed as Michelle Quintanilla, Logistics Manager. Amy's reasoning and the 3 options are attached to the record.
              </div>
              <div className="row" style={{ gap: 8 }}>
                <Button type="submit" variant="primary" marked style={{ flex: 1, height: 40, fontSize: 15 }}>
                  Approve &amp; sign
                </Button>
                <Button style={{ height: 40 }}>Choose B or C</Button>
              </div>
            </form>
          ) : (
            <div className="stack" style={{ gap: 12 }} role="status">
              <div className="kicker">Approved · 07:46 CST</div>
              <h2 className="heading" style={{ fontSize: 22, margin: 0 }}>Crew is executing. Amy will report back when CBP releases.</h2>
              <div className="note">
                Audit record AR-2026-12-03-0142
                <br />
                Immutable · signed · exportable for QA
              </div>
              <div className="row" style={{ gap: 8 }}>
                <Button to="/shipments/PLR-48213" style={{ flex: 1 }}>Track shipment</Button>
                <Button variant="ghost" onClick={() => setDecisionApproved(false)}>Reset demo</Button>
              </div>
            </div>
          )}
        </Blueprint>
      </div>
    </>
  );
}

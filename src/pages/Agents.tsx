import { CREW, RIGHTS } from '../data';
import { AUTONOMY_MODES, autonomyLevel, useAmy } from '../state/amy';
import { AgentCode, AmyMark, Blueprint, Tag } from '../components/ui';

export function AgentsPage() {
  const { autonomy, setAutonomy } = useAmy();
  const mode = autonomyLevel(autonomy);
  const mark = (on: boolean) => (on ? <span aria-label="Yes">●</span> : <span aria-label="No">–</span>);

  return (
    <div className="agents-grid">
      <section className="org-canvas" aria-labelledby="crew-title">
        <h1 id="crew-title" style={{ fontSize: 40, margin: '0 0 4px' }}>Agent crew</h1>
        <p className="lede" style={{ maxWidth: 620 }}>
          Amy splits every event across three supporting agents. Each owns an outcome from the research (integrity, availability, balance) and
          directs specialists underneath.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
          <Blueprint
            className="row"
            style={{ width: 360, maxWidth: '100%', padding: 16, gap: 14, background: 'var(--color-accent-900)', color: 'var(--color-bg)', borderColor: 'var(--color-accent-900)' }}
          >
            <AmyMark size={48} fontSize={26} />
            <div>
              <div className="heading" style={{ fontSize: 24, lineHeight: 1 }}>Amy</div>
              <div style={{ fontSize: 13, color: 'var(--color-accent-300)' }}>Orchestrator · talks to you · 3 decisions open</div>
            </div>
          </Blueprint>
        </div>
        <div className="org-v" style={{ height: 28 }} aria-hidden="true" />
        <div className="org-wire" style={{ margin: '0 calc(100% / 6)', height: 1 }} aria-hidden="true" />
        <div className="org-row">
          {CREW.map((agent) => (
            <div key={agent.code} className="org-col">
              <div className="org-v" style={{ height: 20 }} aria-hidden="true" />
              <Blueprint style={{ width: '100%', padding: 14, background: 'var(--color-bg)' }}>
                <div className="row" style={{ gap: 10 }}>
                  <AgentCode code={agent.code} size={36} variant="solid" />
                  <div>
                    <h2 className="heading" style={{ fontSize: 20, lineHeight: 1.05, margin: 0 }}>{agent.name}</h2>
                    <div className="small muted">{agent.role}</div>
                  </div>
                </div>
                <div className="small" style={{ marginTop: 10, color: 'var(--color-accent-800)' }}>Protects: {agent.protects}</div>
                <div
                  className="small muted"
                  style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, paddingTop: 8, borderTop: '1px solid var(--color-divider)' }}
                >
                  <span>{agent.actions} actions</span>
                  <span>{agent.accepted} accepted</span>
                </div>
              </Blueprint>
              <div className="org-v" style={{ height: 16 }} aria-hidden="true" />
              <div className="specialists">
                {agent.specialists.map((s) => (
                  <div key={s.name} className="specialist">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span className="heading" style={{ fontSize: 17 }}>{s.name}</span>
                      <Tag>{s.right}</Tag>
                    </div>
                    <div className="muted-strong" style={{ fontSize: 13, lineHeight: 1.35, marginTop: 2 }}>{s.status}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="rights" aria-labelledby="rights-title">
        <div>
          <h2 id="rights-title" className="heading" style={{ fontSize: 22, margin: 0 }}>Decision rights</h2>
          <div className="muted" style={{ fontSize: 13 }}>
            Current mode: <b style={{ color: 'var(--color-text)', fontWeight: 500 }}>{autonomy}</b>. A person signs every consequential action; agents
            never change planning parameters.
          </div>
        </div>
        <fieldset className="seg" style={{ margin: 0, padding: 0, flexWrap: 'wrap' }}>
          <legend className="sr-only">Amy's autonomy</legend>
          {AUTONOMY_MODES.map((m) => (
            <label key={m} className="seg-opt">
              <input type="radio" name="autonomy" value={m} checked={autonomy === m} onChange={() => setAutonomy(m)} />
              {m}
            </label>
          ))}
        </fieldset>
        <div className="table-scroll">
          <table className="table" style={{ fontSize: 13 }}>
            <thead>
              <tr>
                <th>Action</th>
                <th style={{ textAlign: 'center' }}>Draft</th>
                <th style={{ textAlign: 'center' }}>Approve</th>
                <th style={{ textAlign: 'center' }}>Under rules</th>
              </tr>
            </thead>
            <tbody>
              {RIGHTS.map((r) => (
                <tr key={r.action}>
                  <td>
                    {r.action}
                    <div className="xsmall muted">{r.owner}</div>
                  </td>
                  <td style={{ textAlign: 'center' }}>{mark(true)}</td>
                  <td style={{ textAlign: 'center' }}>{mark(mode >= 1)}</td>
                  <td style={{ textAlign: 'center' }}>{mark(r.rules && mode === 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Blueprint className="stack" style={{ padding: '14px 16px', gap: 6 }}>
          <div className="kicker">Guardrails</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>
            FedEx legs: act directly. Other carriers: send instruction, track confirmation.
            <br />
            No recommendation unless the site's capability map says it can be done.
            <br />
            Every step signed and timestamped (21 CFR Part 11).
          </div>
        </Blueprint>
      </aside>
    </div>
  );
}

import type { ReactNode } from 'react';
import {
  CompanionEmergency,
  CompanionEmergencyQueue,
  CompanionRisk,
  CompanionRiskCompact,
  CompanionStatus,
} from '../components/Companion';

function Item({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <figure className="companion-item" id={id}>
      <figcaption className="heading" style={{ fontSize: 18, color: 'var(--color-text)', margin: 0 }}>{title}</figcaption>
      {children}
    </figure>
  );
}

/** The Amy companion: a background app that surfaces over whatever you're working in, only when it matters. */
export function CompanionGallery() {
  return (
    <div className="companion-gallery">
      <div>
        <h1 className="page-title" style={{ marginTop: 0 }}>Amy companion</h1>
        <p className="lede">A background app that sits in the tray and surfaces over whatever you're working in, only when it matters.</p>
      </div>
      <div className="companion-grid">
        <Item id="status" title="2a · Status: tray glyph, quiet digest"><CompanionStatus /></Item>
        <Item id="risk" title="2b · Risk: docked card, snooze or act"><CompanionRisk /></Item>
        <Item id="emergency" title="2c · Emergency: takes focus, live clock"><CompanionEmergency /></Item>
        <aside className="companion-legend" aria-label="Escalation levels">
          <p><b>Status · stays in the tray</b><br />Nothing needs you. Amy shows a glyph and a one-line count. A digest appears once per shift and hides after 8 s.</p>
          <p><b>Risk · slides in, can wait</b><br />There's still time before impact (more than 24 h). A card docks bottom-right with one recommendation. You can snooze it, and Amy re-checks before it comes back.</p>
          <p style={{ margin: 0 }}><b>Emergency · takes focus</b><br />Less than 6 h until product or patients are affected. Amy opens a panel above other windows with a live clock and actions you can do in one tap. If you don't respond, it goes to your backup.</p>
        </aside>
        <Item id="risk-compact" title="2d · Risk, compact: digest-sized card"><CompanionRiskCompact /></Item>
        <Item id="emergency-queue" title="2e · Two emergencies at once: stacked queue"><CompanionEmergencyQueue /></Item>
      </div>
    </div>
  );
}

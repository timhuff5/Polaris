# Polaris

React + Vite + TypeScript build of the "Polaris Amy Mockups" design canvas.

```bash
npm install
npm run dev
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | 1a · Command: Amy's morning brief |
| `/shipments/PLR-48213` | 1b · Shipment journey |
| `/agents` | 1c · Agent crew & decision rights (autonomy control) |
| `/decisions/PLR-48213` | 1d · Decision & sign-off |
| `/companion` | 2a–2e · Amy companion tray states |

## Structure

- `src/styles/industry.css`: the Industry design system (tokens + `.btn`, `.tag`, `.table`, `.blueprint`, etc.), copied from the canvas
- `src/styles/app.css`: layout and screen patterns, plus breakpoints down to phone width
- `src/components/ui.tsx`: `Blueprint`, `Button`, `Tag`, `AmyMark`, `AgentCode`, `Metric`
- `src/components/Companion.tsx`: desktop frame, tray badge and the five companion states
- `src/state/amy.tsx`: shared autonomy mode and decision-approval state, countdown hook
- `src/data.ts`: the PLR-48213 sample scenario

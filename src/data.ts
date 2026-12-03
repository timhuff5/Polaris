/** Sample scenario shared by every screen: shipment PLR-48213, lot A-7713, held by CBP at Memphis. */

export type Specialist = { name: string; status: string; right: 'Approve' | 'Draft' | 'Rules' };
export type SupportingAgent = {
  code: string;
  name: string;
  role: string;
  protects: string;
  actions: string;
  accepted: string;
  specialists: Specialist[];
};

export const CREW: SupportingAgent[] = [
  {
    code: 'TR',
    name: 'Transit',
    role: 'Logistics / Transportation',
    protects: 'integrity in motion',
    actions: '1,912',
    accepted: '94%',
    specialists: [
      { name: 'Routing', status: 'Holding MEM cold room Bay 4', right: 'Approve' },
      { name: 'Packaging', status: 'Winter lane advice · 12 lanes', right: 'Draft' },
      { name: 'Documentation', status: 'Corrected invoice CI-88120 drafted', right: 'Rules' },
    ],
  },
  {
    code: 'PL',
    name: 'Planner',
    role: 'Inventory / Planner',
    protects: 'availability',
    actions: '2,104',
    accepted: '89%',
    specialists: [
      { name: 'Ordering', status: '2 PO ETAs re-dated in SAP', right: 'Rules' },
      { name: 'Inventory', status: 'Cover check · 41 sites', right: 'Approve' },
    ],
  },
  {
    code: 'PI',
    name: 'Integrity',
    role: 'Product Integrity / Value',
    protects: 'product value',
    actions: '890',
    accepted: '97%',
    specialists: [
      { name: 'Risk', status: 'Stability budget · lot A-7713', right: 'Draft' },
      { name: 'Returns', status: '6 returned units to quarantine', right: 'Approve' },
    ],
  },
];

export const ACTIVITY = [
  { time: '07:41', agent: 'Risk', text: 'Stability budget for lot A-7713 runs out in 5 h 40 m at hold temperature.' },
  { time: '07:39', agent: 'Documentation', text: 'HS code mismatch on invoice CI-88120. Corrected draft ready for CBP.' },
  { time: '07:36', agent: 'Routing', text: 'MEM cold room Bay 4 can take 1 pallet until 22:00.' },
  { time: '07:30', agent: 'Inventory', text: 'IU Health Indianapolis: 2.1 days cover, 3 patient orders Friday.' },
  { time: '07:12', agent: 'Ordering', text: 'Pushed revised ETA for PO 4500213 to SAP. Within cover, no alert.' },
  { time: '06:58', agent: 'Packaging', text: 'Switched 4 Phoenix lanes to 96 h passive shippers for the cold snap.' },
];

export const DECISION_PLAN = [
  { action: 'Move pallet to cold room Bay 4', agent: 'Routing', system: 'FedEx MEM ops', mode: 'Act directly', done: 'Done 07:52' },
  { action: 'Submit corrected invoice CI-88120-R1', agent: 'Documentation', system: 'Broker · CBP ACE', mode: 'Staged', done: 'Filed 07:49' },
  { action: 'Update inbound delivery ETA → Fri 08:40', agent: 'Ordering', system: 'SAP S/4HANA', mode: 'Write-back', done: 'Written' },
  { action: 'Open QA review: 34 min above 8 °C', agent: 'Risk', system: 'QMS', mode: 'Record', done: 'Opened' },
];

/** Rows of the decision-rights matrix. `rules` marks actions that may run under rules at the highest autonomy. */
export const RIGHTS = [
  { action: 'Update ETA in SAP', owner: 'Ordering', rules: true },
  { action: 'Complete customs documents', owner: 'Documentation', rules: true },
  { action: 'Packaging change by season', owner: 'Packaging', rules: false },
  { action: 'Cold room / re-ice request', owner: 'Routing', rules: false },
  { action: 'Reroute or expedite', owner: 'Routing', rules: false },
  { action: 'Stock transfer (STO)', owner: 'Inventory', rules: false },
  { action: 'Quarantine & disposition', owner: 'Risk · Returns', rules: false },
];

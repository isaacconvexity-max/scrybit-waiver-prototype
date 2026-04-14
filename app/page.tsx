'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Ban,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Filter,
  Lock,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

type RequestItem = {
  id: string;
  targetType: 'User' | 'Organization' | 'Region';
  targetName: string;
  duration: string;
  reason: string;
  approvalModel: 'Single Approval' | 'Dual Approval';
  status:
    | 'Draft'
    | 'Submitted'
    | 'Pending Compliance'
    | 'Active'
    | 'Revoked'
    | 'Expired'
    | 'Rejected';
  createdBy: string;
  adminApprover: string;
  complianceApprover: string;
  startDate: string;
  endDate: string;
  region: string;
  risk: 'Low' | 'Medium' | 'High';
};

const initialRequests: RequestItem[] = [
  {
    id: 'WVR-2026-001',
    targetType: 'Organization',
    targetName: 'Atlas Capital Ltd',
    duration: '6 months',
    reason: 'Strategic partner onboarding accommodation',
    approvalModel: 'Dual Approval',
    status: 'Pending Compliance',
    createdBy: 'Isaac Adams',
    adminApprover: 'Operations Admin B',
    complianceApprover: '-',
    startDate: '2026-04-15',
    endDate: '2026-10-15',
    region: '-',
    risk: 'Medium',
  },
  {
    id: 'WVR-2026-002',
    targetType: 'Region',
    targetName: 'Ukraine',
    duration: '3 months',
    reason: 'Country-related service enablement',
    approvalModel: 'Dual Approval',
    status: 'Active',
    createdBy: 'Ops Manager A',
    adminApprover: 'Admin Peer C',
    complianceApprover: 'Compliance Lead',
    startDate: '2026-04-01',
    endDate: '2026-07-01',
    region: 'Ukraine',
    risk: 'High',
  },
  {
    id: 'WVR-2026-003',
    targetType: 'User',
    targetName: 'Mary Oduro',
    duration: '1 month',
    reason: 'Compliance-driven onboarding accommodation',
    approvalModel: 'Single Approval',
    status: 'Submitted',
    createdBy: 'Platform Admin A',
    adminApprover: '-',
    complianceApprover: 'N/A',
    startDate: '2026-04-20',
    endDate: '2026-05-20',
    region: '-',
    risk: 'Low',
  },
  {
    id: 'WVR-2026-004',
    targetType: 'Organization',
    targetName: 'Nova Treasury',
    duration: '12 months',
    reason: 'Management-approved intervention',
    approvalModel: 'Dual Approval',
    status: 'Revoked',
    createdBy: 'Isaac Adams',
    adminApprover: 'Admin Peer D',
    complianceApprover: 'Compliance Lead',
    startDate: '2026-01-01',
    endDate: '2027-01-01',
    region: '-',
    risk: 'High',
  },
];

const auditRows = [
  ['Created', 'WVR-2026-001', 'Isaac Adams', '2026-04-10 09:12 UTC', 'Reason code captured'],
  ['Admin Approved', 'WVR-2026-001', 'Operations Admin B', '2026-04-10 11:03 UTC', 'Peer approval only'],
  ['Compliance Approved', 'WVR-2026-002', 'Compliance Lead', '2026-04-01 08:14 UTC', 'Activated'],
  ['Revoked', 'WVR-2026-004', 'Compliance Lead', '2026-04-06 16:22 UTC', 'Policy update'],
  ['Failure Logged', 'WVR-2026-003', 'System', '2026-04-11 14:06 UTC', 'Audit persistence blocked state change'],
];

const durationOptions = ['1 month', '2 months', '3 months', '4 months', '5 months', '6 months', '12 months'];

function cls(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(' ');
}

function StatusBadge({ status }: { status: RequestItem['status'] }) {
  const styles: Record<RequestItem['status'], string> = {
    Draft: 'bg-slate-100 text-slate-700',
    Submitted: 'bg-amber-100 text-amber-800',
    'Pending Compliance': 'bg-violet-100 text-violet-800',
    Active: 'bg-emerald-100 text-emerald-800',
    Revoked: 'bg-rose-100 text-rose-800',
    Expired: 'bg-slate-200 text-slate-700',
    Rejected: 'bg-red-100 text-red-800',
  };
  return <span className={cls('pill', styles[status])}>{status}</span>;
}

function MetricCard({ title, value, note, icon: Icon }: { title: string; value: string | number; note: string; icon: any }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{note}</p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3">
          <Icon className="h-5 w-5 text-slate-700" />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

export default function Page() {
  const [tab, setTab] = useState<'overview' | 'create' | 'approval' | 'audit' | 'reports' | 'userflow'>('overview');
  const [requests, setRequests] = useState<RequestItem[]>(initialRequests);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [targetType, setTargetType] = useState<RequestItem['targetType']>('User');
  const [targetName, setTargetName] = useState('');
  const [duration, setDuration] = useState('3 months');
  const [reason, setReason] = useState('');
  const [approvalModel, setApprovalModel] = useState<RequestItem['approvalModel']>('Dual Approval');
  const [failClosed, setFailClosed] = useState(true);
  const [previewState, setPreviewState] = useState<'normal' | 'waived' | 'service-failure' | 'pending-approval'>('waived');
  const [selected, setSelected] = useState<RequestItem>(initialRequests[0]);

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      const hit = `${r.id} ${r.targetName} ${r.reason}`.toLowerCase().includes(query.toLowerCase());
      const statusHit = statusFilter === 'all' ? true : r.status === statusFilter;
      return hit && statusHit;
    });
  }, [requests, query, statusFilter]);

  const stats = useMemo(
    () => ({
      active: requests.filter((r) => r.status === 'Active').length,
      expiring: requests.filter((r) => r.status === 'Active' || r.status === 'Pending Compliance').length,
      revoked: requests.filter((r) => r.status === 'Revoked').length,
      pending: requests.filter((r) => ['Submitted', 'Pending Compliance'].includes(r.status)).length,
    }),
    [requests],
  );

  const makeRequest = (asDraft: boolean) => {
    const item: RequestItem = {
      id: `WVR-2026-00${requests.length + 1}`,
      targetType,
      targetName: targetName || 'New Target',
      duration,
      reason: reason || 'Reason pending',
      approvalModel,
      status: asDraft ? 'Draft' : approvalModel === 'Dual Approval' ? 'Pending Compliance' : 'Submitted',
      createdBy: 'Current Admin',
      adminApprover: asDraft ? '-' : approvalModel === 'Dual Approval' ? 'Peer Admin Pending' : '-',
      complianceApprover: approvalModel === 'Dual Approval' ? '-' : 'N/A',
      startDate: '2026-04-20',
      endDate: '2026-07-20',
      region: targetType === 'Region' ? targetName || 'Pending Region' : '-',
      risk: approvalModel === 'Dual Approval' ? 'High' : 'Low',
    };
    setRequests([item, ...requests]);
    setSelected(item);
    setTab(asDraft ? 'overview' : 'approval');
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 p-6">
        <aside className="col-span-12 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm lg:col-span-3">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="rounded-2xl bg-white/10 p-2"><ShieldCheck className="h-6 w-6" /></div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Scrybit</p>
              <h1 className="text-lg font-semibold">Waiver Control Center</h1>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            {[
              ['overview', 'Overview', Activity],
              ['create', 'Create Waiver', FileText],
              ['approval', 'Approval Queue', CheckCircle2],
              ['audit', 'Audit & Ledger', Lock],
              ['reports', 'Reports', Scale],
              ['userflow', 'Failure & User Impact', AlertTriangle],
            ].map(([value, label, Icon]: any) => (
              <button
                key={value}
                onClick={() => setTab(value)}
                className={cls(
                  'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left',
                  tab === value ? 'bg-slate-100' : 'hover:bg-slate-50',
                )}
              >
                <div className="flex items-center gap-3 text-sm font-medium">
                  <Icon className="h-4 w-4" />
                  {label}
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="card mt-5 bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">Policy Rules</p>
            <ul className="mt-4 space-y-2 text-sm text-indigo-50">
              <li>• Waiver is 100% only</li>
              <li>• No partial waivers</li>
              <li>• No automatic waivers</li>
              <li>• Time-bound durations only</li>
              <li>• Audit-first, fail-closed design</li>
            </ul>
          </div>
        </aside>

        <section className="col-span-12 space-y-6 lg:col-span-9">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard title="Active Waivers" value={stats.active} note="Current live waivers in force" icon={ShieldCheck} />
            <MetricCard title="Pending Review" value={stats.pending} note="Requires approval action" icon={Clock3} />
            <MetricCard title="Revoked" value={stats.revoked} note="Closed with traceable reason" icon={Ban} />
            <MetricCard title="Audit Readiness" value="100%" note="Immutable, exportable logs required" icon={Lock} />
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-2 shadow-sm">
            {[
              ['overview', 'Overview'],
              ['create', 'Create'],
              ['approval', 'Approval'],
              ['audit', 'Audit'],
              ['reports', 'Reports'],
              ['userflow', 'User Impact'],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setTab(value as any)}
                className={cls(
                  'rounded-xl px-4 py-2 text-sm font-medium',
                  tab === value ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="card xl:col-span-2 p-6">
                  <SectionTitle
                    title="Waiver lifecycle & operational visibility"
                    description="Standalone but integrated with subscription management, billing, RBAC, audit, and compliance reporting."
                  />
                  <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-7">
                    {['Draft', 'Submitted', 'Approved (Admin)', 'Pending Compliance', 'Active', 'Expired', 'Revoked'].map((state, i) => (
                      <motion.div
                        key={state}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center"
                      >
                        <p className="text-xs text-slate-500">State</p>
                        <p className="mt-2 text-sm font-semibold">{state}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-3xl border border-slate-200 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><RefreshCw className="h-4 w-4" /> Flow logic</div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-6 text-sm">
                      {[
                        'Admin creates request',
                        'Approval path selected',
                        'Policy engine validates target + duration',
                        'Billing checks active waiver',
                        'Waiver applied or billing proceeds',
                        'Audit and expiry tracked',
                      ].map((item) => (
                        <div key={item} className="rounded-2xl bg-slate-100 p-4">{item}</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card p-6">
                  <SectionTitle
                    title="Current selected request"
                    description="Detailed inspection panel for admin, compliance, and operations."
                  />
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-lg font-semibold">{selected.id}</p>
                    <StatusBadge status={selected.status} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    {[
                      ['Target', selected.targetName],
                      ['Type', selected.targetType],
                      ['Duration', selected.duration],
                      ['Approval Model', selected.approvalModel],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-2xl bg-slate-50 p-3"><p className="text-slate-500">{k}</p><p className="font-medium">{v}</p></div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl border border-slate-200 p-3 text-sm">
                    <p className="mb-1 text-slate-500">Reason</p>
                    <p>{selected.reason}</p>
                  </div>
                  <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    <p className="font-semibold">Billing effect</p>
                    <p className="mt-1">If active, the platform applies a 100% waiver, skips billing completely, records a zero-amount ledger entry, and does not invoke Stripe / Maple.</p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <SectionTitle title="System alignment across Scrybit" description="Visualized component relationship from the documentation." />
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-6">
                  {[
                    ['Subscription Management', Wallet],
                    ['Billing Engine', Wallet],
                    ['User / Org Management', Building2],
                    ['RBAC / Admin Console', Lock],
                    ['Audit & Ledger', FileText],
                    ['Compliance Reporting', Scale],
                  ].map(([label, Icon]: any, idx) => (
                    <div key={label} className="rounded-3xl border border-slate-200 p-4 text-center shadow-sm">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100"><Icon className="h-5 w-5 text-slate-700" /></div>
                      <p className="mt-3 text-sm font-semibold">{label}</p>
                      {idx < 5 && <p className="mt-2 text-xs text-slate-400">Integrated</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'create' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="card xl:col-span-2 p-6">
                <SectionTitle
                  title="Create waiver request"
                  description="Admin-controlled, policy-driven exception workflow. No promotional discounting or self-service waiver path."
                />
                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field label="Target Type">
                    <select value={targetType} onChange={(e) => setTargetType(e.target.value as RequestItem['targetType'])} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400">
                      <option value="User">Individual User</option>
                      <option value="Organization">Organization / Account</option>
                      <option value="Region">Defined Region</option>
                    </select>
                  </Field>
                  <Field label="Approval Model">
                    <select value={approvalModel} onChange={(e) => setApprovalModel(e.target.value as RequestItem['approvalModel'])} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400">
                      <option value="Single Approval">Single-Step Approval (Admin Only)</option>
                      <option value="Dual Approval">Dual-Approval (Admin + Compliance)</option>
                    </select>
                  </Field>
                  <Field label="Target Selector">
                    <input value={targetName} onChange={(e) => setTargetName(e.target.value)} placeholder={targetType === 'Region' ? 'e.g. Ukraine' : targetType === 'Organization' ? 'e.g. Atlas Capital Ltd' : 'Search user name / ID'} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400" />
                  </Field>
                  <Field label="Duration">
                    <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400">
                      {durationOptions.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </Field>
                  <div className="md:col-span-2">
                    <Field label="Reason (Mandatory)">
                      <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Enter the documented business justification for this exception..." className="min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-slate-400" />
                    </Field>
                  </div>
                  <div className="md:col-span-2 flex flex-wrap gap-3">
                    <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white" onClick={() => makeRequest(false)}>Submit Waiver</button>
                    <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700" onClick={() => makeRequest(true)}>Save as Draft</button>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <SectionTitle title="Embedded rules" description="Applied constraints from the specification." />
                <div className="mt-4 space-y-3 text-sm">
                  {[
                    'Waiver is always 100% only',
                    'No partial waivers',
                    'No indefinite waivers',
                    'No retroactive application',
                    'Cannot approve your own waiver',
                    'Approved waiver cannot be modified without revocation',
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">{item}</div>
                  ))}
                  <div className="my-4 border-t border-slate-200" />
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                    <p className="font-semibold">Out of scope</p>
                    <p className="mt-1">Promotional discounts, coupon codes, retroactive refunds, automatic waivers, and self-service waivers are excluded.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'approval' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="card xl:col-span-2 p-6">
                <SectionTitle title="Approval queue" description="Separate authority layers protect billing integrity and reduce internal abuse risk." />
                <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center">
                    <div className="relative w-full md:w-80">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-9 pr-4 outline-none focus:border-slate-400" placeholder="Search waiver ID, target, or reason" />
                    </div>
                    <div className="relative">
                      <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-2xl border border-slate-200 bg-white py-3 pl-9 pr-8 outline-none focus:border-slate-400">
                        <option value="all">All statuses</option>
                        <option value="Submitted">Submitted</option>
                        <option value="Pending Compliance">Pending Compliance</option>
                        <option value="Active">Active</option>
                        <option value="Revoked">Revoked</option>
                      </select>
                    </div>
                  </div>
                  <span className="pill bg-slate-100 text-slate-700">Creator ≠ Approver</span>
                </div>
                <div className="table-wrap mt-5">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        {['ID', 'Target', 'Duration', 'Model', 'Status', 'Action'].map((h) => (
                          <th key={h} className="px-4 py-3 font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((r) => (
                        <tr key={r.id} className="cursor-pointer border-t border-slate-200 hover:bg-slate-50" onClick={() => setSelected(r)}>
                          <td className="px-4 py-3 font-medium">{r.id}</td>
                          <td className="px-4 py-3">{r.targetName}</td>
                          <td className="px-4 py-3">{r.duration}</td>
                          <td className="px-4 py-3">{r.approvalModel}</td>
                          <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-medium text-white">Approve</button>
                              <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">Reject</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="card p-6">
                <SectionTitle title="Approval path preview" description="Dual-approval is the critical path for regulatory defensibility." />
                <div className="mt-4 space-y-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold">Single-step approval</p>
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <span className="pill bg-slate-900 text-white">Submitted</span>
                      <ChevronRight className="h-4 w-4" />
                      <span className="pill bg-blue-600 text-white">Admin Approval</span>
                      <ChevronRight className="h-4 w-4" />
                      <span className="pill bg-emerald-600 text-white">Active</span>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-4">
                    <p className="text-sm font-semibold">Dual-approval</p>
                    <div className="mt-3 space-y-2 text-sm text-slate-700">
                      <StepBadge step="Step 1" color="bg-slate-900" text="Admin creates waiver request" />
                      <StepBadge step="Step 2" color="bg-blue-600" text="Peer admin validates and approves" />
                      <StepBadge step="Step 3" color="bg-violet-600" text="Compliance approves policy and regulatory fit" />
                      <StepBadge step="Outcome" color="bg-emerald-600" text="Waiver becomes active" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'audit' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="card xl:col-span-2 p-6">
                <SectionTitle title="Immutable audit trail" description="Every waiver action must be time-stamped, exportable, and fully traceable." />
                <div className="table-wrap mt-5">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        {['Action', 'Waiver ID', 'Actor', 'Timestamp', 'Notes'].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {auditRows.map((row, idx) => (
                        <tr key={idx} className="border-t border-slate-200">
                          {row.map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card p-6">
                <SectionTitle title="Recorded fields" description="Minimum required traceability set." />
                <div className="mt-4 space-y-3 text-sm">
                  {['Created by', 'Approved by', 'Approved by compliance', 'Activation timestamp', 'Expiry / revocation timestamp', 'Mandatory reason code'].map((item) => (
                    <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">{item}</div>
                  ))}
                  <button className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">Export Audit Log</button>
                </div>
              </div>
            </div>
          )}

          {tab === 'reports' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="card xl:col-span-2 p-6">
                <SectionTitle title="Reporting & visibility" description="Separate operational and compliance views." />
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ReportCard title="Admin views" items={['Active waivers', 'Expiring waivers', 'Revoked waivers']} />
                  <ReportCard title="Compliance views" items={['All waivers (global)', 'Region-specific waivers', 'Waiver history per user / org', 'Approval activity logs']} />
                  <div className="rounded-3xl border border-slate-200 p-5 md:col-span-2">
                    <p className="text-sm font-semibold">Risk controls</p>
                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5 text-sm">
                      {[
                        ['Silent revenue loss', 'Mandatory approvals'],
                        ['Abuse of privilege', 'Separation of duties'],
                        ['Regulatory exposure', 'Compliance approval'],
                        ['Partner mistrust', 'Full audit trail'],
                        ['Indefinite waivers', 'Hard expiry rules'],
                      ].map(([risk, control]) => (
                        <div key={risk} className="rounded-2xl bg-slate-50 p-4">
                          <p className="font-medium">{risk}</p>
                          <p className="mt-2 text-slate-500">{control}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="card p-6">
                <SectionTitle title="Lifecycle health" description="Operational confidence snapshot." />
                <div className="mt-4 space-y-4 text-sm">
                  <ProgressRow label="Policy-driven" value={100} />
                  <ProgressRow label="Audit-first" value={100} />
                  <ProgressRow label="Fail-closed" value={failClosed ? 100 : 0} />
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                    <span>Fail-closed enabled</span>
                    <button onClick={() => setFailClosed(!failClosed)} className={cls('relative h-7 w-12 rounded-full transition', failClosed ? 'bg-slate-900' : 'bg-slate-300')}>
                      <span className={cls('absolute top-1 h-5 w-5 rounded-full bg-white transition', failClosed ? 'left-6' : 'left-1')} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'userflow' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <div className="card p-6">
                <SectionTitle title="End-user experience impact" description="Mobile users never see technical waiver errors." />
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    ['waived', 'Waived'],
                    ['normal', 'Normal Billing'],
                    ['service-failure', 'Service Failure'],
                    ['pending-approval', 'Pending Approval'],
                  ].map(([key, label]) => (
                    <button key={key} onClick={() => setPreviewState(key as any)} className={cls('rounded-2xl px-4 py-2 text-sm font-medium', previewState === key ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-700')}>
                      {label}
                    </button>
                  ))}
                </div>
                <motion.div key={previewState} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-5 max-w-sm rounded-[32px] border border-slate-200 bg-white p-4 shadow-lg">
                  <div className="rounded-[28px] bg-slate-950 p-5 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Scrybit Wallet</p>
                    <p className="mt-3 text-xl font-semibold">Premium Access</p>
                    <p className="mt-2 text-sm text-slate-300">Subscription enforcement layer preview</p>
                  </div>
                  <div className="p-4">
                    {previewState === 'waived' && <UserPanel tone="emerald" title="Access granted" text="Your subscription fee is currently waived under an approved administrative policy." />}
                    {previewState === 'normal' && <UserPanel tone="slate" title="Subscription required" text="To continue, please complete your subscription." />}
                    {previewState === 'service-failure' && <UserPanel tone="amber" title="Subscription required" text="System defaults safely to subscription enforcement. No technical details are shown in the app." />}
                    {previewState === 'pending-approval' && <UserPanel tone="violet" title="Subscription required" text="Pending or rejected waiver requests do not grant entitlement." />}
                  </div>
                </motion.div>
              </div>

              <div className="card p-6">
                <SectionTitle title="Failure handling & support operations" description="Fail-closed logic protects billing integrity and compliance posture." />
                <div className="mt-4 space-y-4 text-sm">
                  {[
                    ['Waiver service unavailable', 'Treat user as not waived; enforce subscription; log error'],
                    ['Approval incomplete', 'Waiver not applied; remains pending / rejected'],
                    ['Audit logging failure', 'Action blocked; no state change committed'],
                    ['Unauthorized approval attempt', 'Action rejected; attempt logged'],
                    ['Webhook delay / failure', 'Last known valid subscription state used'],
                    ['Expiry / revocation failure', 'Retry revocation; admin can manually revoke'],
                    ['Conflicting waivers', 'Apply most restrictive or highest-priority valid policy; log conflict'],
                  ].map(([title, detail]) => (
                    <div key={title} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-xl bg-rose-50 p-2"><AlertTriangle className="h-4 w-4 text-rose-700" /></div>
                        <div>
                          <p className="font-semibold">{title}</p>
                          <p className="mt-1 text-slate-600">{detail}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="font-semibold">Support traceability</p>
                    <p className="mt-1 text-slate-600">Support teams can inspect waiver status, approval history, and failure reasons via User ID, Admin ID, timestamp, and action type.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

function StepBadge({ step, color, text }: { step: string; color: string; text: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cls('pill text-white', color)}>{step}</span>
      <span>{text}</span>
    </div>
  );
}

function ReportCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 p-5">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {items.map((item) => <li key={item}>• {item}</li>)}
      </ul>
    </div>
  );
}

function ProgressRow({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between"><span>{label}</span><span>{value}%</span></div>
      <div className="h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-slate-900" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function UserPanel({ tone, title, text }: { tone: 'emerald' | 'slate' | 'amber' | 'violet'; title: string; text: string }) {
  const styles: Record<typeof tone, string> = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    slate: 'border-slate-200 bg-slate-50 text-slate-800',
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    violet: 'border-violet-200 bg-violet-50 text-violet-900',
  };
  return (
    <div className={cls('rounded-3xl border p-4', styles[tone])}>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm">{text}</p>
    </div>
  );
}

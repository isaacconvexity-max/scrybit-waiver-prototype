'use client';
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  FileText,
  AlertTriangle,
  Search,
  Clock3,
  CheckCircle2,
  Ban,
  Building2,
  ChevronRight,
  Wallet,
  Lock,
  Scale,
  RefreshCw,
  Activity,
  Filter,
} from 'lucide-react';

const initialRequests = [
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

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('rounded-3xl border border-slate-200 bg-white shadow-sm', className)}>{children}</div>;
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="p-6 pb-0">{children}</div>;
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-slate-900">{children}</h3>;
}

function CardDescription({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-sm text-slate-500">{children}</p>;
}

function CardContent({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('p-6', className)}>{children}</div>;
}

function Button({
  children,
  className = '',
  variant = 'default',
  size = 'default',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm';
}) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center rounded-2xl font-medium transition focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'default' && 'bg-slate-950 text-white hover:bg-slate-800',
        variant === 'outline' && 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
        size === 'default' && 'px-4 py-2.5 text-sm',
        size === 'sm' && 'px-3 py-2 text-xs',
        className,
      )}
    >
      {children}
    </button>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn('h-11 w-full rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-slate-400', props.className)} />;
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn('w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-slate-400', props.className)} />;
}

function SelectBox({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 w-full rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-slate-400"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function BadgePill({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-medium', className)}>{children}</span>;
}

function Tabs({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const items = ['overview', 'create', 'approval', 'audit', 'reports', 'userflow'];
  const labels: Record<string, string> = {
    overview: 'Overview',
    create: 'Create',
    approval: 'Approval',
    audit: 'Audit',
    reports: 'Reports',
    userflow: 'User Impact',
  };
  return (
    <div className="grid w-full grid-cols-6 rounded-2xl bg-white p-1 shadow-sm">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={cn(
            'rounded-xl px-3 py-2 text-sm font-medium transition',
            value === item ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-50',
          )}
        >
          {labels[item]}
        </button>
      ))}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
      <div className="h-full rounded-full bg-slate-900" style={{ width: `${value}%` }} />
    </div>
  );
}

function SwitchToggle({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn('relative h-7 w-12 rounded-full transition', checked ? 'bg-slate-900' : 'bg-slate-300')}
      aria-pressed={checked}
      type="button"
    >
      <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white transition', checked ? 'left-6' : 'left-1')} />
    </button>
  );
}

function SeparatorLine() {
  return <div className="h-px w-full bg-slate-200" />;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Draft: 'bg-slate-100 text-slate-700',
    Submitted: 'bg-amber-100 text-amber-800',
    'Approved (Admin)': 'bg-blue-100 text-blue-800',
    'Pending Compliance': 'bg-violet-100 text-violet-800',
    Active: 'bg-emerald-100 text-emerald-800',
    Expired: 'bg-slate-200 text-slate-700',
    Revoked: 'bg-rose-100 text-rose-800',
    Rejected: 'bg-red-100 text-red-800',
  };
  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-medium', map[status] || 'bg-slate-100 text-slate-700')}>{status}</span>;
}

function MetricCard({ title, value, note, icon: Icon }: any) {
  return (
    <Card>
      <CardContent className="p-5">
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
      </CardContent>
    </Card>
  );
}

export default function ScrybitWaiverPrototype() {
  const [requests, setRequests] = useState(initialRequests);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tab, setTab] = useState('overview');
  const [targetType, setTargetType] = useState('User');
  const [targetName, setTargetName] = useState('');
  const [duration, setDuration] = useState('3 months');
  const [reason, setReason] = useState('');
  const [approvalModel, setApprovalModel] = useState('Dual Approval');
  const [failClosed, setFailClosed] = useState(true);
  const [previewState, setPreviewState] = useState<'normal' | 'waived' | 'service-failure' | 'pending-approval'>('waived');
  const [selected, setSelected] = useState(initialRequests[0]);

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

  const createDraft = () => {
    const item = {
      id: `WVR-2026-00${requests.length + 1}`,
      targetType,
      targetName: targetName || 'New Target',
      duration,
      reason: reason || 'Reason pending',
      approvalModel,
      status: 'Draft',
      createdBy: 'Current Admin',
      adminApprover: '-',
      complianceApprover: approvalModel === 'Dual Approval' ? '-' : 'N/A',
      startDate: '2026-04-20',
      endDate: '2026-07-20',
      region: targetType === 'Region' ? targetName : '-',
      risk: approvalModel === 'Dual Approval' ? 'High' : 'Low',
    };
    setRequests([item, ...requests]);
    setSelected(item);
    setTab('approval');
  };

  const submitRequest = () => {
    const item = {
      id: `WVR-2026-00${requests.length + 1}`,
      targetType,
      targetName: targetName || 'New Target',
      duration,
      reason: reason || 'Reason pending',
      approvalModel,
      status: approvalModel === 'Dual Approval' ? 'Pending Compliance' : 'Submitted',
      createdBy: 'Current Admin',
      adminApprover: approvalModel === 'Dual Approval' ? 'Peer Admin Pending' : '-',
      complianceApprover: approvalModel === 'Dual Approval' ? '-' : 'N/A',
      startDate: '2026-04-20',
      endDate: '2026-07-20',
      region: targetType === 'Region' ? targetName : '-',
      risk: approvalModel === 'Dual Approval' ? 'High' : 'Low',
    };
    setRequests([item, ...requests]);
    setSelected(item);
    setTab('approval');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 p-6">
        <aside className="col-span-12 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm lg:col-span-3">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-950 p-4 text-white">
            <div className="rounded-2xl bg-white/10 p-2">
              <ShieldCheck className="h-6 w-6" />
            </div>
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
              ['userflow', 'Failure Handling', AlertTriangle],
            ].map(([key, label, Icon]: any) => (
              <button
                key={label}
                onClick={() => setTab(key)}
                className={cn(
                  'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left',
                  tab === key ? 'bg-slate-100' : 'hover:bg-slate-50',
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

          <Card className="mt-5 overflow-hidden border-none bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <CardContent className="p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">Policy Rules</p>
              <ul className="mt-4 space-y-2 text-sm text-indigo-50">
                <li>• Waiver is 100% only</li>
                <li>• No partial waivers</li>
                <li>• No automatic waivers</li>
                <li>• Time-bound durations only</li>
                <li>• Audit-first, fail-closed design</li>
              </ul>
            </CardContent>
          </Card>
        </aside>

        <main className="col-span-12 space-y-6 lg:col-span-9">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard title="Active Waivers" value={stats.active} note="Current live waivers in force" icon={ShieldCheck} />
            <MetricCard title="Pending Review" value={stats.pending} note="Requires approval action" icon={Clock3} />
            <MetricCard title="Revoked" value={stats.revoked} note="Closed with traceable reason" icon={Ban} />
            <MetricCard title="Audit Readiness" value="100%" note="Immutable, exportable logs required" icon={Lock} />
          </div>

          <Tabs value={tab} onChange={setTab} />

          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <Card className="xl:col-span-2">
                  <CardHeader>
                    <CardTitle>Waiver lifecycle & operational visibility</CardTitle>
                    <CardDescription>Standalone but integrated with subscription management, billing, RBAC, audit, and compliance reporting.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-7">
                      {['Draft', 'Submitted', 'Approved (Admin)', 'Pending Compliance', 'Active', 'Expired', 'Revoked'].map((s, i) => (
                        <motion.div key={s} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                          <p className="text-xs text-slate-500">State</p>
                          <p className="mt-2 text-sm font-semibold">{s}</p>
                        </motion.div>
                      ))}
                    </div>
                    <div className="rounded-3xl border border-slate-200 p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                        <RefreshCw className="h-4 w-4" /> Flow logic
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-6 text-sm">
                        {[
                          'Admin creates request',
                          'Approval path selected',
                          'Policy engine validates target + duration',
                          'Billing checks active waiver',
                          'Waiver applied or billing proceeds',
                          'Audit and expiry tracked',
                        ].map((item, idx) => (
                          <div key={idx} className="rounded-2xl bg-slate-100 p-4">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Current selected request</CardTitle>
                    <CardDescription>Detailed inspection panel for admin, compliance, and operations.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-semibold">{selected.id}</p>
                      <StatusBadge status={selected.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-slate-50 p-3"><p className="text-slate-500">Target</p><p className="font-medium">{selected.targetName}</p></div>
                      <div className="rounded-2xl bg-slate-50 p-3"><p className="text-slate-500">Type</p><p className="font-medium">{selected.targetType}</p></div>
                      <div className="rounded-2xl bg-slate-50 p-3"><p className="text-slate-500">Duration</p><p className="font-medium">{selected.duration}</p></div>
                      <div className="rounded-2xl bg-slate-50 p-3"><p className="text-slate-500">Approval Model</p><p className="font-medium">{selected.approvalModel}</p></div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 p-3 text-sm">
                      <p className="mb-1 text-slate-500">Reason</p>
                      <p>{selected.reason}</p>
                    </div>
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                      <p className="font-semibold">Billing effect</p>
                      <p className="mt-1">If active, the platform applies a 100% waiver, skips billing completely, records a zero-amount ledger entry, and does not invoke Stripe / Maple.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>System alignment across Scrybit</CardTitle>
                  <CardDescription>Visualized component relationship from the documentation.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
                    {[
                      ['Subscription Management', Wallet],
                      ['Billing Engine', CreditCardPlaceholder],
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
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'create' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Create waiver request</CardTitle>
                  <CardDescription>Admin-controlled, policy-driven exception workflow. No promotional discounting or self-service waiver path.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Target Type</label>
                    <SelectBox value={targetType} onChange={setTargetType} options={['User', 'Organization', 'Region']} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Approval Model</label>
                    <SelectBox value={approvalModel} onChange={setApprovalModel} options={['Single Approval', 'Dual Approval']} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Target Selector</label>
                    <Input value={targetName} onChange={(e) => setTargetName(e.target.value)} placeholder={targetType === 'Region' ? 'e.g. Ukraine' : targetType === 'Organization' ? 'e.g. Atlas Capital Ltd' : 'Search user name / ID'} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Duration</label>
                    <SelectBox value={duration} onChange={setDuration} options={durationOptions} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium">Reason (Mandatory)</label>
                    <Textarea className="min-h-[120px]" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Enter the documented business justification for this exception..." />
                  </div>
                  <div className="md:col-span-2 flex flex-wrap gap-3">
                    <Button onClick={submitRequest}>Submit Waiver</Button>
                    <Button variant="outline" onClick={createDraft}>Save as Draft</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Embedded rules</CardTitle>
                  <CardDescription>Applied constraints from the specification.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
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
                  <SeparatorLine />
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                    <p className="font-semibold">Out of scope</p>
                    <p className="mt-1">Promotional discounts, coupon codes, retroactive refunds, automatic waivers, and self-service waivers are excluded.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'approval' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Approval queue</CardTitle>
                  <CardDescription>Separate authority layers protect billing integrity and reduce internal abuse risk.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" placeholder="Search waiver ID, target, or reason" />
                      </div>
                      <div className="relative w-[220px]">
                        <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-11 w-full rounded-2xl border border-slate-300 bg-white pl-9 pr-4 text-sm outline-none focus:border-slate-400">
                          <option value="all">All statuses</option>
                          <option value="Submitted">Submitted</option>
                          <option value="Pending Compliance">Pending Compliance</option>
                          <option value="Active">Active</option>
                          <option value="Revoked">Revoked</option>
                        </select>
                      </div>
                    </div>
                    <BadgePill className="bg-slate-100 text-slate-700">Creator ≠ Approver</BadgePill>
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-slate-200">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            {['ID', 'Target', 'Duration', 'Model', 'Status', 'Action'].map((h) => (
                              <th key={h} className="px-4 py-3 font-medium text-slate-600">{h}</th>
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
                                  <Button size="sm">Approve</Button>
                                  <Button size="sm" variant="outline">Reject</Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Approval path preview</CardTitle>
                  <CardDescription>Dual-approval is the critical path for regulatory defensibility.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold">Single-step approval</p>
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                      <BadgePill className="bg-slate-900 text-white">Submitted</BadgePill>
                      <ChevronRight className="h-4 w-4" />
                      <BadgePill className="bg-blue-600 text-white">Admin Approval</BadgePill>
                      <ChevronRight className="h-4 w-4" />
                      <BadgePill className="bg-emerald-600 text-white">Active</BadgePill>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-violet-50 p-4">
                    <p className="text-sm font-semibold">Dual-approval</p>
                    <div className="mt-3 space-y-2 text-sm text-slate-700">
                      <div className="flex items-center gap-2"><BadgePill className="bg-slate-900 text-white">Step 1</BadgePill><span>Admin creates waiver request</span></div>
                      <div className="flex items-center gap-2"><BadgePill className="bg-blue-600 text-white">Step 2</BadgePill><span>Peer admin validates and approves</span></div>
                      <div className="flex items-center gap-2"><BadgePill className="bg-violet-600 text-white">Step 3</BadgePill><span>Compliance approves policy and regulatory fit</span></div>
                      <div className="flex items-center gap-2"><BadgePill className="bg-emerald-600 text-white">Outcome</BadgePill><span>Waiver becomes active</span></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'audit' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Immutable audit trail</CardTitle>
                  <CardDescription>Every waiver action must be time-stamped, exportable, and fully traceable.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-hidden rounded-3xl border border-slate-200">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            {['Action', 'Waiver ID', 'Actor', 'Timestamp', 'Notes'].map((h) => (
                              <th key={h} className="px-4 py-3 font-medium text-slate-600">{h}</th>
                            ))}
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
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Recorded fields</CardTitle>
                  <CardDescription>Minimum required traceability set.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {['Created by', 'Approved by', 'Approved by compliance', 'Activation timestamp', 'Expiry / revocation timestamp', 'Mandatory reason code'].map((item) => (
                    <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">{item}</div>
                  ))}
                  <Button variant="outline" className="mt-2 w-full">Export Audit Log</Button>
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'reports' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
              <Card className="xl:col-span-2">
                <CardHeader>
                  <CardTitle>Reporting & visibility</CardTitle>
                  <CardDescription>Separate operational and compliance views.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 p-5">
                    <p className="text-sm font-semibold">Admin views</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li>• Active waivers</li>
                      <li>• Expiring waivers</li>
                      <li>• Revoked waivers</li>
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-5">
                    <p className="text-sm font-semibold">Compliance views</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li>• All waivers (global)</li>
                      <li>• Region-specific waivers</li>
                      <li>• Waiver history per user / org</li>
                      <li>• Approval activity logs</li>
                    </ul>
                  </div>
                  <div className="md:col-span-2 rounded-3xl border border-slate-200 p-5">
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
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Lifecycle health</CardTitle>
                  <CardDescription>Operational confidence snapshot.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <div className="mb-2 flex items-center justify-between"><span>Policy-driven</span><span>100%</span></div>
                    <ProgressBar value={100} />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between"><span>Audit-first</span><span>100%</span></div>
                    <ProgressBar value={100} />
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between"><span>Fail-closed</span><span>{failClosed ? '100%' : '0%'}</span></div>
                    <ProgressBar value={failClosed ? 100 : 0} />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                    <span>Fail-closed enabled</span>
                    <SwitchToggle checked={failClosed} onChange={setFailClosed} />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {tab === 'userflow' && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>End-user experience impact</CardTitle>
                  <CardDescription>Mobile users never see technical waiver errors.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      ['waived', 'Waived'],
                      ['normal', 'Normal Billing'],
                      ['service-failure', 'Service Failure'],
                      ['pending-approval', 'Pending Approval'],
                    ].map(([key, label]) => (
                      <Button key={key} variant={previewState === key ? 'default' : 'outline'} onClick={() => setPreviewState(key as any)}>{label}</Button>
                    ))}
                  </div>
                  <motion.div key={previewState} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-sm rounded-[32px] border border-slate-200 bg-white p-4 shadow-lg">
                    <div className="rounded-[28px] bg-slate-950 p-5 text-white">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Scrybit Wallet</p>
                      <p className="mt-3 text-xl font-semibold">Premium Access</p>
                      <p className="mt-2 text-sm text-slate-300">Subscription enforcement layer preview</p>
                    </div>
                    <div className="p-4">
                      {previewState === 'waived' && (
                        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
                          <p className="font-semibold">Access granted</p>
                          <p className="mt-1 text-sm">Your subscription fee is currently waived under an approved administrative policy.</p>
                        </div>
                      )}
                      {previewState === 'normal' && (
                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                          <p className="font-semibold">Subscription required</p>
                          <p className="mt-1 text-sm text-slate-600">To continue, please complete your subscription.</p>
                        </div>
                      )}
                      {previewState === 'service-failure' && (
                        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                          <p className="font-semibold">Subscription required</p>
                          <p className="mt-1 text-sm">System defaults safely to subscription enforcement. No technical details are shown in the app.</p>
                        </div>
                      )}
                      {previewState === 'pending-approval' && (
                        <div className="rounded-3xl border border-violet-200 bg-violet-50 p-4 text-violet-900">
                          <p className="font-semibold">Subscription required</p>
                          <p className="mt-1 text-sm">Pending or rejected waiver requests do not grant entitlement.</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Failure handling & support operations</CardTitle>
                  <CardDescription>Fail-closed logic protects billing integrity and compliance posture.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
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
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function CreditCardPlaceholder(props: any) {
  return <Wallet {...props} />;
}

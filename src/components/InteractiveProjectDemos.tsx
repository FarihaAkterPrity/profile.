import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  COURSE_REVIEWS,
  CUSTOMER_RECORDS,
  HOSPITAL_DEPTS,
  INVENTORY_PRODUCTS,
  INVENTORY_SUPPLIERS,
  MONTHLY_BUDGET,
  RETENTION_COHORTS,
  SALES_RECORDS,
  SEGMENT_ACTIONS,
  STOCK_MOVEMENTS,
  type ReviewSentiment,
  type ReviewTopic,
  type RfmSegment,
  type SalesQuarter,
  type SalesRegion,
} from '../data/projectDemoData';

/* Shared small KPI cell styled to match the portfolio's editorial palette */
function KpiCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-[#e2dbd0] bg-white p-4 dark:border-[#2e2d29] dark:bg-[#141413]">
      <p className="text-xs text-[#5c5852] dark:text-[#b0aaa0]">{label}</p>
      <p className="mt-1 font-mono-meta text-xl font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
        {value}
      </p>
      {sub && (
        <p className="mt-0.5 text-[11px] text-[#6c675f] dark:text-[#9c968c]">
          {sub}
        </p>
      )}
    </div>
  );
}

/* ---------------- 1. Academic Performance Risk Simulator ---------------- */
function AcademicRiskDemo() {
  const [attendance, setAttendance] = useState(74);
  const [quizAvg, setQuizAvg] = useState(66);
  const [midterm, setMidterm] = useState(58);
  const [studyHours, setStudyHours] = useState(11);
  const [lmsLogins, setLmsLogins] = useState(8);
  const [modelView, setModelView] = useState<'Ensemble' | 'XGBoost' | 'Logistic'>('Ensemble');

  const result = useMemo(() => {
    const weights =
      modelView === 'XGBoost'
        ? { att: 0.3, quiz: 0.24, mid: 0.31, study: 0.1, lms: 0.05 }
        : modelView === 'Logistic'
          ? { att: 0.25, quiz: 0.22, mid: 0.28, study: 0.14, lms: 0.11 }
          : { att: 0.27, quiz: 0.23, mid: 0.29, study: 0.12, lms: 0.09 };

    // Positive contribution lowers risk; negative raises risk relative to target benchmark
    const contributions = [
      { label: 'Midterm Score', delta: Math.round((70 - midterm) * weights.mid * 2.1) },
      { label: 'Attendance Rate', delta: Math.round((80 - attendance) * weights.att * 2.0) },
      { label: 'Quiz Average', delta: Math.round((72 - quizAvg) * weights.quiz * 1.9) },
      { label: 'Weekly Study Hours', delta: Math.round((14 - studyHours) * weights.study * 5.2) },
      { label: 'LMS Logins / Week', delta: Math.round((10 - lmsLogins) * weights.lms * 6.0) },
    ];

    const rawRisk = 36 + contributions.reduce((acc, c) => acc + c.delta, 0);
    const riskProb = Math.max(4, Math.min(96, Math.round(rawRisk)));
    const tier =
      riskProb >= 62
        ? 'High Risk — Early Advising'
        : riskProb >= 35
          ? 'Moderate Risk — Monitor'
          : 'Low Risk — On Track';

    return { riskProb, tier, contributions };
  }, [attendance, quizAvg, midterm, studyHours, lmsLogins, modelView]);

  const reset = () => {
    setAttendance(74);
    setQuizAvg(66);
    setMidterm(58);
    setStudyHours(11);
    setLmsLogins(8);
    setModelView('Ensemble');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {(['Ensemble', 'XGBoost', 'Logistic'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModelView(m)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                modelView === m
                  ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c5852] hover:text-[#1f4e46] dark:text-[#b0aaa0] dark:hover:text-[#6fb3a6] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset inputs</span>
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-6 dark:border-[#2e2d29] dark:bg-[#141413]">
          {[
            { label: 'Attendance Rate', value: attendance, min: 40, max: 100, unit: '%', set: setAttendance },
            { label: 'Quiz Average', value: quizAvg, min: 20, max: 100, unit: '%', set: setQuizAvg },
            { label: 'Midterm Score', value: midterm, min: 20, max: 100, unit: '%', set: setMidterm },
            { label: 'Weekly Study Hours', value: studyHours, min: 2, max: 30, unit: ' hrs', set: setStudyHours },
            { label: 'LMS Logins / Week', value: lmsLogins, min: 1, max: 20, unit: '', set: setLmsLogins },
          ].map((ctrl) => (
            <div key={ctrl.label}>
              <div className="flex justify-between text-xs">
                <label className="font-medium text-[#3a3732] dark:text-[#d5cfc5]">
                  {ctrl.label}
                </label>
                <span className="font-mono-meta text-[#1f4e46] dark:text-[#6fb3a6]">
                  {ctrl.value}
                  {ctrl.unit}
                </span>
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.value}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#e2dbd0] accent-[#1f4e46] dark:bg-[#2e2d29] dark:accent-[#6fb3a6]"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 md:col-span-6">
          <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 dark:border-[#2e2d29] dark:bg-[#141413]">
            <p className="text-xs text-[#5c5852] dark:text-[#b0aaa0]">
              Estimated At-Risk Probability ({modelView})
            </p>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="font-mono-meta text-3xl font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                {result.riskProb}%
              </span>
              <span
                className={`text-xs font-semibold ${
                  result.riskProb >= 62
                    ? 'text-[#9c422c] dark:text-[#e5927a]'
                    : result.riskProb >= 35
                      ? 'text-[#8c6b32] dark:text-[#d9b879]'
                      : 'text-[#1f4e46] dark:text-[#6fb3a6]'
                }`}
              >
                {result.tier}
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#efeae0] dark:bg-[#262522]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  result.riskProb >= 62
                    ? 'bg-[#9c422c] dark:bg-[#d97c62]'
                    : result.riskProb >= 35
                      ? 'bg-[#9c7a4c] dark:bg-[#c7a97e]'
                      : 'bg-[#1f4e46] dark:bg-[#6fb3a6]'
                }`}
                style={{ width: `${result.riskProb}%` }}
              />
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-[#e2dbd0] bg-white p-5 dark:border-[#2e2d29] dark:bg-[#141413]">
            <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
              SHAP-Style Factor Impact (+ raises risk / − lowers risk)
            </p>
            <div className="mt-3 space-y-2.5">
              {result.contributions.map((c) => {
                const widthPct = Math.min(100, Math.abs(c.delta) * 2.4);
                const increasesRisk = c.delta > 0;
                return (
                  <div key={c.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <span className="col-span-5 truncate text-[#3a3732] dark:text-[#d5cfc5]">
                      {c.label}
                    </span>
                    <div className="col-span-5 h-2 rounded-full bg-[#efeae0] dark:bg-[#262522]">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          increasesRisk
                            ? 'bg-[#9c422c] dark:bg-[#d97c62]'
                            : 'bg-[#1f4e46] dark:bg-[#6fb3a6]'
                        }`}
                        style={{ width: `${Math.max(4, widthPct)}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-mono-meta text-[#5c5852] dark:text-[#b0aaa0]">
                      {c.delta > 0 ? `+${c.delta}` : c.delta}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. Student Retention Cohort Heatmap ---------------- */
function RetentionCohortDemo() {
  const [department, setDepartment] = useState<'All' | (typeof RETENTION_COHORTS)[number]['department']>('All');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const filtered =
    department === 'All'
      ? RETENTION_COHORTS
      : RETENTION_COHORTS.filter((r) => r.department === department);

  const activeRow = filtered[Math.min(selectedIdx, filtered.length - 1)];

  const avgSem2 = Math.round(
    filtered.reduce((s, r) => s + (r.semesters[1] ?? 0), 0) / filtered.length
  );
  const sem4Rows = filtered.filter((r) => r.semesters[3] !== null);
  const avgSem4 = sem4Rows.length
    ? Math.round(sem4Rows.reduce((s, r) => s + (r.semesters[3] ?? 0), 0) / sem4Rows.length)
    : 0;
  const totalIntake = filtered.reduce((s, r) => s + r.intake, 0);

  const cellShade = (val: number | null) => {
    if (val === null) return 'bg-transparent text-[#8a8378] dark:text-[#6e6961]';
    if (val >= 92) return 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]';
    if (val >= 86) return 'bg-[#1f4e46]/75 text-[#f7f4ee] dark:bg-[#6fb3a6]/75 dark:text-[#141413]';
    if (val >= 81) return 'bg-[#1f4e46]/45 text-[#1e1e1c] dark:bg-[#6fb3a6]/40 dark:text-[#f3efe7]';
    return 'bg-[#efeae0] text-[#1e1e1c] dark:bg-[#2a2926] dark:text-[#f3efe7]';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
        {(['All', 'Computer Science', 'Business', 'Electrical Eng.', 'Architecture'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => {
              setDepartment(d);
              setSelectedIdx(0);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              department === d
                ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <KpiCard label="Total Sample Intake" value={`${totalIntake}`} sub={`${filtered.length} cohorts`} />
        <KpiCard label="Avg. Sem 2 Retention" value={`${avgSem2}%`} sub="First-year persistence" />
        <KpiCard label="Avg. Sem 4 Retention" value={`${avgSem4}%`} sub="Mid-program continuation" />
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e2dbd0] bg-white dark:border-[#2e2d29] dark:bg-[#141413]">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#e2dbd0] text-[#5c5852] dark:border-[#2e2d29] dark:text-[#b0aaa0]">
              <th className="px-4 py-3 font-medium">Cohort</th>
              <th className="px-3 py-3 font-medium">Dept.</th>
              <th className="px-3 py-3 text-right font-medium">n</th>
              {['S1', 'S2', 'S3', 'S4', 'S5', 'S6'].map((s) => (
                <th key={s} className="px-2 py-3 text-center font-medium">
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2dbd0]/60 dark:divide-[#2e2d29]/60">
            {filtered.map((row, idx) => {
              const isSelected = activeRow === row;
              return (
                <tr
                  key={`${row.cohort}-${row.department}`}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#efeae0]/70 dark:bg-[#242320]'
                      : 'hover:bg-[#f7f4ee] dark:hover:bg-[#1c1c1a]'
                  }`}
                >
                  <td className="px-4 py-2.5 font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                    {row.cohort}
                  </td>
                  <td className="px-3 py-2.5 text-[#5c5852] dark:text-[#b0aaa0]">
                    {row.department}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono-meta text-[#5c5852] dark:text-[#b0aaa0]">
                    {row.intake}
                  </td>
                  {row.semesters.map((val, si) => (
                    <td key={si} className="px-1.5 py-2 text-center">
                      <span
                        className={`inline-block w-11 rounded py-1 font-mono-meta text-[11px] font-medium ${cellShade(
                          val
                        )}`}
                      >
                        {val !== null ? `${val}%` : '—'}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeRow && (
        <div className="rounded-xl border border-[#e2dbd0] bg-white p-4 text-xs text-[#3a3732] dark:border-[#2e2d29] dark:bg-[#141413] dark:text-[#d5cfc5]">
          <span className="font-semibold text-[#1f4e46] dark:text-[#6fb3a6]">
            {activeRow.cohort} · {activeRow.department}:
          </span>{' '}
          {activeRow.primaryFactor}
        </div>
      )}
    </div>
  );
}

/* ---------------- 3. Executive Sales Dashboard ---------------- */
function SalesDashboardDemo() {
  const [region, setRegion] = useState<'All' | SalesRegion>('All');
  const [quarter, setQuarter] = useState<'All' | SalesQuarter>('All');

  const rows = useMemo(
    () =>
      SALES_RECORDS.filter(
        (r) =>
          (region === 'All' || r.region === region) &&
          (quarter === 'All' || r.quarter === quarter)
      ),
    [region, quarter]
  );

  const revenue = rows.reduce((s, r) => s + r.revenue, 0);
  const cost = rows.reduce((s, r) => s + r.cost, 0);
  const profit = revenue - cost;
  const margin = revenue ? ((profit / revenue) * 100).toFixed(1) : '0.0';
  const orders = rows.reduce((s, r) => s + r.orders, 0);

  const byQuarter = (['Q1', 'Q2', 'Q3', 'Q4'] as SalesQuarter[]).map((q) => {
    const qRows = SALES_RECORDS.filter(
      (r) => r.quarter === q && (region === 'All' || r.region === region)
    );
    const rev = qRows.reduce((s, r) => s + r.revenue, 0);
    const prof = qRows.reduce((s, r) => s + (r.revenue - r.cost), 0);
    return { quarter: q, revenue: rev, profit: prof };
  });

  const maxRev = Math.max(...byQuarter.map((b) => b.revenue), 1);

  const byCategory = useMemo(() => {
    const map = new Map<string, { revenue: number; profit: number; orders: number }>();
    rows.forEach((r) => {
      const cur = map.get(r.category) || { revenue: 0, profit: 0, orders: 0 };
      map.set(r.category, {
        revenue: cur.revenue + r.revenue,
        profit: cur.profit + (r.revenue - r.cost),
        orders: cur.orders + r.orders,
      });
    });
    return Array.from(map.entries())
      .map(([category, vals]) => ({ category, ...vals }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [rows]);

  const fmtUsd = (n: number) => `$${n.toLocaleString()}`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {(['All', 'Dhaka', 'Chattogram', 'Sylhet', 'Khulna'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                region === r
                  ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {(['All', 'Q1', 'Q2', 'Q3', 'Q4'] as const).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuarter(q)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                quarter === q
                  ? 'bg-[#1e1e1c] text-[#f7f4ee] dark:bg-[#f3efe7] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Total Revenue" value={fmtUsd(revenue)} />
        <KpiCard label="Gross Profit" value={fmtUsd(profit)} />
        <KpiCard label="Profit Margin" value={`${margin}%`} />
        <KpiCard label="Total Orders" value={orders.toLocaleString()} />
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        {/* SVG Quarterly Revenue vs Profit Chart */}
        <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-6 dark:border-[#2e2d29] dark:bg-[#141413]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
              Quarterly Revenue vs. Profit
            </span>
            <span className="text-[#5c5852] dark:text-[#b0aaa0]">
              {region === 'All' ? 'All regions' : region}
            </span>
          </div>
          <svg
            viewBox="0 0 320 175"
            className="mt-4 h-auto w-full"
            role="img"
            aria-label="Bar chart showing quarterly revenue and profit"
          >
            {[0, 0.5, 1].map((t) => {
              const y = 135 - t * 110;
              return (
                <line
                  key={t}
                  x1="12"
                  x2="308"
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-[#e2dbd0] dark:text-[#2e2d29]"
                  strokeDasharray="3 3"
                />
              );
            })}
            {byQuarter.map((item, i) => {
              const xBase = 26 + i * 72;
              const revH = (item.revenue / maxRev) * 110;
              const profH = (item.profit / maxRev) * 110;
              const active = quarter === 'All' || quarter === item.quarter;
              return (
                <g key={item.quarter} opacity={active ? 1 : 0.35}>
                  <rect
                    x={xBase}
                    y={135 - revH}
                    width="22"
                    height={revH}
                    rx="4"
                    className="fill-[#1f4e46] dark:fill-[#6fb3a6]"
                  />
                  <rect
                    x={xBase + 26}
                    y={135 - profH}
                    width="22"
                    height={profH}
                    rx="4"
                    className="fill-[#c7a97e] dark:fill-[#9c7a4c]"
                  />
                  <text
                    x={xBase + 24}
                    y="156"
                    textAnchor="middle"
                    className="fill-[#5c5852] text-[11px] font-medium dark:fill-[#b0aaa0]"
                  >
                    {item.quarter}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex items-center gap-4 text-[11px] text-[#5c5852] dark:text-[#b0aaa0]">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1f4e46] dark:bg-[#6fb3a6]" />
              Revenue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#c7a97e] dark:bg-[#9c7a4c]" />
              Profit
            </span>
          </div>
        </div>

        {/* Category breakdown table */}
        <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-6 dark:border-[#2e2d29] dark:bg-[#141413]">
          <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
            Revenue by Category
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#e2dbd0] text-[#5c5852] dark:border-[#2e2d29] dark:text-[#b0aaa0]">
                  <th className="py-2 font-medium">Category</th>
                  <th className="py-2 text-right font-medium">Orders</th>
                  <th className="py-2 text-right font-medium">Revenue</th>
                  <th className="py-2 text-right font-medium">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2dbd0]/60 dark:divide-[#2e2d29]/60">
                {byCategory.length ? (
                  byCategory.map((c) => (
                    <tr key={c.category}>
                      <td className="py-2.5 font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                        {c.category}
                      </td>
                      <td className="py-2.5 text-right font-mono-meta text-[#5c5852] dark:text-[#b0aaa0]">
                        {c.orders}
                      </td>
                      <td className="py-2.5 text-right font-mono-meta text-[#1e1e1c] dark:text-[#f3efe7]">
                        {fmtUsd(c.revenue)}
                      </td>
                      <td className="py-2.5 text-right font-mono-meta text-[#1f4e46] dark:text-[#6fb3a6]">
                        {fmtUsd(c.profit)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-[#5c5852] dark:text-[#b0aaa0]">
                      No sales records for this region and quarter combination.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4. Inventory SQL Explorer ---------------- */
function InventorySqlDemo() {
  type QueryId = 'low-stock' | 'valuation' | 'all-products' | 'suppliers' | 'movements';
  const [queryId, setQueryId] = useState<QueryId>('low-stock');
  const [copied, setCopied] = useState(false);

  const queries: Record<
    QueryId,
    { label: string; sql: string; headers: string[]; rows: string[][] }
  > = {
    'low-stock': {
      label: 'Low Stock Alert',
      sql: `SELECT p.sku, p.name, p.stock_qty, p.reorder_level, s.name AS supplier\nFROM products p\nJOIN suppliers s ON p.supplier_id = s.supplier_id\nWHERE p.stock_qty <= p.reorder_level\nORDER BY (p.reorder_level - p.stock_qty) DESC;`,
      headers: ['SKU', 'Product', 'Stock', 'Reorder At', 'Supplier'],
      rows: INVENTORY_PRODUCTS.filter((p) => p.stockQty <= p.reorderLevel)
        .sort((a, b) => b.reorderLevel - b.stockQty - (a.reorderLevel - a.stockQty))
        .map((p) => [
          p.sku,
          p.name,
          String(p.stockQty),
          String(p.reorderLevel),
          INVENTORY_SUPPLIERS.find((s) => s.supplierId === p.supplierId)?.name || '—',
        ]),
    },
    valuation: {
      label: 'Valuation by Category',
      sql: `SELECT category, COUNT(*) AS skus, SUM(stock_qty) AS total_units,\n       SUM(stock_qty * unit_price) AS inventory_value\nFROM products\nGROUP BY category\nORDER BY inventory_value DESC;`,
      headers: ['Category', 'SKUs', 'Total Units', 'Value (USD)'],
      rows: Array.from(
        INVENTORY_PRODUCTS.reduce((acc, p) => {
          const cur = acc.get(p.category) || { skus: 0, units: 0, value: 0 };
          acc.set(p.category, {
            skus: cur.skus + 1,
            units: cur.units + p.stockQty,
            value: cur.value + p.stockQty * p.unitPrice,
          });
          return acc;
        }, new Map<string, { skus: number; units: number; value: number }>())
      )
        .sort((a, b) => b[1].value - a[1].value)
        .map(([cat, v]) => [cat, String(v.skus), String(v.units), `$${v.value.toLocaleString()}`]),
    },
    'all-products': {
      label: 'All Products',
      sql: `SELECT sku, name, category, stock_qty, unit_price\nFROM products\nORDER BY sku ASC;`,
      headers: ['SKU', 'Name', 'Category', 'Stock', 'Unit Price'],
      rows: INVENTORY_PRODUCTS.map((p) => [
        p.sku,
        p.name,
        p.category,
        String(p.stockQty),
        `$${p.unitPrice}`,
      ]),
    },
    suppliers: {
      label: 'Suppliers Table',
      sql: `SELECT supplier_id, name, city, lead_time_days, rating\nFROM suppliers\nORDER BY lead_time_days ASC;`,
      headers: ['ID', 'Supplier', 'City', 'Lead Time', 'Rating'],
      rows: [...INVENTORY_SUPPLIERS]
        .sort((a, b) => a.leadTimeDays - b.leadTimeDays)
        .map((s) => [s.supplierId, s.name, s.city, `${s.leadTimeDays} days`, s.rating]),
    },
    movements: {
      label: 'Recent Movements',
      sql: `SELECT movement_id, sku, type, quantity, movement_date, note\nFROM stock_movements\nORDER BY movement_date DESC;`,
      headers: ['ID', 'SKU', 'Type', 'Qty', 'Date', 'Note'],
      rows: [...STOCK_MOVEMENTS]
        .reverse()
        .map((m) => [m.movementId, m.sku, m.type, String(m.quantity), m.date, m.note]),
    },
  };

  const active = queries[queryId];

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(active.sql);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
        {(Object.keys(queries) as QueryId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setQueryId(id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              queryId === id
                ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
            }`}
          >
            {queries[id].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#e2dbd0] bg-[#1e1e1c] p-4 text-[#f3efe7] dark:border-[#2e2d29]">
        <div className="mb-2 flex items-center justify-between text-[11px] text-[#b0aaa0]">
          <span className="font-mono-meta">SQL Query</span>
          <button
            type="button"
            onClick={copySql}
            className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="overflow-x-auto font-mono-meta text-xs leading-relaxed whitespace-pre">
          {active.sql}
        </pre>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e2dbd0] bg-white dark:border-[#2e2d29] dark:bg-[#141413]">
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead>
            <tr className="border-b border-[#e2dbd0] text-[#5c5852] dark:border-[#2e2d29] dark:text-[#b0aaa0]">
              {active.headers.map((h) => (
                <th key={h} className="px-4 py-2.5 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2dbd0]/60 dark:divide-[#2e2d29]/60">
            {active.rows.map((row, ri) => (
              <tr key={ri} className="hover:bg-[#f7f4ee] dark:hover:bg-[#1c1c1a]">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`px-4 py-2.5 ${
                      ci === 0
                        ? 'font-mono-meta font-medium text-[#1f4e46] dark:text-[#6fb3a6]'
                        : 'text-[#3a3732] dark:text-[#d5cfc5]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- 5. Customer Churn & RFM Segmentation ---------------- */
function CustomerChurnDemo() {
  const [segment, setSegment] = useState<'All' | RfmSegment>('All');
  const [selectedId, setSelectedId] = useState<string>(CUSTOMER_RECORDS[6].id);

  const visible =
    segment === 'All'
      ? CUSTOMER_RECORDS
      : CUSTOMER_RECORDS.filter((c) => c.segment === segment);

  const avgRisk = Math.round(
    visible.reduce((s, c) => s + c.churnRisk, 0) / visible.length
  );
  const avgMonetary = (
    visible.reduce((s, c) => s + c.monetary, 0) / visible.length
  ).toFixed(1);

  const selected =
    CUSTOMER_RECORDS.find((c) => c.id === selectedId) || visible[0];

  const dotClass = (seg: RfmSegment) => {
    if (seg === 'Champions') return 'fill-[#1f4e46] dark:fill-[#6fb3a6]';
    if (seg === 'Loyal') return 'fill-[#6b9080] dark:fill-[#9cc9bf]';
    if (seg === 'At Risk') return 'fill-[#c7a97e] dark:fill-[#d9b879]';
    return 'fill-[#9c422c] dark:fill-[#d97c62]';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
        {(['All', 'Champions', 'Loyal', 'At Risk', 'Hibernating'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSegment(s)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              segment === s
                ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <KpiCard label="Customers Shown" value={`${visible.length}`} sub="Sample cohort" />
        <KpiCard label="Avg. Churn Risk" value={`${avgRisk}%`} />
        <KpiCard label="Avg. Spend (BDT)" value={`৳${avgMonetary}k`} />
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-6 dark:border-[#2e2d29] dark:bg-[#141413]">
          <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
            Recency (days) vs. Spend (৳k) — click a point
          </p>
          <svg
            viewBox="0 0 320 200"
            className="mt-3 h-auto w-full"
            role="img"
            aria-label="Scatter plot comparing customer recency and monetary spend"
          >
            <line x1="36" x2="305" y1="170" y2="170" stroke="currentColor" className="text-[#cfc6b8] dark:text-[#3a3833]" />
            <line x1="36" x2="36" y1="16" y2="170" stroke="currentColor" className="text-[#cfc6b8] dark:text-[#3a3833]" />
            <text x="170" y="192" textAnchor="middle" className="fill-[#6c675f] text-[10px] dark:fill-[#a19b91]">
              Days since last order (Recency) →
            </text>
            {CUSTOMER_RECORDS.map((c) => {
              const isVisible = segment === 'All' || c.segment === segment;
              const isSel = selected?.id === c.id;
              const x = 40 + (c.recencyDays / 130) * 260;
              const y = 165 - (c.monetary / 60) * 140;
              return (
                <circle
                  key={c.id}
                  cx={x}
                  cy={y}
                  r={isSel ? 8.5 : 6}
                  opacity={isVisible ? 0.92 : 0.18}
                  onClick={() => setSelectedId(c.id)}
                  className={`${dotClass(c.segment)} cursor-pointer transition-all`}
                  stroke={isSel ? '#1e1e1c' : 'transparent'}
                  strokeWidth="2"
                />
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-6 dark:border-[#2e2d29] dark:bg-[#141413]">
          {selected && (
            <>
              <div>
                <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                  {selected.segment} · {selected.city}
                </p>
                <h4 className="mt-1 font-display text-xl font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                  {selected.customer}
                </h4>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#5c5852] dark:text-[#b0aaa0]">Recency</dt>
                    <dd className="mt-0.5 font-mono-meta text-sm font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                      {selected.recencyDays} days ago
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5c5852] dark:text-[#b0aaa0]">Frequency</dt>
                    <dd className="mt-0.5 font-mono-meta text-sm font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                      {selected.frequency} orders
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5c5852] dark:text-[#b0aaa0]">Monetary Value</dt>
                    <dd className="mt-0.5 font-mono-meta text-sm font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                      ৳{selected.monetary}k
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5c5852] dark:text-[#b0aaa0]">Est. Churn Risk</dt>
                    <dd className="mt-0.5 font-mono-meta text-sm font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                      {selected.churnRisk}%
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="border-t border-[#e2dbd0] pt-3 text-xs leading-relaxed text-[#3a3732] dark:border-[#2e2d29] dark:text-[#d5cfc5]">
                <span className="font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
                  Recommended action:
                </span>{' '}
                {SEGMENT_ACTIONS[selected.segment]}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 6. Expense Forecasting Tracker ---------------- */
function ExpenseTrackerDemo() {
  const [months, setMonths] = useState<6 | 12>(12);
  const [targetSavings, setTargetSavings] = useState(11000);

  const slice = MONTHLY_BUDGET.slice(12 - months);
  const totals = slice.map((m) => {
    const exp = m.housing + m.food + m.transport + m.education + m.utilities;
    return { ...m, expenses: exp, net: m.income - exp };
  });

  const avgNet = Math.round(totals.reduce((s, t) => s + t.net, 0) / totals.length);
  const totalSaved = totals.reduce((s, t) => s + t.net, 0);
  const projectedAnnual = avgNet * 12;
  const targetAnnual = targetSavings * 12;
  const maxIncome = Math.max(...totals.map((t) => t.income));

  const catTotals = [
    { name: 'Housing', amount: slice.reduce((s, m) => s + m.housing, 0) },
    { name: 'Food', amount: slice.reduce((s, m) => s + m.food, 0) },
    { name: 'Education', amount: slice.reduce((s, m) => s + m.education, 0) },
    { name: 'Transport', amount: slice.reduce((s, m) => s + m.transport, 0) },
    { name: 'Utilities', amount: slice.reduce((s, m) => s + m.utilities, 0) },
  ].sort((a, b) => b.amount - a.amount);
  const totalExp = catTotals.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {([6, 12] as const).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setMonths(h)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                months === h
                  ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              Last {h} Months
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <label className="text-[#5c5852] dark:text-[#b0aaa0]">
            Monthly Goal: <span className="font-mono-meta text-[#1e1e1c] dark:text-[#f3efe7]">৳{targetSavings.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={5000}
            max={20000}
            step={500}
            value={targetSavings}
            onChange={(e) => setTargetSavings(Number(e.target.value))}
            className="h-1.5 w-32 cursor-pointer appearance-none rounded-lg bg-[#e2dbd0] accent-[#1f4e46] dark:bg-[#2e2d29] dark:accent-[#6fb3a6]"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <KpiCard label="Net Saved (Period)" value={`৳${totalSaved.toLocaleString()}`} />
        <KpiCard label="Avg. Monthly Surplus" value={`৳${avgNet.toLocaleString()}`} />
        <KpiCard
          label="Annual Projection vs. Goal"
          value={`৳${projectedAnnual.toLocaleString()}`}
          sub={
            projectedAnnual >= targetAnnual
              ? `৳${(projectedAnnual - targetAnnual).toLocaleString()} above goal`
              : `৳${(targetAnnual - projectedAnnual).toLocaleString()} below goal`
          }
        />
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-7 dark:border-[#2e2d29] dark:bg-[#141413]">
          <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
            Monthly Income vs. Expenses (BDT)
          </p>
          <svg viewBox="0 0 360 155" className="mt-3 h-auto w-full" role="img" aria-label="Income versus expense bar chart">
            {totals.map((m, i) => {
              const slot = 340 / totals.length;
              const x = 10 + i * slot;
              const barW = Math.max(6, slot * 0.34);
              const incH = (m.income / maxIncome) * 110;
              const expH = (m.expenses / maxIncome) * 110;
              return (
                <g key={m.month}>
                  <rect x={x + 2} y={128 - incH} width={barW} height={incH} rx="2" className="fill-[#1f4e46] dark:fill-[#6fb3a6]" />
                  <rect x={x + 4 + barW} y={128 - expH} width={barW} height={expH} rx="2" className="fill-[#c7a97e] dark:fill-[#9c7a4c]" />
                  <text x={x + barW + 3} y="146" textAnchor="middle" className="fill-[#5c5852] text-[9px] dark:fill-[#b0aaa0]">
                    {m.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 md:col-span-5 dark:border-[#2e2d29] dark:bg-[#141413]">
          <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
            Spending Share by Category
          </p>
          <div className="mt-3 space-y-2.5">
            {catTotals.map((c) => {
              const pct = Math.round((c.amount / totalExp) * 100);
              return (
                <div key={c.name} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#3a3732] dark:text-[#d5cfc5]">{c.name}</span>
                    <span className="font-mono-meta text-[#5c5852] dark:text-[#b0aaa0]">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#efeae0] dark:bg-[#262522]">
                    <div
                      className="h-full rounded-full bg-[#1f4e46] dark:bg-[#6fb3a6]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 7. Hospital Operations SQL Analytics ---------------- */
function HospitalSqlDemo() {
  type MetricKey = 'avgWaitMins' | 'readmissionRate' | 'appointments' | 'noShowRate';
  const [metric, setMetric] = useState<MetricKey>('avgWaitMins');

  const meta: Record<MetricKey, { label: string; unit: string; sql: string }> = {
    avgWaitMins: {
      label: 'Avg. Wait Time',
      unit: ' min',
      sql: `SELECT department, ROUND(AVG(wait_minutes), 1) AS avg_wait_mins\nFROM outpatient_visits\nGROUP BY department\nORDER BY avg_wait_mins DESC;`,
    },
    readmissionRate: {
      label: '30-Day Readmission',
      unit: '%',
      sql: `SELECT department, ROUND(100.0 * SUM(readmitted_30d) / COUNT(*), 1) AS readmission_pct\nFROM discharges\nGROUP BY department\nORDER BY readmission_pct DESC;`,
    },
    appointments: {
      label: 'Appointment Volume',
      unit: '',
      sql: `SELECT department, COUNT(*) AS total_appointments\nFROM outpatient_visits\nGROUP BY department\nORDER BY total_appointments DESC;`,
    },
    noShowRate: {
      label: 'No-Show Rate',
      unit: '%',
      sql: `SELECT department, ROUND(100.0 * SUM(CASE WHEN status = 'NO_SHOW' THEN 1 ELSE 0 END) / COUNT(*), 1) AS no_show_pct\nFROM appointments\nGROUP BY department\nORDER BY no_show_pct DESC;`,
    },
  };

  const sorted = [...HOSPITAL_DEPTS].sort((a, b) => b[metric] - a[metric]);
  const maxVal = Math.max(...sorted.map((d) => d[metric]), 1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
        {(Object.keys(meta) as MetricKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMetric(k)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              metric === k
                ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
            }`}
          >
            {meta[k].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#e2dbd0] bg-[#1e1e1c] p-4 text-[#f3efe7] dark:border-[#2e2d29]">
        <pre className="overflow-x-auto font-mono-meta text-xs leading-relaxed whitespace-pre">
          {meta[metric].sql}
        </pre>
      </div>

      <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 dark:border-[#2e2d29] dark:bg-[#141413]">
        <p className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
          Department Comparison — {meta[metric].label}
        </p>
        <div className="mt-4 space-y-3">
          {sorted.map((d) => (
            <div key={d.department} className="grid grid-cols-12 items-center gap-3 text-xs">
              <span className="col-span-4 truncate font-medium text-[#3a3732] dark:text-[#d5cfc5]">
                {d.department}
              </span>
              <div className="col-span-6 h-2.5 rounded-full bg-[#efeae0] dark:bg-[#262522]">
                <div
                  className="h-full rounded-full bg-[#1f4e46] transition-all duration-300 dark:bg-[#6fb3a6]"
                  style={{ width: `${(d[metric] / maxVal) * 100}%` }}
                />
              </div>
              <span className="col-span-2 text-right font-mono-meta font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                {d[metric]}
                {meta[metric].unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 8. Course Review Sentiment Explorer ---------------- */
const POSITIVE_WORDS = ['clear', 'great', 'helpful', 'practical', 'good', 'easy', 'easier', 'strong', 'solid', 'loved', 'enjoy', 'transparent', 'well', 'best'];
const NEGATIVE_WORDS = ['slow', 'late', 'rushed', 'hard', 'confusing', 'poor', 'bad', 'outdated', 'difficult', 'missing', 'needed', 'boring', 'stressful', 'weak'];

function analyzeSentence(text: string) {
  const words = text.toLowerCase().match(/[a-z']+/g) || [];
  const posHits = words.filter((w) => POSITIVE_WORDS.includes(w));
  const negHits = words.filter((w) => NEGATIVE_WORDS.includes(w));
  const raw = posHits.length - negHits.length;
  const label: ReviewSentiment = raw > 0 ? 'Positive' : raw < 0 ? 'Negative' : 'Neutral';
  return { label, posHits, negHits, score: raw };
}

function SentimentNlpDemo() {
  const [topic, setTopic] = useState<'All' | ReviewTopic>('All');
  const [sentiment, setSentiment] = useState<'All' | ReviewSentiment>('All');
  const [customText, setCustomText] = useState(
    'Clear lectures and practical SQL labs made the course very helpful.'
  );

  const filtered = COURSE_REVIEWS.filter(
    (r) =>
      (topic === 'All' || r.topic === topic) &&
      (sentiment === 'All' || r.sentiment === sentiment)
  );

  const countBy = (s: ReviewSentiment) =>
    COURSE_REVIEWS.filter((r) => (topic === 'All' || r.topic === topic) && r.sentiment === s).length;

  const totalTopic = Math.max(
    1,
    COURSE_REVIEWS.filter((r) => topic === 'All' || r.topic === topic).length
  );

  const liveResult = useMemo(() => analyzeSentence(customText), [customText]);

  return (
    <div className="space-y-5">
      {/* Live sentence tester */}
      <div className="rounded-xl border border-[#e2dbd0] bg-white p-5 dark:border-[#2e2d29] dark:bg-[#141413]">
        <label
          htmlFor="sentiment-tester"
          className="block text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]"
        >
          Try Live Sentiment Scorer
        </label>
        <input
          id="sentiment-tester"
          type="text"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Type a short course review sentence..."
          className="mt-2 h-10 w-full rounded-lg border border-[#d6cec0] bg-[#f7f4ee]/60 px-3.5 text-sm text-[#1e1e1c] focus:border-[#1f4e46] focus:outline-none dark:border-[#34322d] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:focus:border-[#6fb3a6]"
        />
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span>
            Prediction:{' '}
            <strong
              className={
                liveResult.label === 'Positive'
                  ? 'text-[#1f4e46] dark:text-[#6fb3a6]'
                  : liveResult.label === 'Negative'
                    ? 'text-[#9c422c] dark:text-[#e5927a]'
                    : 'text-[#8c6b32] dark:text-[#d9b879]'
              }
            >
              {liveResult.label}
            </strong>
          </span>
          {liveResult.posHits.length > 0 && (
            <span className="text-[#5c5852] dark:text-[#b0aaa0]">
              Positive cues: {Array.from(new Set(liveResult.posHits)).join(', ')}
            </span>
          )}
          {liveResult.negHits.length > 0 && (
            <span className="text-[#5c5852] dark:text-[#b0aaa0]">
              Negative cues: {Array.from(new Set(liveResult.negHits)).join(', ')}
            </span>
          )}
        </div>
      </div>

      {/* Filters & distribution */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {(['All', 'Instructor', 'Course Content', 'Grading', 'Lab Sessions'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                topic === t
                  ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#e2dbd0] bg-white p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
          {(['All', 'Positive', 'Neutral', 'Negative'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSentiment(s)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                sentiment === s
                  ? 'bg-[#1e1e1c] text-[#f7f4ee] dark:bg-[#f3efe7] dark:text-[#141413]'
                  : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Distribution bar */}
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#e2dbd0] dark:bg-[#2e2d29]">
        <div
          className="bg-[#1f4e46] transition-all duration-300 dark:bg-[#6fb3a6]"
          style={{ width: `${(countBy('Positive') / totalTopic) * 100}%` }}
        />
        <div
          className="bg-[#c7a97e] transition-all duration-300 dark:bg-[#9c7a4c]"
          style={{ width: `${(countBy('Neutral') / totalTopic) * 100}%` }}
        />
        <div
          className="bg-[#9c422c] transition-all duration-300 dark:bg-[#d97c62]"
          style={{ width: `${(countBy('Negative') / totalTopic) * 100}%` }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.length ? (
          filtered.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-[#e2dbd0] bg-white p-4 text-xs dark:border-[#2e2d29] dark:bg-[#141413]"
            >
              <div className="flex items-center justify-between gap-2 text-[#5c5852] dark:text-[#b0aaa0]">
                <span className="font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                  {r.course} · {r.topic}
                </span>
                <span className="font-mono-meta">{r.sentiment}</span>
              </div>
              <p className="mt-2 leading-relaxed text-[#3a3732] dark:text-[#d5cfc5]">
                "{r.text}"
              </p>
            </div>
          ))
        ) : (
          <p className="col-span-2 py-4 text-center text-xs text-[#5c5852] dark:text-[#b0aaa0]">
            No reviews match both selected filters.
          </p>
        )}
      </div>
    </div>
  );
}

/* Main dispatcher component */
export function InteractiveProjectDemo({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'academic-performance-prediction':
      return <AcademicRiskDemo />;
    case 'student-retention-model':
      return <RetentionCohortDemo />;
    case 'sales-dashboard':
      return <SalesDashboardDemo />;
    case 'inventory-database':
      return <InventorySqlDemo />;
    case 'customer-churn-rfm':
      return <CustomerChurnDemo />;
    case 'expense-forecasting-tracker':
      return <ExpenseTrackerDemo />;
    case 'hospital-sql-analytics':
      return <HospitalSqlDemo />;
    case 'course-review-sentiment':
      return <SentimentNlpDemo />;
    default:
      return null;
  }
}

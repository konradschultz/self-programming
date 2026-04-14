import { useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useReports } from '../hooks/useReports';
import type { ShiftReport } from '../types';

const PERIOD_OPTIONS = [
  { label: 'Last 7 days',  value: 7  },
  { label: 'Last 30 days', value: 30 },
  { label: 'Last 90 days', value: 90 },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

const ReportCard = ({ report, isOpen, onToggle }: {
  report: ShiftReport;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="card bg-base-200 border border-base-300 overflow-hidden">
    <button
      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-base-300/50 transition-colors"
      onClick={onToggle}
    >
      <div>
        <p className="font-semibold text-base-content text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Subconscious Shift Report
        </p>
        <p className="text-xs text-accent/60 mt-0.5">
          {formatDate(report.period_start)} → {formatDate(report.period_end)}
        </p>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <div className="hidden sm:flex gap-4 text-xs text-base-content/40">
          <span>{report.sessions_analyzed} sessions</span>
          <span>{report.beliefs_worked_on} beliefs</span>
        </div>
        <span className={`text-base-content/40 transition-transform ${isOpen ? 'rotate-180' : ''}`}>▾</span>
      </div>
    </button>

    {isOpen && (
      <div className="px-5 pb-6 space-y-6 border-t border-base-300">
        {/* Summary */}
        <div className="pt-5 space-y-3">
          <h3 className="text-xs text-primary uppercase tracking-wider font-semibold">Summary</h3>
          <div className="text-sm text-base-content/80 leading-relaxed whitespace-pre-wrap">
            {report.summary}
          </div>
        </div>

        {/* Insights */}
        {report.insights && (
          <div className="space-y-3">
            <h3 className="text-xs text-secondary uppercase tracking-wider font-semibold">Insights</h3>
            <div className="space-y-2">
              {report.insights.split('\n').filter(l => l.trim()).map((line, i) => (
                <div key={i} className="flex gap-2 text-sm text-base-content/80 leading-relaxed">
                  {line.startsWith('•') || line.startsWith('-') ? (
                    <>
                      <span className="text-primary shrink-0 mt-0.5">✦</span>
                      <span dangerouslySetInnerHTML={{
                        __html: line.replace(/^[•\-]\s*/, '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                      }} />
                    </>
                  ) : (
                    <span dangerouslySetInnerHTML={{
                      __html: line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                    }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="flex gap-4 pt-2 border-t border-base-300">
          <div className="text-center">
            <p className="text-lg font-bold text-primary">{report.sessions_analyzed}</p>
            <p className="text-xs text-base-content/40">Sessions</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-secondary">{report.beliefs_worked_on}</p>
            <p className="text-xs text-base-content/40">Beliefs</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-base-content/30 mt-3">Generated {formatDate(report.created_at)}</p>
          </div>
        </div>
      </div>
    )}
  </div>
);

const ReportsPage = () => {
  const { reports, loading, generating, error, generateReport } = useReports();
  const [periodDays, setPeriodDays] = useState(30);
  const [openReportId, setOpenReportId] = useState<string | null>(null);

  const handleGenerate = async () => {
    const report = await generateReport(periodDays);
    if (report) setOpenReportId(report.id);
  };

  return (
    <AppLayout title="Shift Reports">
      <div className="max-w-3xl mx-auto space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Subconscious Shift Reports
          </h1>
          <p className="text-accent/70 text-sm mt-1">
            AI-generated analysis of how your beliefs and language are evolving over time.
          </p>
        </div>

        {/* Generate new report */}
        <div className="card bg-base-200 border border-primary/20">
          <div className="card-body gap-4">
            <h2 className="card-title text-base" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Generate New Report
            </h2>
            <p className="text-sm text-base-content/60 -mt-2">
              Claude will analyse your reframing sessions and affirmation practice to show you how you're changing.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <select
                className="select select-bordered select-sm"
                value={periodDays}
                onChange={e => setPeriodDays(Number(e.target.value))}
                disabled={generating}
              >
                {PERIOD_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <button
                className="btn btn-primary btn-sm"
                onClick={handleGenerate}
                disabled={generating}
              >
                {generating ? (
                  <>
                    <span className="loading loading-spinner loading-xs" />
                    Analysing your journey...
                  </>
                ) : (
                  'Generate Report'
                )}
              </button>
            </div>
            {error && (
              <div className="alert alert-warning text-sm py-2">
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Reports list */}
        {loading ? <LoadingSpinner /> : reports.length === 0 ? (
          <div className="text-center py-16 text-base-content/40">
            <p className="text-4xl mb-3">◈</p>
            <p className="font-semibold">No reports yet</p>
            <p className="text-sm mt-1">Complete some reframing sessions, then generate your first report above.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map(report => (
              <ReportCard
                key={report.id}
                report={report}
                isOpen={openReportId === report.id}
                onToggle={() => setOpenReportId(prev => prev === report.id ? null : report.id)}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default ReportsPage;

import { useState, useEffect } from 'react';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';
import type { ShiftReport } from '../types';

export function useReports() {
  const { session } = useSession();
  const [reports, setReports] = useState<ShiftReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!session) { setLoading(false); return; }
    supabase
      .from('shift_reports')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setReports(data ?? []);
        setLoading(false);
      });
  }, [session]);

  const generateReport = async (periodDays: number = 30) => {
    setGenerating(true);
    setError(null);
    const { data, error: fnError } = await supabase.functions.invoke('generate-report', {
      body: { period_days: periodDays },
    });
    if (fnError || data?.error) {
      const msg = data?.message ?? fnError?.message ?? 'Failed to generate report';
      setError(msg);
      setGenerating(false);
      return null;
    }
    const report = data.report as ShiftReport;
    setReports(prev => [report, ...prev]);
    setGenerating(false);
    return report;
  };

  return { reports, loading, generating, error, generateReport };
}

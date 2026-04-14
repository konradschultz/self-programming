import { useState, useEffect } from 'react';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';

export function useStreak() {
  const { session } = useSession();
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { setLoading(false); return; }

    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    supabase
      .from('affirmation_logs')
      .select('completed_at')
      .eq('user_id', session.user.id)
      .gte('completed_at', ninetyDaysAgo.toISOString())
      .order('completed_at', { ascending: false })
      .then(({ data }) => {
        if (!data) { setLoading(false); return; }
        const days = new Set(
          data.map(l => new Date(l.completed_at).toLocaleDateString('en-CA'))
        );
        let count = 0;
        const today = new Date();
        for (let i = 0; i < 90; i++) {
          const d = new Date(today);
          d.setDate(d.getDate() - i);
          if (days.has(d.toLocaleDateString('en-CA'))) {
            count++;
          } else {
            break;
          }
        }
        setStreak(count);
        setLoading(false);
      });
  }, [session]);

  return { streak, loading };
}

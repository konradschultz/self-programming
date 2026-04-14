import { useState, useEffect } from 'react';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';
import type { Affirmation, AffirmationLog, AffirmationSessionType } from '../types';

export function useAffirmations() {
  const { session } = useSession();
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [todayLogs, setTodayLogs] = useState<AffirmationLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { setLoading(false); return; }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    Promise.all([
      supabase
        .from('affirmations')
        .select('*')
        .eq('user_id', session.user.id)
        .eq('is_active', true),
      supabase
        .from('affirmation_logs')
        .select('*')
        .eq('user_id', session.user.id)
        .gte('completed_at', todayStart.toISOString()),
    ]).then(([{ data: aff }, { data: logs }]) => {
      setAffirmations(aff ?? []);
      setTodayLogs(logs ?? []);
      setLoading(false);
    });
  }, [session]);

  const logCompletion = async (affirmationId: string, sessionType: AffirmationSessionType) => {
    if (!session) return { error: new Error('Not authenticated') };
    const { data, error } = await supabase
      .from('affirmation_logs')
      .insert({ user_id: session.user.id, affirmation_id: affirmationId, session_type: sessionType })
      .select()
      .single();
    if (!error && data) setTodayLogs(prev => [...prev, data]);
    return { error };
  };

  const createAffirmation = async (beliefId: string, content: string) => {
    if (!session) return { data: null, error: new Error('Not authenticated') };
    const { data, error } = await supabase
      .from('affirmations')
      .insert({ user_id: session.user.id, belief_id: beliefId, content })
      .select()
      .single();
    if (!error && data) setAffirmations(prev => [...prev, data]);
    return { data, error };
  };

  const removeAffirmation = async (id: string) => {
    const { error } = await supabase
      .from('affirmations')
      .update({ is_active: false })
      .eq('id', id);
    if (!error) setAffirmations(prev => prev.filter(a => a.id !== id));
    return { error };
  };

  return { affirmations, todayLogs, loading, logCompletion, createAffirmation, removeAffirmation };
}

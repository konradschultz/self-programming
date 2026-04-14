import { useState, useEffect } from 'react';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';
import type { Belief } from '../types';

export function useBeliefs() {
  const { session } = useSession();
  const [beliefs, setBeliefs] = useState<Belief[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { setLoading(false); return; }
    supabase
      .from('beliefs')
      .select('*')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setBeliefs(data ?? []);
        setLoading(false);
      });
  }, [session]);

  const createBelief = async (title: string) => {
    if (!session) return { data: null, error: new Error('Not authenticated') };
    const { data, error } = await supabase
      .from('beliefs')
      .insert({ user_id: session.user.id, title })
      .select()
      .single();
    if (!error && data) setBeliefs(prev => [data, ...prev]);
    return { data, error };
  };

  const updateBeliefStatus = async (id: string, status: Belief['status']) => {
    const { error } = await supabase
      .from('beliefs')
      .update({ status })
      .eq('id', id);
    if (!error) setBeliefs(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    return { error };
  };

  return { beliefs, loading, createBelief, updateBeliefStatus };
}

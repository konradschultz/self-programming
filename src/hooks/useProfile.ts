import { useState, useEffect } from 'react';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';
import type { Profile } from '../types';

export function useProfile() {
  const { session } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) { setLoading(false); return; }
    supabase
      .from('profiles')
      .select('*')
      .eq('user_id', session.user.id)
      .single()
      .then(({ data }) => {
        setProfile(data);
        setLoading(false);
      });
  }, [session]);

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!session) return { error: new Error('Not authenticated') };
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', session.user.id)
      .select()
      .single();
    if (!error && data) setProfile(data);
    return { error };
  };

  const isOnboarded = Boolean(profile?.core_belief);

  return { profile, loading, updateProfile, isOnboarded };
}

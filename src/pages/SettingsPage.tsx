import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { useProfile } from '../hooks/useProfile';
import { useSession } from '../context/SessionContext';
import supabase from '../supabase';

const SettingsPage = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const { profile, loading, updateProfile } = useProfile();

  const [displayName, setDisplayName] = useState('');
  const [morning, setMorning] = useState('08:00');
  const [afternoon, setAfternoon] = useState('14:00');
  const [evening, setEvening] = useState('21:00');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name ?? '');
      setMorning(profile.notification_morning ?? '08:00');
      setAfternoon(profile.notification_afternoon ?? '14:00');
      setEvening(profile.notification_evening ?? '21:00');
    }
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await updateProfile({
      display_name: displayName || null,
      notification_morning: morning,
      notification_afternoon: afternoon,
      notification_evening: evening,
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/auth/sign-in');
  };

  if (loading) return <AppLayout title="Settings"><LoadingSpinner /></AppLayout>;

  return (
    <AppLayout title="Settings">
      <div className="max-w-lg mx-auto space-y-8">
        <h1 className="text-2xl font-bold text-base-content" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          Settings
        </h1>

        {/* Account */}
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body gap-4">
            <h2 className="card-title text-base" style={{ fontFamily: 'Montserrat, sans-serif' }}>Account</h2>
            <div className="form-control gap-1">
              <label className="label py-0">
                <span className="label-text text-sm text-base-content/60">Email</span>
              </label>
              <input
                type="email"
                className="input input-bordered w-full opacity-60 cursor-not-allowed"
                value={session?.user.email ?? ''}
                readOnly
              />
            </div>
            <div className="form-control gap-1">
              <label className="label py-0">
                <span className="label-text text-sm text-base-content/60">Display Name</span>
              </label>
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="How should we address you?"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Notification times */}
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body gap-4">
            <h2 className="card-title text-base" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Practice Reminders
            </h2>
            <p className="text-sm text-base-content/50 -mt-2">
              Set your preferred times for the 3-6-9 daily practice.
            </p>
            {[
              { label: 'Morning (3×)', value: morning, setter: setMorning },
              { label: 'Afternoon (6×)', value: afternoon, setter: setAfternoon },
              { label: 'Evening (9×)', value: evening, setter: setEvening },
            ].map(({ label, value, setter }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-base-content/70">{label}</span>
                <input
                  type="time"
                  className="input input-bordered input-sm w-32"
                  value={value}
                  onChange={e => setter(e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex items-center gap-3">
          <button className="btn btn-primary flex-1" onClick={handleSave} disabled={saving}>
            {saving ? <span className="loading loading-spinner loading-sm" /> : 'Save Changes'}
          </button>
          {saved && <span className="text-success text-sm">✓ Saved</span>}
        </div>

        {/* Danger zone */}
        <div className="card bg-base-200 border border-error/20">
          <div className="card-body gap-3">
            <h2 className="card-title text-base text-error/70" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Sign Out
            </h2>
            <p className="text-sm text-base-content/50">
              You'll need to sign back in to access your beliefs and affirmations.
            </p>
            <button className="btn btn-outline btn-error btn-sm w-fit" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default SettingsPage;

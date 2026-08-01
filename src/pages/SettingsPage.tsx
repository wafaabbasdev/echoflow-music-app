import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Moon, Bell, Volume2, Monitor, Globe, Shield } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { useState } from 'react';

export function SettingsPage() {
  const { volume, setVolume } = usePlayer();
  const [notifications, setNotifications] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const [highQuality, setHighQuality] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="space-y-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-600 to-zinc-500 shadow-card">
          <SettingsIcon size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
          <p className="text-sm text-subtext">Customize your EchoFlow experience</p>
        </div>
      </motion.div>

      <div className="space-y-4">
        <SettingsGroup title="Playback" icon={<Volume2 size={18} />}>
          <SliderRow label="Volume" value={Math.round(volume * 100)} suffix="%" min={0} max={100} step={1} onChange={(v) => setVolume(v / 100)} />
          <ToggleRow label="Autoplay" description="Continue playing similar songs when your queue ends" value={autoplay} onChange={setAutoplay} />
          <ToggleRow label="High Quality Streaming" description="Stream at 320kbps for the best audio" value={highQuality} onChange={setHighQuality} />
        </SettingsGroup>

        <SettingsGroup title="Appearance" icon={<Monitor size={18} />}>
          <ToggleRow label="Dark Mode" description="Use the dark theme optimized for low light" value={darkMode} onChange={setDarkMode} />
        </SettingsGroup>

        <SettingsGroup title="Notifications" icon={<Bell size={18} />}>
          <ToggleRow label="Push Notifications" description="Get notified about new releases and updates" value={notifications} onChange={setNotifications} />
        </SettingsGroup>

        <SettingsGroup title="Language & Region" icon={<Globe size={18} />}>
          <SelectRow label="Language" options={['English', 'Spanish', 'French', 'German', 'Japanese']} />
          <SelectRow label="Region" options={['United States', 'United Kingdom', 'Canada', 'Australia', 'Japan']} />
        </SettingsGroup>

        <SettingsGroup title="Privacy" icon={<Shield size={18} />}>
          <ToggleRow label="Private Session" description="Hide your listening activity from others" value={false} onChange={() => {}} />
          <ToggleRow label="Share Listening History" description="Allow EchoFlow to use your data for recommendations" value={true} onChange={() => {}} />
        </SettingsGroup>

        <SettingsGroup title="About" icon={<Moon size={18} />}>
          <InfoRow label="Version" value="2.0.1" />
          <InfoRow label="Plan" value="EchoFlow Premium" />
          <InfoRow label="Device" value="Web Browser" />
        </SettingsGroup>
      </div>
    </div>
  );
}

function SettingsGroup({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-5"
    >
      <div className="mb-4 flex items-center gap-2 text-subtext">
        {icon}
        <h3 className="text-sm font-semibold uppercase tracking-wider">{title}</h3>
      </div>
      <div className="space-y-4">{children}</div>
    </motion.div>
  );
}

function ToggleRow({ label, description, value, onChange }: { label: string; description: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-xs text-subtext">{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${value ? 'bg-gradient-to-r from-primary to-accent' : 'bg-white/10'}`}
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-md ${value ? 'right-0.5' : 'left-0.5'}`}
        />
      </button>
    </div>
  );
}

function SliderRow({ label, value, suffix, min, max, step, onChange }: { label: string; value: number; suffix: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-medium text-white">{label}</p>
        <span className="text-xs text-subtext">{value}{suffix}</span>
      </div>
      <div className="group relative h-1.5">
        <div className="absolute inset-0 rounded-full bg-white/10" />
        <div className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${(value / max) * 100}%` }} />
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="absolute inset-0 w-full opacity-0" />
      </div>
    </div>
  );
}

function SelectRow({ label, options }: { label: string; options: string[] }) {
  const [selected, setSelected] = useState(options[0]);
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm font-medium text-white">{label}</p>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="rounded-lg border border-white/10 bg-card px-3 py-1.5 text-sm text-white focus:border-primary/50 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-card">{o}</option>
        ))}
      </select>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-subtext">{label}</p>
      <p className="text-sm font-medium text-white">{value}</p>
    </div>
  );
}

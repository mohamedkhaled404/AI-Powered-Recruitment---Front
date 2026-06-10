import { motion } from 'motion/react';
import { Settings, Bell, Shield, Palette, Users, Key } from 'lucide-react';
import Button from '../../shared/components/Button';

const sections = [
  { icon: Users, label: 'Profile', desc: 'Update your name, email, and profile photo' },
  { icon: Bell, label: 'Notifications', desc: 'Configure email and in-app notification preferences' },
  { icon: Shield, label: 'Security', desc: 'Manage password, 2FA, and active sessions' },
  { icon: Palette, label: 'Appearance', desc: 'Customize the look and feel of your workspace' },
  { icon: Key, label: 'API Keys', desc: 'Manage API keys for integrations' },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your account and workspace preferences</p>
      </motion.div>

      <div className="space-y-3">
        {sections.map((section, i) => (
          <motion.div
            key={section.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-indigo-500/30 transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center">
                <section.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-white font-medium group-hover:text-indigo-400 transition-colors">{section.label}</p>
                <p className="text-gray-400 text-xs mt-0.5">{section.desc}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">Configure</Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

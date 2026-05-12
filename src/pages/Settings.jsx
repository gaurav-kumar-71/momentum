import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Trash2, Key, User, Bell } from 'lucide-react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { exportAllData, importAllData, clearAllData } from '../db/database';

export default function Settings() {
  const { settings, updateSettings, addToast, habits } = useStore();
  const [apiKey, setApiKey] = useState(settings.geminiApiKey || '');
  const [showKey, setShowKey] = useState(false);

  const handleSaveProfile = () => {
    updateSettings({ userName: settings.userName });
    addToast({ type: 'success', message: 'Profile updated' });
  };

  const handleSaveApi = () => {
    updateSettings({ geminiApiKey: apiKey });
    addToast({ type: 'success', message: 'API Key saved successfully' });
  };

  const handleExport = async () => {
    try {
      const dataStr = await exportAllData();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `momentum_backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      addToast({ type: 'success', message: 'Data exported successfully' });
    } catch (e) {
      addToast({ type: 'error', message: 'Failed to export data' });
    }
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        await importAllData(event.target.result);
        addToast({ type: 'success', message: 'Data imported! Please reload app.' });
        setTimeout(() => window.location.reload(), 1500);
      } catch (err) {
        addToast({ type: 'error', message: 'Invalid backup file' });
      }
    };
    reader.readAsText(file);
  };

  const handleClear = async () => {
    if (confirm('Are you sure? This will delete ALL your habits and history permanently. This action cannot be undone.')) {
      if (confirm('Are you ABSOLUTELY sure?')) {
        await clearAllData();
        localStorage.removeItem('momentum_seeded');
        window.location.reload();
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6 max-w-3xl mx-auto pb-20"
    >
      <h1 className="text-3xl font-heading font-bold text-white mb-6">Settings</h1>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-accent-primary/10 text-accent-primary rounded-lg">
            <User size={20} />
          </div>
          <h3 className="font-heading font-bold text-xl text-white">Profile</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-warm-200 mb-2">Display Name</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={settings.userName}
                onChange={e => updateSettings({ userName: e.target.value })}
                className="flex-1 bg-bg-primary border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-primary"
                placeholder="Enter your name"
              />
              <Button onClick={handleSaveProfile}>Save</Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-accent-orchid/10 text-accent-orchid rounded-lg">
            <Key size={20} />
          </div>
          <h3 className="font-heading font-bold text-xl text-white">Gemini AI Integration</h3>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-warm-200">
            Enter your Google Gemini API key to enable the AI Coach feature on the dashboard.
            Get a free key at <a href="https://aistudio.google.com" target="_blank" className="text-accent-orchid hover:underline">aistudio.google.com</a>.
          </p>
          <div>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 rounded-lg px-4 py-2 pr-16 text-white focus:outline-none focus:border-accent-orchid"
                  placeholder="AIzaSy..."
                />
                <button 
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-warm-300 hover:text-white"
                >
                  {showKey ? 'Hide' : 'Show'}
                </button>
              </div>
              <Button variant="primary" className="bg-accent-orchid hover:bg-[#a855f7]" onClick={handleSaveApi}>Save Key</Button>
            </div>
            {settings.geminiApiKey && (
              <p className="mt-2 text-xs text-accent-green flex items-center gap-1">
                <span className="w-2 h-2 bg-accent-green rounded-full inline-block"></span> API Key is currently configured
              </p>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="font-heading font-bold text-xl text-white mb-6">Data Management</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
            <h4 className="font-medium text-white mb-2 flex items-center gap-2"><Download size={16}/> Export Data</h4>
            <p className="text-xs text-warm-200 mb-4">Download a JSON backup of all your habits and history.</p>
            <Button variant="secondary" className="w-full" onClick={handleExport}>Export Backup</Button>
          </div>
          
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
            <h4 className="font-medium text-white mb-2 flex items-center gap-2"><Upload size={16}/> Import Data</h4>
            <p className="text-xs text-warm-200 mb-4">Restore from a previous JSON backup file.</p>
            <label className="block w-full text-center px-4 py-2 bg-warm-400 text-warm-100 hover:bg-warm-300 rounded-lg cursor-pointer transition-colors font-medium">
              Choose File
              <input type="file" accept=".json" className="hidden" onChange={handleImport} />
            </label>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-red-500/20">
          <h4 className="font-medium text-red-500 mb-2 flex items-center gap-2"><Trash2 size={16}/> Danger Zone</h4>
          <p className="text-xs text-warm-200 mb-4">Permanently delete all your data. This cannot be undone.</p>
          <Button variant="danger" onClick={handleClear}>Wipe All Data</Button>
        </div>
      </Card>

      <div className="text-center text-warm-300 text-xs py-4 space-y-1">
        <p>Momentum Habit Tracker v2.0.0</p>
        <p>Powered by React, IndexedDB & Tailwind</p>
      </div>
    </motion.div>
  );
}

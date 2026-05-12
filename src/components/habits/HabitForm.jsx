import { useState, useEffect } from 'react';
import useStore from '../../store/useStore';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { CATEGORIES } from '../../constants/categories';
import { EMOJIS } from '../../constants/emojis';
import { THEME_COLORS } from '../../constants/theme';
import { getTodayStr } from '../../utils/dateUtils';

export default function HabitForm() {
  const { ui: { showModal, editingHabit }, closeModal, addHabit, editHabit, addToast } = useStore();
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'Health',
    frequency: 'Daily',
    customDays: [],
    timeOfDay: 'Anytime',
    color: '#ff6b35',
    emoji: '💧'
  });

  useEffect(() => {
    if (editingHabit) {
      setFormData(editingHabit);
    } else {
      setFormData({
        name: '',
        category: 'Health',
        frequency: 'Daily',
        customDays: [],
        timeOfDay: 'Anytime',
        color: THEME_COLORS[0],
        emoji: EMOJIS[0]
      });
    }
  }, [editingHabit, showModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      addToast({ type: 'error', message: 'Habit name is required' });
      return;
    }

    const payload = {
      ...formData,
      id: editingHabit ? editingHabit.id : `habit_${Date.now()}`,
      createdAt: editingHabit ? editingHabit.createdAt : getTodayStr()
    };

    if (editingHabit) {
      editHabit(payload);
      addToast({ type: 'success', message: 'Habit updated!' });
    } else {
      addHabit(payload);
      addToast({ type: 'success', message: 'Habit created!' });
    }
    closeModal();
  };

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <Modal isOpen={showModal} onClose={closeModal} title={editingHabit ? "Edit Habit" : "New Habit"}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-warm-200 mb-2">Habit Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            className="w-full bg-bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary transition-colors"
            placeholder="e.g. Drink 8 glasses of water"
            autoFocus
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-warm-200 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
              className="w-full bg-bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary appearance-none"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-warm-200 mb-2">Time of Day</label>
            <select
              value={formData.timeOfDay}
              onChange={e => setFormData({...formData, timeOfDay: e.target.value})}
              className="w-full bg-bg-primary border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-primary appearance-none"
            >
              {['Anytime', 'Morning', 'Afternoon', 'Evening'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-warm-200 mb-2">Frequency</label>
          <div className="flex gap-2">
            {['Daily', 'Weekdays', 'Custom'].map(f => (
              <button
                key={f}
                type="button"
                onClick={() => setFormData({...formData, frequency: f})}
                className={`flex-1 py-2 rounded-lg border text-sm transition-colors ${
                  formData.frequency === f 
                    ? 'bg-accent-primary/20 border-accent-primary text-accent-primary' 
                    : 'border-white/10 text-warm-200 hover:border-white/30'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          
          {formData.frequency === 'Custom' && (
            <div className="flex justify-between mt-3">
              {daysOfWeek.map((d, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    const newDays = formData.customDays.includes(i)
                      ? formData.customDays.filter(day => day !== i)
                      : [...formData.customDays, i];
                    setFormData({...formData, customDays: newDays});
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                    formData.customDays?.includes(i)
                      ? 'bg-accent-primary text-white'
                      : 'bg-white/5 text-warm-200 hover:bg-white/10'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-warm-200 mb-2">Appearance</label>
          <div className="flex gap-4 items-center mb-4">
            <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center text-3xl">
              {formData.emoji}
            </div>
            <div className="flex-1 flex gap-2 flex-wrap">
              {THEME_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFormData({...formData, color: c})}
                  className="w-8 h-8 rounded-full border-2 transition-transform hover:scale-110"
                  style={{ backgroundColor: c, borderColor: formData.color === c ? 'white' : 'transparent' }}
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-8 gap-2 bg-white/5 p-3 rounded-xl max-h-40 overflow-y-auto custom-scrollbar">
            {EMOJIS.map(e => (
              <button
                key={e}
                type="button"
                onClick={() => setFormData({...formData, emoji: e})}
                className="text-xl hover:scale-125 transition-transform"
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
          <Button variant="ghost" onClick={closeModal} type="button">Cancel</Button>
          <Button variant="primary" type="submit">Save Habit</Button>
        </div>
      </form>
    </Modal>
  );
}

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface HabitFormProps {
  onAdd: (name: string, color: string) => void;
}

const COLORS = [
  '#E8F5E9', // Soft Green
  '#E3F2FD', // Soft Blue
  '#FFF3E0', // Soft Orange
  '#F3E5F5', // Soft Purple
  '#FCE4EC', // Soft Pink
  '#EFEBE9', // Soft Brown
];

export default function HabitForm({ onAdd }: HabitFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), selectedColor);
      setName('');
      setIsOpen(false);
    }
  };

  return (
    <div className="mb-8">
      {!isOpen ? (
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => setIsOpen(true)}
          className="w-full py-6 border border-[#c5a059]/20 bg-[#0c0c0c] text-[#c5a059] flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] hover:bg-[#c5a059]/10 transition-all font-sans-arabic"
          id="add-habit-trigger"
        >
          <Plus size={16} />
          <span>إضافة عادة جديدة +</span>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0c0c0c] p-8 border border-[#c5a059]/40 shadow-2xl"
        >
          <form onSubmit={handleSubmit}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[#c5a059] text-xl font-light">تأسيس عادة</h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#666] hover:text-[#c5a059]"
                id="close-form"
              >
                <X size={20} />
              </button>
            </div>
            
            <input
              autoFocus
              type="text"
              placeholder="وصف العادة..."
              className="w-full bg-[#050505] p-5 border border-[#222] text-[#e0e0e0] mb-6 focus:border-[#c5a059] outline-none transition-all placeholder:text-[#333]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="habit-name-input"
            />

            <div className="flex gap-4 mb-8">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-6 h-6 rounded-full border transition-all",
                    selectedColor === color ? "border-[#c5a059] scale-125 ring-2 ring-[#c5a059]/20" : "border-transparent opacity-40 hover:opacity-100"
                  )}
                  style={{ backgroundColor: color }}
                  id={`color-btn-${color}`}
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#c5a059] text-black text-xs uppercase font-bold tracking-[0.2em] hover:bg-[#d4b474] transition-all"
              id="submit-habit"
            >
              حفظ في المعمار
            </button>
          </form>
        </motion.div>
      )}
    </div>
  );
}

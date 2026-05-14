import React from 'react';
import { motion } from 'motion/react';
import { Check, Trash2, Trophy } from 'lucide-react';
import { Habit } from '../types';
import { cn } from '../lib/utils';

interface HabitItemProps {
  habit: Habit;
  completed: boolean;
  streak: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const HabitItem: React.FC<HabitItemProps> = ({ habit, completed, streak, onToggle, onDelete }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="group relative flex items-center justify-between p-6 bg-[#0c0c0c] border border-[#1a1a1a] hover:border-[#c5a059]/40 transition-all mb-4"
    >
      <div className="flex gap-5 items-center flex-1 min-w-0">
        <div 
          onClick={() => onToggle(habit.id)}
          className={cn(
            "w-12 h-12 border rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 text-xs font-sans-arabic",
            completed 
              ? "bg-[#c5a059] text-black border-[#c5a059]" 
              : "border-[#c5a059]/30 text-[#c5a059] hover:bg-[#c5a059]/10"
          )}
        >
          {completed ? <Check size={16} strokeWidth={3} /> : "٠" + (streak > 9 ? streak : streak)}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={cn(
            "text-lg transition-all duration-300",
            completed ? "text-[#666] line-through decoration-[#c5a059]/40" : "text-[#e0e0e0]"
          )}>
            {habit.name}
          </h4>
          <p className="text-[10px] text-[#666] uppercase tracking-[0.1em] font-sans-arabic mt-1">
            سلسلة الإنجاز: {streak} يوماً متواصلاً
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div 
          onClick={() => onToggle(habit.id)}
          className={cn(
            "w-6 h-6 border transition-all cursor-pointer flex items-center justify-center",
            completed 
              ? "bg-[#c5a059] border-[#c5a059] text-black" 
              : "border-[#333] hover:border-[#c5a059]"
          )}
        >
          {completed && <Check size={12} strokeWidth={4} />}
        </div>
        
        <button
          onClick={() => onDelete(habit.id)}
          className="p-2 text-[#333] hover:text-red-900/80 transition-colors"
          id={`delete-${habit.id}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default HabitItem;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns';
import { ar } from 'date-fns/locale';
import { Sparkles, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Habit, HabitLog } from './types';
import HabitForm from './components/HabitForm';
import HabitItem from './components/HabitItem';
import { getTodayStr, cn } from './lib/utils';

export default function App() {
  // ... (State and logic remains the same)
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('habits');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<HabitLog[]>(() => {
    const saved = localStorage.getItem('habit_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('habit_logs', JSON.stringify(logs));
  }, [logs]);

  const addHabit = (name: string, color: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      color,
      createdAt: Date.now(),
    };
    setHabits([newHabit, ...habits]);
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
    setLogs(logs.filter(l => l.habitId !== id));
  };

  const toggleHabit = (habitId: string) => {
    const today = getTodayStr();
    const existingIndex = logs.findIndex(l => l.habitId === habitId && l.date === today);

    if (existingIndex > -1) {
      const newLogs = [...logs];
      newLogs[existingIndex].completed = !newLogs[existingIndex].completed;
      setLogs(newLogs);
    } else {
      setLogs([...logs, { habitId, date: today, completed: true }]);
    }
  };

  const calculateStreak = (habitId: string) => {
    let streak = 0;
    const habitLogs = logs
      .filter(l => l.habitId === habitId && l.completed)
      .sort((a, b) => b.date.localeCompare(a.date));

    if (habitLogs.length === 0) return 0;
    const today = getTodayStr();
    const completedToday = logs.some(l => l.habitId === habitId && l.date === today && l.completed);
    
    let expectedDate = completedToday ? new Date() : addDays(new Date(), -1);
    let currentIdx = 0;

    while (currentIdx < habitLogs.length) {
      const logDate = parseISO(habitLogs[currentIdx].date);
      if (isSameDay(logDate, expectedDate)) {
        streak++;
        expectedDate = addDays(expectedDate, -1);
        currentIdx++;
      } else {
        break;
      }
    }
    return streak;
  };

  const todayStr = getTodayStr();
  const completedTodayCount = habits.filter(h => 
    logs.some(l => l.habitId === h.id && l.date === todayStr && l.completed)
  ).length;

  const weekDays = useMemo(() => {
    const start = startOfWeek(new Date(), { weekStartsOn: 6 });
    return Array.from({ length: 7 }).map((_, i) => addDays(start, i));
  }, []);

  const totalStreak = useMemo(() => {
    if (habits.length === 0) return 0;
    return Math.max(...habits.map(h => calculateStreak(h.id)), 0);
  }, [habits, logs]);

  const completionRate = habits.length > 0 ? Math.round((completedTodayCount / habits.length) * 100) : 0;

  return (
    <div className="bg-[#050505] min-h-screen text-[#e0e0e0] flex flex-col font-serif pb-20">
      {/* Header */}
      <header className="flex justify-between items-end px-8 pt-12 pb-8 border-b border-[#c5a059]/20 max-w-4xl mx-auto w-full">
        <div>
          <h1 className="text-4xl font-light tracking-tight text-[#c5a059]">مِعمار العادات</h1>
          <p className="text-[10px] text-[#888] mt-2 uppercase tracking-[0.2em] font-sans-arabic">
            {format(new Date(), 'EEEE، d MMMM yyyy', { locale: ar })}
          </p>
        </div>
        <div className="flex gap-8">
          <div className="text-center">
            <span className="block text-[#c5a059] font-bold text-xl font-sans-arabic">{completionRate}%</span>
            <span className="text-[9px] text-[#666] uppercase tracking-widest font-sans-arabic">نسبة الإنجاز</span>
          </div>
          <div className="text-center">
            <span className="block text-[#c5a059] font-bold text-xl font-sans-arabic">{totalStreak}</span>
            <span className="text-[9px] text-[#666] uppercase tracking-widest font-sans-arabic">أطول سلسلة</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full px-8 py-10">
        {/* Metrics Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#0c0c0c] border border-[#1a1a1a] p-6 relative rounded-sm group overflow-hidden">
            <div className="absolute top-0 right-0 w-[2px] h-full bg-[#c5a059] opacity-50 transition-opacity group-hover:opacity-100" />
            <h3 className="text-[#666] text-[10px] uppercase mb-2 tracking-widest font-sans-arabic">التركيز الحالي</h3>
            <p className="text-xl font-light">{habits.length > 0 ? habits[0].name : "تأسيس معمارك"}</p>
            <p className="text-[#c5a059] text-[10px] mt-2 font-sans-arabic tracking-wide italic">استمر في البناء</p>
          </div>
          
          <div className="bg-[#0c0c0c] border border-[#1a1a1a] p-6 rounded-sm">
            <h3 className="text-[#666] text-[10px] uppercase mb-2 tracking-widest font-sans-arabic">حالة الأسبوع</h3>
            <div className="h-1 bg-[#1a1a1a] w-full mt-4 mb-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                className="h-full bg-[#c5a059]" 
              />
            </div>
            <p className="text-[#888] text-[9px] font-sans-arabic uppercase">إنجاز اليوم المكتمل</p>
          </div>

          <div className="bg-[#0c0c0c] border border-[#1a1a1a] p-6 rounded-sm">
            <h3 className="text-[#666] text-[10px] uppercase mb-2 tracking-widest font-sans-arabic">رسالة معمارية</h3>
            <p className="text-sm italic opacity-60 leading-relaxed font-light">"النظام هو روح الكون، والتكرار هو معمار الإبداع."</p>
          </div>
        </section>

        {/* Weekly Preview */}
        <section className="mb-16">
          <div className="flex justify-between gap-3">
             {weekDays.map((day, i) => {
              const isToday = isSameDay(day, new Date());
              return (
                <div key={i} className="flex flex-col items-center gap-3 flex-1">
                  <span className="text-[9px] uppercase font-bold text-[#444] tracking-widest font-sans-arabic">
                    {format(day, 'EEE', { locale: ar })}
                  </span>
                  <div className={cn(
                    "w-full aspect-square border transition-all flex items-center justify-center text-xs font-sans-arabic",
                    isToday ? "border-[#c5a059] text-[#c5a059] bg-[#c5a059]/5" : "border-[#1a1a1a] text-[#444]"
                  )}>
                    {format(day, 'd')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Habtis List */}
        <div className="mb-10">
          <h2 className="text-[#c5a059] text-2xl font-light mb-8">عاداتك النشطة</h2>
          <HabitForm onAdd={addHabit} />
          
          <div className="mt-10">
            <AnimatePresence mode="popLayout">
              {habits.map(habit => (
                <HabitItem
                  key={habit.id}
                  habit={habit}
                  completed={logs.some(l => l.habitId === habit.id && l.date === todayStr && l.completed)}
                  streak={calculateStreak(habit.id)}
                  onToggle={toggleHabit}
                  onDelete={deleteHabit}
                />
              ))}
            </AnimatePresence>

            {habits.length === 0 && (
              <div className="py-32 text-center border border-[#1a1a1a] bg-[#080808]">
                <p className="text-[#333] text-sm uppercase tracking-widest font-sans-arabic">لا يوجد معمار قائم حالياً</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="h-20 bg-[#0a0a0a] border-t border-[#1a1a1a] flex items-center px-12 justify-center mt-auto">
        <p className="text-[9px] uppercase tracking-[0.4em] text-[#333] font-sans-arabic">مِعمار • العادات اليومية</p>
      </footer>
    </div>
  );
}

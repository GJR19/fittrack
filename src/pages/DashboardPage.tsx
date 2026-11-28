import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Clock, Flame, Plus, Zap } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { Reveal } from '../components/common/Reveal';
import { StatCard } from '../components/common/StatCard';
import { TodaysWorkoutCard } from '../components/dashboard/TodaysWorkoutCard';
import { WeeklyActivityChart } from '../components/dashboard/WeeklyActivityChart';
import { RecentActivityList } from '../components/dashboard/RecentActivityList';
import { useFitTrackData } from '../hooks/useFitTrackData';
import { formatEyebrowDate, getTodayIsoDate } from '../utils/formatters';

export const DashboardPage: React.FC = () => {
  const { plans, history } = useFitTrackData();

  const stats = useMemo(() => {
    const totalWorkouts = history.length;
    const totalMinutes = Math.round(
      history.reduce((sum, s) => sum + s.durationSeconds, 0) / 60
    );
    const totalCalories = history.reduce((sum, s) => sum + s.estimatedCalories, 0);

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const thisWeek = history.filter((h) => {
      const [y, m, d] = h.date.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      return dt >= sevenDaysAgo;
    }).length;

    return { totalWorkouts, totalMinutes, totalCalories, thisWeek };
  }, [history]);

  const todaysPlan = useMemo(() => {
    const today = getTodayIsoDate();
    return plans.find((p) => p.date === today) ?? plans[0];
  }, [plans]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionLabel text={formatEyebrowDate()} />
          <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
            READY TO MOVE?
          </h1>
        </div>
        <Link to="/plans/new" className="btn-dark-outline px-4 py-2.5 self-start sm:self-auto">
          <Plus className="w-3.5 h-3.5" />
          <span>NEW PLAN</span>
        </Link>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Reveal delay={0}>
          <StatCard
            label="TOTAL WORKOUTS"
            value={stats.totalWorkouts}
            icon={<Activity className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={60}>
          <StatCard
            label="TOTAL DURATION"
            value={stats.totalMinutes}
            unit="min"
            icon={<Clock className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={120}>
          <StatCard
            label="EST. CALORIES"
            value={stats.totalCalories}
            unit="kcal"
            subtext="Estimate, not a measurement"
            icon={<Flame className="w-4 h-4" />}
          />
        </Reveal>
        <Reveal delay={180}>
          <StatCard
            label="THIS WEEK"
            value={stats.thisWeek}
            icon={<Zap className="w-4 h-4" />}
          />
        </Reveal>
      </div>

      {/* Today's Workout */}
      <Reveal delay={100}>
        <TodaysWorkoutCard plan={todaysPlan} />
      </Reveal>

      {/* Weekly Activity Chart */}
      <Reveal delay={140}>
        <WeeklyActivityChart history={history} />
      </Reveal>

      {/* Recent Activity */}
      <Reveal delay={160}>
        <RecentActivityList history={history} />
      </Reveal>
    </div>
  );
};

'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Stats {
  totalAccounts: number;
  activeAccounts: number;
  totalHackathons: number;
  upcomingHackathons: number;
  totalProjects: number;
  submittedProjects: number;
  totalWins: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalAccounts: 0,
    activeAccounts: 0,
    totalHackathons: 0,
    upcomingHackathons: 0,
    totalProjects: 0,
    submittedProjects: 0,
    totalWins: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        // Fetch accounts stats
        const { count: totalAccounts } = await supabase
          .from('accounts')
          .select('*', { count: 'exact', head: true });

        const { count: activeAccounts } = await supabase
          .from('accounts')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'active');

        // Fetch hackathons stats
        const { count: totalHackathons } = await supabase
          .from('hackathons')
          .select('*', { count: 'exact', head: true });

        const { count: upcomingHackathons } = await supabase
          .from('hackathons')
          .select('*', { count: 'exact', head: true })
          .in('status', ['discovered', 'planned'])
          .gt('submission_deadline', new Date().toISOString());

        // Fetch projects stats
        const { count: totalProjects } = await supabase
          .from('projects')
          .select('*', { count: 'exact', head: true });

        const { count: submittedProjects } = await supabase
          .from('projects')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'submitted');

        // Fetch submissions stats
        const { count: totalWins } = await supabase
          .from('submissions')
          .select('*', { count: 'exact', head: true })
          .in('status', ['winner', 'finalist']);

        setStats({
          totalAccounts: totalAccounts || 0,
          activeAccounts: activeAccounts || 0,
          totalHackathons: totalHackathons || 0,
          upcomingHackathons: upcomingHackathons || 0,
          totalProjects: totalProjects || 0,
          submittedProjects: submittedProjects || 0,
          totalWins: totalWins || 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Accounts',
      value: stats.totalAccounts,
      subtitle: `${stats.activeAccounts} active`,
      icon: '👤',
    },
    {
      title: 'Hackathons',
      value: stats.totalHackathons,
      subtitle: `${stats.upcomingHackathons} upcoming`,
      icon: '🏆',
    },
    {
      title: 'Projects',
      value: stats.totalProjects,
      subtitle: `${stats.submittedProjects} submitted`,
      icon: '💻',
    },
    {
      title: 'Wins',
      value: stats.totalWins,
      subtitle: `${stats.totalProjects > 0 ? Math.round((stats.totalWins / stats.totalProjects) * 100) : 0}% win rate`,
      icon: '🎉',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-2xl">{card.icon}</div>
              <div className="text-3xl font-bold">{card.value}</div>
            </div>
            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {card.title}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              {card.subtitle}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/accounts"
            className="p-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <div className="text-lg font-medium mb-1">➕ Add Account</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Register a new DevPost account
            </div>
          </a>
          <a
            href="/hackathons"
            className="p-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <div className="text-lg font-medium mb-1">🔍 Discover Hackathons</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Find new hackathons to participate in
            </div>
          </a>
          <a
            href="/projects"
            className="p-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
          >
            <div className="text-lg font-medium mb-1">🚀 Create Project</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Generate a new hackathon project
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { AiOutlineCode } from 'lucide-react';
import clsx from 'clsx';
import useSession from 'next-auth/react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchKPIs, fetchRecentActivity } from 'api/dashboard';
import { Loading } from 'components/Loading';

export const DashboardPage = () => {
  const session = useSession();
  const [kpiData, setKpiData] = useState(null);
  const [recentActivity, setRecentActivity] = useState(null);

  const { data, error, isLoading } = useQuery(
    ['kpiData', session?.user.id],
    async () => fetchKPIs(session?.user.id),
    {
      retry: 3,
      refetchOnWindowFocus: false,
    }
  );

  const { data: recentActivityData, error: recentActivityError, isLoading: isRecentActivityLoading } = useQuery(
    ['recentActivity', session?.user.id],
    async () => fetchRecentActivity(session?.user.id),
    {
      retry: 3,
      refetchOnWindowFocus: false,
    }
  );

  useEffect(() => {
    setKpiData(data);
    setRecentActivity(recentActivityData);
  }, [data, recentActivityData]);

  if (isLoading || isRecentActivityLoading) {
    return <Loading />;
  }

  if (error || recentActivityError) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-3xl font-bold mb-4">Error</h1>
        <p className="text-lg text-center">Failed to load data</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-lg mb-8">Good morning, {session?.user.name}</p>
      <div className="grid grid-cols-4 gap-8 mb-8">
        {kpiData?.map((kpi, index) => (
          <div key={index} className="flex flex-col items-center justify-center">
            <AiOutlineCode className="text-3xl mb-4" />
            <h2 className="text-2xl font-bold mb-2">{kpi.title}</h2>
            <p className="text-lg text-center">{kpi.value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center justify-center mb-8">
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
        <ul>
          {recentActivity?.map((activity, index) => (
            <li key={index} className="text-lg text-center mb-2">
              {activity.timestamp} - {activity.description}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap justify-center mb-8">
        <button className={clsx('px-4 py-2 bg-blue-500 text-white rounded', 'hover:bg-blue-700')}>Action 1</button>
        <button className={clsx('px-4 py-2 bg-blue-500 text-white rounded', 'hover:bg-blue-700')}>Action 2</button>
      </div>
    </div>
  );
};
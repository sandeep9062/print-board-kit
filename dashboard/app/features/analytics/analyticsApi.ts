import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { AnalyticsData, DashboardStats } from '../../types';

export const analyticsApi = createApi({
  reducerPath: 'analyticsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`
  }),
  tagTypes: ['Analytics'],
  endpoints: (builder) => ({
    getAnalytics: builder.query<AnalyticsData, void>({
      query: () => 'analytics',
      providesTags: ['Analytics'],
    }),
    getDashboardStats: builder.query<DashboardStats, void>({
      query: () => 'analytics/dashboard-stats',
      providesTags: ['Analytics'],
    }),
  }),
});

export const {
  useGetAnalyticsQuery,
  useGetDashboardStatsQuery,
} = analyticsApi;

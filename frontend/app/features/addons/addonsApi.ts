import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Addon } from '../../types';

export const addonsApi = createApi({
  reducerPath: 'addonsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`
  }),
  tagTypes: ['Addons'],
  endpoints: (builder) => ({
    getAddons: builder.query<Addon[], void>({
      query: () => 'addons',
      providesTags: ['Addons'],
    }),
    getAddon: builder.query<Addon, number>({
      query: (id) => `addons/${id}`,
      providesTags: (result, error, id) => [{ type: 'Addons', id }],
    }),
    createAddon: builder.mutation<Addon, Omit<Addon, 'id'>>({
      query: (addon) => ({
        url: 'addons',
        method: 'POST',
        body: addon,
      }),
      invalidatesTags: ['Addons'],
    }),
    updateAddon: builder.mutation<Addon, Addon>({
      query: (addon) => ({
        url: `addons/${addon.id}`,
        method: 'PUT',
        body: addon,
      }),
      invalidatesTags: ['Addons'],
    }),
    deleteAddon: builder.mutation<void, number>({
      query: (id) => ({
        url: `addons/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Addons'],
    }),
  }),
});

export const {
  useGetAddonsQuery,
  useGetAddonQuery,
  useCreateAddonMutation,
  useUpdateAddonMutation,
  useDeleteAddonMutation,
} = addonsApi;

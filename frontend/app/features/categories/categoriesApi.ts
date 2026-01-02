import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Category } from '../../types';

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`
  }),
  tagTypes: ['Categories'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => 'categories',
      transformResponse: (response: { success: boolean; data: any[] }) => {
        return response.data.map(cat => ({
          id: cat.id,
          name: cat.name,
          industry: cat.industry || cat.name,
          basePrice: parseFloat(cat.base_price) || 49.99,
          premiumSurcharge: parseFloat(cat.premium_surcharge) || 15.00,
          signs: cat.signs || [],
          media: Array.isArray(cat.media) ? cat.media : [{ type: 'image', url: '/placeholder.svg' }],
          isActive: cat.is_active !== undefined ? cat.is_active : true
        }));
      },
      providesTags: ['Categories'],
    }),
    getCategory: builder.query<Category, string>({
      query: (id) => `categories/${id}`,
      transformResponse: (response: { success: boolean; data: any }) => {
        const cat = response.data;
        return {
          id: cat.id,
          name: cat.name,
          industry: cat.industry || cat.name,
          basePrice: parseFloat(cat.base_price) || 49.99,
          premiumSurcharge: parseFloat(cat.premium_surcharge) || 15.00,
          signs: cat.signs || [],
          media: Array.isArray(cat.media) ? cat.media : [{ type: 'image', url: '/placeholder.svg' }],
          isActive: cat.is_active !== undefined ? cat.is_active : true
        };
      },
      providesTags: (result, error, id) => [{ type: 'Categories', id }],
    }),
    updateCategory: builder.mutation<Category, Category>({
      query: (category) => ({
        url: `categories/${category.id}`,
        method: 'PUT',
        body: {
          name: category.name,
          industry: category.industry,
          icon: category.industry.toLowerCase(),
          description: `${category.industry} signage category`,
          media: category.media,
          base_price: category.basePrice,
          premium_surcharge: category.premiumSurcharge,
          is_active: category.isActive
        },
      }),
      invalidatesTags: ['Categories'],
    }),
    createCategory: builder.mutation<Category, Omit<Category, 'id'>>({
      query: (category) => ({
        url: 'categories',
        method: 'POST',
        body: {
          id: category.name.toLowerCase().replace(' ', '_'),
          name: category.name,
          industry: category.industry,
          icon: category.industry.toLowerCase(),
          description: `${category.industry} signage category`,
          media: category.media,
          signs: category.signs,
          base_price: category.basePrice,
          premium_surcharge: category.premiumSurcharge,
          is_active: category.isActive
        },
      }),
      invalidatesTags: ['Categories'],
    }),
    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({
        url: `categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Categories'],
    }),
    updateCategorySigns: builder.mutation<void, { id: string; signs: string[] }>({
      query: ({ id, signs }) => ({
        url: `categories/${id}/signs`,
        method: 'PUT',
        body: { signs },
      }),
      invalidatesTags: ['Categories'],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useUpdateCategoryMutation,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useUpdateCategorySignsMutation,
} = categoriesApi;

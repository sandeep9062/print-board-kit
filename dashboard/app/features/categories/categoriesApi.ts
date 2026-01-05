import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Category } from '../../types';

interface CategoryApiResponse {
  success: boolean;
  data: {
    id: string;
    name: string;
    industry?: string;
    stickerkit_price?: string | number;
    standardkit_price?: string | number;
    premiumkit_price?: string | number;
    signs?: string[];
    media?: Array<{ type: string; url: string }>;
    is_active?: boolean;
  };
}

interface CategoriesApiResponse {
  success: boolean;
  data: CategoryApiResponse['data'][];
}

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}/api`
  }),
  tagTypes: ['Categories'],
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => 'categories',
      transformResponse: (response: any) => {
        return response.data.map((cat: any) => ({
          id: cat.id,
          name: cat.name,
          industry: cat.industry || cat.name,
          stickerkit_price: parseFloat(String(cat.stickerkit_price || 0)) || 1400.16,
          standardkit_price: parseFloat(String(cat.standardkit_price || 0)) || 1680.19,
          premiumkit_price: parseFloat(String(cat.premiumkit_price || 0)) || 1932.22,
          signs: Array.isArray(cat.signs) ? cat.signs.map((sign: any) => ({
            id: sign.id,
            category_id: sign.category_id,
            sign_text: sign.sign_text,
            size: sign.size || '',
            stickerkit_price: parseFloat(String(sign.stickerkit_price || 0)) || 50.16,
            standardkit_price: parseFloat(String(sign.standardkit_price || 0)) || 60.19,
            premiumkit_price: parseFloat(String(sign.premiumkit_price || 0)) || 69.22,
            media: Array.isArray(sign.media) ? sign.media : [],
            is_active: sign.is_active !== undefined ? sign.is_active : true
          })) : [],
          media: Array.isArray(cat.media) ? cat.media : [{ type: 'image', url: '/placeholder.svg' }],
          isActive: cat.is_active !== undefined ? cat.is_active : true
        }));
      },
      providesTags: ['Categories'],
    }),
    getCategory: builder.query<Category, string>({
      query: (id) => `categories/${id}`,
      transformResponse: (response: any) => {
        const cat = response.data;
        return {
          id: cat.id,
          name: cat.name,
          industry: cat.industry || cat.name,
          stickerkit_price: parseFloat(String(cat.stickerkit_price || 0)) || 1400.16,
          standardkit_price: parseFloat(String(cat.standardkit_price || 0)) || 1680.19,
          premiumkit_price: parseFloat(String(cat.premiumkit_price || 0)) || 1932.22,
          signs: Array.isArray(cat.signs) ? cat.signs.map((sign: any) => ({
            id: sign.id,
            category_id: sign.category_id,
            sign_text: sign.sign_text,
            size: sign.size || '',
            stickerkit_price: parseFloat(String(sign.stickerkit_price || 0)) || 50.16,
            standardkit_price: parseFloat(String(sign.standardkit_price || 0)) || 60.19,
            premiumkit_price: parseFloat(String(sign.premiumkit_price || 0)) || 69.22,
            media: Array.isArray(sign.media) ? sign.media : [],
            is_active: sign.is_active !== undefined ? sign.is_active : true
          })) : [],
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
          stickerkit_price: category.stickerkit_price,
          standardkit_price: category.standardkit_price,
          premiumkit_price: category.premiumkit_price,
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
          stickerkit_price: category.stickerkit_price,
          standardkit_price: category.standardkit_price,
          premiumkit_price: category.premiumkit_price,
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
    updateCategorySigns: builder.mutation<void, { id: string; signs: any[] }>({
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

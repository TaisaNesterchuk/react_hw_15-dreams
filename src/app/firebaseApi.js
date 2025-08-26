import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import DbOperations from '../entities/DbOperations'

const db = new DbOperations('dreams')

export const firebaseApi = createApi({
  reducerPath: 'firebaseApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Dreams'],
  endpoints: (builder) => ({
    getDreams: builder.query({
      async queryFn() {
        try {
          const data = await db.getAll()
          return { data }
        } catch (error) {
          return { error}
        }
      },
      providesTags: ['Dreams'],
    }),

    getDreamById: builder.query({
      async queryFn(id) {
        try {
          const data = await db.getById(id)
          return { data }
        } catch (error) {
          return { error }
        }
      },
    }),

    addDream: builder.mutation({
      async queryFn(dream) {
        try {
          await db.add(dream)
          return { data: true }
        } catch (error) {
          return { error }
        }
      },
      invalidatesTags: ['Dreams'],
    }),

    updateDream: builder.mutation({
      async queryFn({ id, data }) {
        try {
          await db.update(id, data)
          return { data: true }
        } catch (error) {
          return { error }
        }
      },
      invalidatesTags: ['Dreams'],
    }),

    deleteDream: builder.mutation({
      async queryFn(id) {
        try {
          await db.delete(id)
          return { data: true }
        } catch (error) {
          return { error }
        }
      },
      invalidatesTags: ['Dreams'],
    }),
  }),
})

export const {
  useGetDreamsQuery,
  useGetDreamByIdQuery,
  useAddDreamMutation,
  useUpdateDreamMutation,
  useDeleteDreamMutation,
} = firebaseApi

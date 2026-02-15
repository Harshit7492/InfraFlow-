import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '@/store'

/**
 * Base query with auth token
 */
const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  credentials: 'include', // important for cookies if backend uses them
  prepareHeaders: (headers, { getState }) => {
    // const token = (getState() as RootState).auth?.accessToken

    // if (token) {
    //   headers.set('authorization', `Bearer ${token}`)
    // }

    headers.set('Content-Type', 'application/json')
    return headers
  },
})

/**
 * Auto retry on network errors (like Netflix/Amazon apps)
 */
const baseQueryWithRetry = retry(rawBaseQuery, { maxRetries: 2 })

/**
 * Optional: Handle 401 globally (token expired)
 */
const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQueryWithRetry(args, api, extraOptions)

  if (result.error && result.error.status === 401) {
    // Example: dispatch logout or refresh token flow
    api.dispatch({ type: 'auth/logout' })
  }

  return result
}

/**
 * Base API (Single Source of Truth)
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['User', 'Auth', 'Product', 'Order', 'Booking'],
  endpoints: () => ({}), // endpoints injected per feature
})

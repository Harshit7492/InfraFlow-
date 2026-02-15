import { baseApi } from '@/utils/baseApi'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    // 🔐 LOGIN
    login: builder.mutation<any, { email: string; password: string }>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),

    // 📝 REGISTER
    register: builder.mutation<any, any>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),

    // 🚪 LOGOUT
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
    }),

    // ♻️ REFRESH TOKEN
    refreshToken: builder.mutation<any, void>({
      query: () => ({
        url: '/auth/refresh-token',
        method: 'POST',
      }),
    }),

    // 👤 GET CURRENT USER
    getMe: builder.query<any, void>({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),

    // 📧 RESEND VERIFICATION EMAIL (QUERY PARAM)
    resendVerification: builder.mutation<void, { email: string }>({
      query: ({ email }) => ({
        url: `/auth/resend-verification?email=${email}`,
        method: 'POST',
      }),
    }),

    // 🔑 FORGOT PASSWORD
    forgotPassword: builder.mutation<void, { email: string }>({
      query: (body) => ({
        url: '/auth/forgot-password',
        method: 'POST',
        body,
      }),
    }),

    // 🔁 RESET PASSWORD
    resetPassword: builder.mutation<void, { token: string; password: string }>({
      query: (body) => ({
        url: '/auth/reset-password',
        method: 'POST',
        body,
      }),
    }),

    // 📩 VERIFY EMAIL (TOKEN PARAM)
    verifyEmail: builder.query<void, { token: string }>({
      query: ({ token }) => `/auth/verify-email/${token}`,
    }),

    // 🔒 CHANGE PASSWORD
    changePassword: builder.mutation<void, { oldPassword: string; newPassword: string }>({
      query: (body) => ({
        url: '/auth/change-password',
        method: 'PUT',
        body,
      }),
    }),

    // 🧾 UPDATE PROFILE (PUT BODY)
    updateProfile: builder.mutation<any, any>({
      query: (body) => ({
        url: '/auth/update-profile',
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['Auth'],
    }),

    // 🖼️ UPLOAD AVATAR (FORM DATA)
    uploadAvatar: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: '/auth/upload-avatar',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Auth'],
    }),

    // ❌ DELETE ACCOUNT (DELETE METHOD)
    deleteAccount: builder.mutation<void, { userId: string }>({
      query: ({ userId }) => ({
        url: `/auth/${userId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Auth'],
    }),

    // 🧠 GET USER SESSIONS (WITH QUERY PARAMS)
    getSessions: builder.query<any, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) =>
        `/auth/sessions?page=${page}&limit=${limit}`,
    }),

    // 🚫 REVOKE SESSION
    revokeSession: builder.mutation<void, { sessionId: string }>({
      query: ({ sessionId }) => ({
        url: `/auth/sessions/${sessionId}`,
        method: 'DELETE',
      }),
    }),

  }),
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useGetMeQuery,
  useResendVerificationMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useVerifyEmailQuery,
  useChangePasswordMutation,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useDeleteAccountMutation,
  useGetSessionsQuery,
  useRevokeSessionMutation,
} = authApi

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isSidebarOpen: false,
  isModalOpen: false,
  theme: 'light',
  loading: false,
  activeTab: null,
}

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen
    },

    openModal: (state) => {
      state.isModalOpen = true
    },

    closeModal: (state) => {
      state.isModalOpen = false
    },

    setTheme: (state, action) => {
      state.theme = action.payload
    },

    setLoading: (state, action) => {
      state.loading = action.payload
    },

    setActiveTab: (state, action) => {
      state.activeTab = action.payload
    },
  },
})

export const {
  toggleSidebar,
  openModal,
  closeModal,
  setTheme,
  setLoading,
  setActiveTab,
} = layoutSlice.actions

export default layoutSlice.reducer

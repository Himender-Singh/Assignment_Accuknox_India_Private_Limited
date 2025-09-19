import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [
    {
      category: 'CSPM Executive Dashboard',
      widgets: [
        { id: 1, name: 'Widget 1', text: 'Random text 1', image: null },
        { id: 2, name: 'Widget 2', text: 'Random text 2', image: null },
      ],
    },
    {
      category: 'Network Dashboard',
      widgets: [],
    },
  ],
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { category, name, text, image } = action.payload;
      const cat = state.categories.find((c) => c.category === category);
      if (cat) {
        cat.widgets.push({
          id: Date.now(),
          name,
          text,
          image: image || null,
        });
      }
    },
    removeWidget: (state, action) => {
      const { category, id } = action.payload;
      const cat = state.categories.find((c) => c.category === category);
      if (cat) {
        cat.widgets = cat.widgets.filter((w) => w.id !== id);
      }
    },
    addCategory: (state, action) => {
      const name = action.payload;
      if (!state.categories.find((c) => c.category === name)) {
        state.categories.push({ category: name, widgets: [] });
      }
    },
    removeCategory: (state, action) => {
      const name = action.payload;
      state.categories = state.categories.filter((c) => c.category !== name);
    },
  },
});

export const { addWidget, removeWidget, addCategory, removeCategory } = dashboardSlice.actions;
export default dashboardSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from '../features/dashboaxrdSlice';

const loadState = () => {
  try {
    const serialized = localStorage.getItem('dashboard_state_v1');
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (e) {
    console.warn('Could not load state', e);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem('dashboard_state_v1', serialized);
  } catch (e) {
    console.log("error in saving state", e);
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState({
    dashboard: store.getState().dashboard,
  });
});

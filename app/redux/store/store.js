import { configureStore } from '@reduxjs/toolkit';
import taskReducer from '../reducers/task reducer/taskReducer';

const store = configureStore({
    reducer: {
        tasks: taskReducer,
    },
});

export default store;

import { createSlice } from '@reduxjs/toolkit';

interface TasksState {
    tasks: any;
}

const initialState:TasksState  = {
    tasks: [],
};

const tasksSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        addTask: (state, action) => {
            state.tasks.push(action.payload);
        },
        removeTask: (state, action) => {
            state.tasks = state.tasks.filter((task:any) => task.id !== action.payload);
        }
    },
});

export const { addTask, removeTask } = tasksSlice.actions;

export default tasksSlice.reducer;
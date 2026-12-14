import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	tasks: [],
	filter: "",
};

const taskSlice = createSlice({
	name: "tasks",
	initialState: initialState,
	reducers: {
		addTask: {
			reducer(state, action) {
				state.tasks.push(action.payload);
			},
			prepare(text) {
				return {
					payload: {
						text: text,
						completed: false,
						id: Date.now().toString(36),
					},
				};
			},
		},
		deleteTask(state, action) {
			state.tasks = state.tasks.filter(
				(task) => task.id !== action.payload,
			);
		},
		toggleTask(state, action) {
			state.tasks = state.tasks.map((task) =>
				task.id === action.payload
					? {
							...task,
							completed: !task.completed,
						}
					: task,
			);
		},
		setFilter(state, action) {
			state.filter = action.payload;
		},
	},
});

export const { addTask, deleteTask, toggleTask, setFilter } = taskSlice.actions;

export default taskSlice.reducer;
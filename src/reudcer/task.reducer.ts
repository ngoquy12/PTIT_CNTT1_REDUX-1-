import type { Task } from "../interfaces/task.interface";

const tasks = [
  {
    id: 1,
    name: "Xây dựng phần Header",
    level: 0,
    status: true,
  },
  {
    id: 2,
    name: "Xây dựng phần Footer",
    level: 1,
    status: true,
  },
];

type ActionTypes = {
  type: "ADD" | "EDIT" | "DELETE";
  payload: Task;
};

export const taskReducer = (state = tasks, action: ActionTypes) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DELETE":
      return state.filter((task) => task.id !== action.payload.id);

    default:
      return state;
  }
};

import { combineReducers } from "redux";
import { profileReducer } from "./profile.reducer";
import { listUserReducer } from "./listUser.reducer";
import { counterReducer } from "./counter.reducer";
import { taskReducer } from "./task.reducer";

export const rootReducer = combineReducers({
  profile: profileReducer,
  listUser: listUserReducer,
  counter: counterReducer,
  task: taskReducer,
});

import { DECREASE, INCREASE } from "../interfaces/counter.interface";
type ActionTypes = {
  type: string;
};
export const counterReducer = (state = 0, action: ActionTypes): number => {
  switch (action.type) {
    case INCREASE:
      return state + 1;
    case DECREASE:
      return state - 1;
    default:
      return state;
  }
};

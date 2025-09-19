import type { Person } from "../interfaces/profile.interface";
const person: Person = {
  id: 1,
  name: "Nguyen Van A",
  date: "20/3/2023",
  gender: "Nam",
  address: "Thanh Xuan,Ha Noi",
};
export const profileReducer = (state: Person = person): Person => {
  return state;
};

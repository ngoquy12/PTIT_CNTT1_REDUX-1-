import type { Person } from "../interfaces/user.interface";
const person: Person[] = [
  {
    id: 1,
    username: "Nguyen Van A",
    dateBirth: "20/3/2023",
    gender: "Nam",
    address: "Thanh Xuan,Ha Noi",
  },
];
export const listUserReducer = (state: Person[] = person): Person[] => {
  return state;
};

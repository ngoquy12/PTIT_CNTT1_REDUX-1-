export type Person = {
  id: number | null;
  username: string;
  gender: string;
  dateBirth: string;
  address: string;
};
export type Action = { type: "USER"; payload: Person };

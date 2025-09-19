export type Person = {
  id: number | null;
  name: string;
  gender: string;
  date: string;
  address: string;
};
export type Action = { type: "ADDPERSON"; payload: Person };

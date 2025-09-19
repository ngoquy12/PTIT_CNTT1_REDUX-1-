import { useAppSelector } from "../hooks/useRedux";

export default function Profile() {
  const { profile } = useAppSelector((store) => store);
  return (
    <div>
      <div>id:{profile.id}</div>
      <div>name:{profile.name}</div>
      <div>gender{profile.gender}</div>
      <div>date{profile.date}</div>
      <div>address{profile.address}</div>
    </div>
  );
}

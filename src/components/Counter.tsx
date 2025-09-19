import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { DECREASE, INCREASE } from "../interfaces/counter.interface";

export default function Counter() {
  const { counter } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const handleIncrease = () => {
    dispatch({ type: INCREASE });
  };
  const handleDecrease = () => {
    dispatch({ type: DECREASE });
  };
  return (
    <div>
      Counter {counter}
      <button onClick={handleIncrease}>INCREASE</button>
      <button onClick={handleDecrease}>DECREASE</button>
    </div>
  );
}

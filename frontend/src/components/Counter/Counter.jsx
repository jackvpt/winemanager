import { useSelector, useDispatch } from "react-redux"
import { increment } from "../../features/counter"

export default function Counter() {
  const dispatch = useDispatch()

  const counter = useSelector((state) => state.counter)

  return (
    <div>
      <h3>Counter value: {counter.value}</h3>
      <button onClick={() => dispatch(increment())}>+1</button>
    </div>
  )
}

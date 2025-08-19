import { useLocation } from "react-router-dom"

export default function Todo() {
  const location = useLocation();
  return (
    <>
      <h1>투두 상세 정보</h1>
      <p>{location.state}</p>
    </>
  )
}
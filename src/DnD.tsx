import { useState } from "react"
import DropItem from "./DropItem";

export default function DragAndDrop() {
  const [carPosition, setCarPosition] = useState(1);

  return <div>
    <ul style={{
      listStyleType: 'none',
      display: "flex",
      justifyContent: "center",
      gap: "20px"
    }}>
      <DropItem 
        position={1}
        carPosition={carPosition}
        setCarPosition={setCarPosition}
        color="blue"
      />
      <DropItem 
        position={2}
        carPosition={carPosition}
        setCarPosition={setCarPosition}
        color="skyblue"
      />
    </ul>
  </div>
}
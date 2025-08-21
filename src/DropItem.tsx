import { useState } from "react";

export default function DropItem({position, carPosition, setCarPosition, color}: {
  position: number, 
  carPosition: number,
  setCarPosition: (index: number) => void,
  color: string,
  }) {
  const [isDragOver, setIsDragOver] = useState(false);

  const dragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }
  const dragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }
  const dropSquareItem = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setCarPosition(index);
    setIsDragOver(false);
  }
  return (
    <li 
    onDragOver={dragOver}
    onDragLeave={dragLeave}
    onDrop={e => dropSquareItem(e, position)}
    style={{
      width: "100px",
      height: "100px",
      backgroundColor: color,
      borderStyle: "solid",
      borderColor: isDragOver ? "red" : "transparent",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      {carPosition === position &&         
        <div draggable style={{
          width: "50px",
          height: "50px",
          backgroundColor: "grey",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <p>🚓</p>
        </div>
      }
    </li>
  )
}
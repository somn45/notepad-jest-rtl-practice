import React from 'react';
import DragandDrop from '../src/DnD';
import { screen, render, within, fireEvent } from "@testing-library/react"

describe("<DnD>", () => {
  beforeAll(() => render(<DragandDrop />))

  it("드래그 테스트", async () => {
    const DropTargets = screen.getAllByRole("listitem");
    const car = within(DropTargets[0]).getByRole("paragraph");
    
    const dropIndexElement = DropTargets[1];

    fireEvent.dragStart(car);
    fireEvent.dragOver(dropIndexElement);
    
    // 드래그 중인 자동차가 드랍 대상 위에 있을 때 경계색이 빨강색인가? 
    expect(dropIndexElement).toHaveStyle({
      borderColor: "red",
    });

    // 드래그 중인 자동차가 드랍 대상에서 벗어났을 때 경계색이 빨강색이 아닌가? 
    fireEvent.dragLeave(dropIndexElement);
    expect(dropIndexElement).not.toHaveStyle({
      borderColor: "red",
    });

    fireEvent.drop(dropIndexElement);
    
    // 자동차를 두 번째 listitem에 drop 했을 때 자동차의 위치가 두 번째 listitem의 자식 요소로 변경되나?
    const dropedCar = within(DropTargets[1]).getByRole("paragraph");
    expect(dropedCar).toBeInTheDocument();
  })
})
import React from 'react';
import Todos from '../src/Todos';
import Todo from '../src/Todo';

import { screen, render, waitFor, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

describe("<Todos />", () => {

  afterEach(cleanup);

  it("1글자 투두 입력 후 validate 에러 메세지가 출력된다.", async () => {
    render(<Todos />)
    const todoInput = screen.getByPlaceholderText("투두리스트 작성");
    await userEvent.type(todoInput, "A");
    
    const submitBtn = screen.getByText("투두 추가");
    await userEvent.click(submitBtn);

    await waitFor(() => {
      const errMsgParagraph = screen.getByRole('paragraph');
      expect(errMsgParagraph).toBeInTheDocument();
      expect(errMsgParagraph.textContent).toBe("투두 메세지를 2자 이상으로 입력해주세요.")
    })
  })

  it("60자 초과 투두 입력 후 validate 에러 메세지가 출력된다.", async () => {
    render(<Todos />)
    const todoInput = screen.getByPlaceholderText("투두리스트 작성");
    await userEvent.type(todoInput,  "a".repeat(61));
    
    const submitBtn = screen.getByText("투두 추가");
    await userEvent.click(submitBtn);

    await waitFor(() => {
      const errMsgParagraph = screen.getByRole('paragraph');
      expect(errMsgParagraph).toBeInTheDocument();
      expect(errMsgParagraph.textContent).toBe("투두 메세지를 60자 이하로 입력해주세요.")
    })
  })
  it("새 투두리스트 추가 후 추가된 투두 링크를 통해 /todo:todoId 페이지로 이동", async () => {
    render(
    <MemoryRouter initialEntries={["/todos"]}>
      <Routes>
        <Route path='/todos' element={<Todos />} />
        <Route path='/todos/:todoId' element={<Todo />} />
      </Routes>
    </MemoryRouter>
    );

    const todoContent = "투두 컴포넌트 테스트 코드 추가.";

    const todoInput = screen.getByPlaceholderText("투두리스트 작성");
    await userEvent.type(todoInput, todoContent);

    const submitBtn = screen.getByText("투두 추가");
    await userEvent.click(submitBtn);

    await waitFor(async () => {
      const todo = screen.getByText(todoContent);
      await userEvent.click(todo);

      const todoParagraph = screen.getByText(todoContent);

      expect(screen.getByText(/투두 상세 정보/)).toBeInTheDocument();
      expect(todoParagraph).toBeInTheDocument();
    })

  })
})
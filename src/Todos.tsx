import React, { useState } from "react"
import { Link } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState<{id: number, content: string}[]>([]);
  const [todo, setTodo] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const addTodo = (e: React.MouseEvent<HTMLInputElement>) => {
    e.preventDefault();
    const todoId = Date.now();
    if(todo.length <= 1) setErrMsg("투두 메세지를 2자 이상으로 입력해주세요.");
    else if(todo.length >= 61) setErrMsg("투두 메세지를 60자 이하로 입력해주세요.");
    else {
      setTodos(prevState => [...prevState, {id: todoId, content: todo}]);
      setTodo("");
    }
  }
  return (
    <>
    <form>
      <p style={{ color: 'red' }}>{errMsg}</p>
      <input type="text" value={todo} onChange={e => setTodo(e.target.value)} placeholder="투두리스트 작성" />
      <input type="submit" value="투두 추가" onClick={addTodo} />
    </form>
    {todos.map(todo => (
      <li key={todo.id}>
        <Link to={`/todos/${todo.id}`} state={todo.content}>{todo.content}</Link>
      </li>
    ))}
    </>
  )
}
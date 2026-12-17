import {useEffect, useState, useRef} from 'react'
import confetti from 'canvas-confetti'
import TodoItem from "./TodoItem"

const getTodoList = () => {
  try{
    const saved = localStorage.getItem('todoList');
    return saved ? JSON.parse(saved) : [];
  }catch{
    return [];
  }
};

const App = () => {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState(getTodoList);
  const celebrated = useRef(false);

  const total = todos.length;
  const completed = todos.filter((t) => t.isChecked).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todos));
  }, [todos])

  useEffect(() => {
    if(percentage === 100 && !celebrated.current){
      confetti({particleCount: 150, spread: 70, origin: {y: 0.6}});
      celebrated.current = true;
    }
    if (percentage < 100) celebrated.current = false;
  }, [percentage])

  const addTodo = () => {
    const trimmed = text.trim();
    if(!trimmed) return;
    setTodos((prev) => [...prev, {
      id : Date.now(),
      text: trimmed,
      isChecked: false
    }]);
    setText("");
  }

  const toggleTodo = (id) => (
    setTodos((prev) => (
      prev.map((t) => (t.id === id ? {...t, isChecked: !t.isChecked} : t))
    ))
  )

  const deleteTodo = (id) => (
    setTodos((prev) => (
      prev.filter((t) => t.id !== id)
    ))
  )

  return <>
  <div className='bg-container'>
    <div className='container'>
      <div className='row'>
        <div className='col-12'>
          <h1 className='todo-heading'>Todo List</h1>
          <h2 className='create-task-heading'>Create Task</h2>
          <div className='d-flex flex-row' style={{ gap: "10px" }}>
            <input
              type="text"
              className='todo-user-input'
              placeholder='Add a new task'
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className='add-todo-button' onClick={addTodo}>
              Add
            </button>
          </div>

          <h2 className='todo-items-heading'>My Todos</h2>
          <div className='progress-bar'>
            <div className='inner-bar' style={{ width: `${percentage}%`}}>
              {percentage}%
            </div>
          </div>
          <ul className='todo-items-container'>
            {
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))
            }
          </ul>
        </div>
      </div>
    </div>
  </div>
  </>
}

export default App;
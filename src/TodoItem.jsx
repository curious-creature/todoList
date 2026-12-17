const TodoItem = (props) => {

    const {todo, onToggle, onDelete} = props;
    const checkboxId = `checkbox${todo.id}`;

    return <>
    <li className="todo-item-container d-flex flex-row">
        <input 
            type="checkbox"
            id={checkboxId}
            className="checkbox-input"
            checked={todo.isChecked}
            onChange={() => onToggle(todo.id)} 
        />
        <div className="label-container d-flex flex-row">
            <label 
            htmlFor={checkboxId}
            className={"checkbox-label" + (todo.isChecked ? " checked" : "")}>
                {todo.text}
            </label>
            <div className="delete-icon-container">
                <i
                    className="far fa-trash-alt delete-icon"
                    onClick={() => onDelete(todo.id)}
                />
            </div>
        </div>
    </li>
    </>
}

export default TodoItem;
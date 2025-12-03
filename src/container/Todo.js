import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, addTodo, onDelete } from "../redux/todoSlice";
import { Link } from "react-router-dom";

export const Todo = () => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const [date, setDate] = useState(() => {
    return new Date().toISOString().split("T")[0]; // format: YYYY-MM-DD
  });

  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todos);

  useEffect(() => {
    console.log("useSelector", todos);
  }, [todos]);

  const handleChnge = (e) => {
    setText(e.target.value);
  };

  const handleChangeDate = (e) => {
    setDate(e.target.value);
  };

  const pushButton = () => {
    if (text.trim().length === 0) {
      setError("❌ Please enter text");
      return;
    }

    dispatch(addTodo({ text, date }));
    setText("");
    setError("");
  };

  const handleDelete = (id) => {
    dispatch(onDelete({ id }));
  };

  const handleAddToCart = (id, date) => {
    dispatch(addToCart({ id, date }));
  };

  return (
    <div className="Todo-container">
      <Link to={"/homeheader"} className="cart-link">
        🛒 Cart
      </Link>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={handleChnge}
          placeholder="Enter task ..."
        />
        <input type="date" value={date} onChange={handleChangeDate} />
        <button className="btn btn-primary" onClick={pushButton}>
          Push
        </button>
        <div>
          {Object.entries(todos).map(([date, todosForDate]) => {
            console.log("item ", date);
            console.log("keY", todosForDate);

            return (
              <div key={date} className="date-section">
                <div className="date-header">
                  <h3 className="date-title">📅 Date: {date}</h3>
                  <span className="task-count">
                    {todosForDate.length} tasks
                  </span>
                </div>

                <div className="tasks-container">
                  {todosForDate.map((t, taskIndex) => {
                    const colorClass = `task-color-${(taskIndex % 7) + 1}`;

                    return (
                      <div key={t.id} className={`task-item ${colorClass}`}>
                        <div className="task-content">
                          <p className="task-text">{t.text}</p>

                        </div>
                        <div className="task-actions">
                          <button
                            className="btn btn-success"
                            onClick={() => handleAddToCart(t.id, date)}
                          >
                            {" "}
                            ➕ Add to Cart
                          </button> 

                          <button
                            className="btn btn-danger"
                            onClick={() => handleDelete(t.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import ToDoItem from "./ToDoItem";
import InputArea from "./InputArea";

function App() {
  const [items, setItems] = useState([]);

  function addItem(text) {
    if (text.trim() !== "") {
      const newItem = {
        id: Date.now(),
        text: text,
      };
      setItems((prevItems) => {
        return [...prevItems, newItem];
      });
    }
  }
  function deleteItem(idToDelete) {
    setItems((prevItems) => {
      return prevItems.filter((item) => item.id !== idToDelete);
    });
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <InputArea onAdd={addItem} />
      <div>
        <ul>
          {items.map((item) => (
            <ToDoItem
              key={item.id}
              id={item.id}
              text={item.text}
              onChecked={deleteItem}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

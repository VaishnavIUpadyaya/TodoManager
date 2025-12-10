"use client";
import { useState } from "react";
import useTodoStore from "../store/todostore";

export default function TodoManager() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodoStore();
  const [text, setText] = useState("");
  const [editMode, setEditMode] = useState(null);

  return (
      <div className="bg-pink-200 min-h-screen w-full flex flex-col items-center justify-center">
        <div className=" p-10 flex flex-col items-center justify-center border-2 border-pink-950 rounded-2xl bg-pink-900 text-white">
        <h1 className="text-5xl text-pink-50 ">Todo Manager</h1>

        <input className="mt-2"
          placeholder="Enter todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="-mt-6 ml-25 bg-purple-200 text-pink-950 font-bold w-[100px] p-1 rounded-2xl"
          onClick={() => {
            if (!text.trim()) return;
            addTodo(text);
            setText(""); 
          }}
        >
          Add
        </button>

        <ul>
          {todos.map((t) => (
            <li key={t.id}>
              {editMode === t.id ? (
                <>
                  <input
                    defaultValue={t.text}
                    onBlur={(e) => {
                      updateTodo(t.id, e.target.value);
                      setEditMode(null);
                    }}
                  />
                </>
              ) : (
                <>
                  {t.text}{" "}
                  <button className="mt-5 ml-25 bg-purple-200 text-pink-950 font-bold w-[100px] p-1 rounded-2xl" onClick={() => setEditMode(t.id)}>Edit</button>
                  <button className="-mt-6 ml-25 bg-purple-200 text-pink-950 font-bold w-[100px] p-1 rounded-2xl" onClick={() => deleteTodo(t.id)}>Delete</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div></div>
  );
}

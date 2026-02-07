import React, { useEffect, useRef, useState } from "react";

const Todo = () => {
    const editInputRef = useRef(null);
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem('todos');
        return savedTodos ? JSON.parse(savedTodos) : [];
    });
    const [text, setText] = useState();
    const [editText, setEditText] = useState();
    const [editIndex, setEditIndex] = useState(null);
    const [checked, setChecked] = useState(false);

    useEffect(() => {if(editIndex !== null && editInputRef.current){
        editInputRef.current.focus();
    }}, [editIndex])
    // Save todos to localStorage whenever todos array changes
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    function addTodo(e) {
        e.preventDefault();
        if (text.trim() === '') return;
        setTodos([...todos, text]);
        setText('');
    }

    function startEdit(todo, index) {
        setEditIndex(index)
        setEditText(todo);
    }

    function saveEdit() {
        if (editText.trim()) {
            console.log('save')
            const updatedTodo = [...todos];
            updatedTodo[editIndex] = editText.trim();
            setTodos(updatedTodo);
        }
        setEditIndex(null);
        setEditText('');
    }
    function cancelEdit() {
        setEditIndex(null);
        setEditText('');
    }
    function deleteTodo(index) {
        const removed = todos.filter((_, i) => i !== index);
        setTodos(removed);
    }
    function handleCheck(index) {
        setTodos(todos.map((todo) => (todo.id === id ? [...todo, setChecked(!checked)] : todo)));
    }
    return (
        <>
            <div className="shadow-amber-900 m-auto mt-28 w-4/10 flex flex-col items-center text-black bg-gray-300 border-2 border-blue-300 rounded-2xl">
                <h1 className="font-bold text-4xl my-3">Todo-app</h1>
                <div className="">
                    <input
                        type="text"
                        value={text}
                        className="border-2 border-gray-500 rounded-lg mr-2 px-2 p-3 w-72 focus-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="enter your todos"
                        onChange={e => setText(e.target.value)}
                    />
                    <button
                        className="border-2 p-3 px-4 font-bold  border-black rounded-lg bg-blue-500 text-white"
                        onClick={addTodo}
                    >Add+</button>
                </div>

                {/* todo list */}
                <ul className="py-2">
                    {
                        todos.map((todo, index) => (
                            <li 
                            className="my-2 p-1 w-96 border-2 border-black rounded-lg" key={index}>
                                {
                                    editIndex === index ? (
                                        <span className="flex justify-around">
                                            <input
                                                type="text"
                                                value={editText}
                                                className="focus border-2 border-gray-500 bg-white rounded-lg mr-2 px-2  p-0.5 focus-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="enter your todos"
                                                onChange={e => setEditText(e.target.value)}
                                                ref={editInputRef}
                                            />
                                            <button
                                                className="border-2 px-2 font-bold  border-black rounded-lg bg-green-500 text-white"
                                                onClick={saveEdit}
                                            >Save</button>
                                            <button
                                                className="border-2 px-2 font-bold  border-black rounded-lg bg-red-500 text-white"
                                                onClick={cancelEdit}
                                            >Cacel</button>
                                        </span>
                                    ) : (
                                        <span className="flex justify-around">
                                            <input
                                                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200 ${todo.completed
                                                        ? 'bg-green-500 border-green-500 text-white'
                                                        : 'border-gray-300 hover:border-blue-500'
                                                    }`}
                                                type="checkbox"
                                                name="checking"
                                                value={checked}
                                                onClick={handleCheck}
                                            />
                                            <span className="border-2 border-gray-500 w-48 rounded-lg px-2">{todo}</span>
                                            <span className="flex gap-2">
                                                <button
                                                    className="border-2 px-2 font-bold  border-black rounded-lg bg-blue-400 hover:text-blue-800 text-white"
                                                    onClick={() => startEdit(todo, index)}
                                                >Edit</button>
                                                <button
                                                    className="border-2 px-2 font-bold  border-black rounded-lg bg-red-500 text-white"
                                                    onClick={() => deleteTodo(index)}
                                                >Delete</button>
                                            </span>
                                        </span>
                                    )
                                }
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}

export default Todo;
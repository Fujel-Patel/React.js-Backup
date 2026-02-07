import React, { useState } from "react";

function DragDropList () {
  const [list, setList] = useState(["react", "js", "mongodb", "ubantu"]);
  const [currentIndex, setCurrentIndex] = useState(null);

  function handleDragStart (index) {
    setCurrentIndex(index);
  }

  function handleDrop (index) {
    const draggedItem = list[currentIndex];

    list.splice(currentIndex, 1);
    list.splice(index, 0, draggedItem)
    setList(list);
    setCurrentIndex(0);
  }

  // function handleDrop (index) {
  //   const items = [...list];
  //   const draggedItem = items[currentIndex];

  //   items.splice(currentIndex, 1);
  //   items.splice( index, 0, draggedItem);
  //   setList(items);
  //   setCurrentIndex(null);
  // }

  return (
    <>
    <div className="text-white">
      <h1 className="text-2xl">Drag & Drop</h1>
      <ul className="flex flex-col gap-2">
        {
          list.map((list, index) => (
            <li 
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver = {(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            className="bg-gray-300 rounded-lg p-1 cursor-move hover:bg-gray-700"
            >{list}</li>
          ))
        }
      </ul>
    </div>
    </>
  )
}

export default DragDropList;
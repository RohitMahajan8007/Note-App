import React, { useState } from "react";
import Card from "./Components/Card";

const App = () => {
  const [Note, setNote] = useState("");
  const [Dets, setDets] = useState("");

  const [Task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
  
    const copyTask = [...Task];
    copyTask.push({Note,Dets});
    setTask(copyTask);
    

    setNote("");
    setDets("");
  };


   const DeletedNote = (idex) =>{
    const copyTask = [...Task];

    copyTask.splice(idex,1);

    setTask(copyTask);
   }

  return (
    <div className="h-screen  lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-8 lg:w-1/2  flex-col items-start p-10"
      >
        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Note"
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          value={Note}
          onChange={(e) => {
            setNote(e.target.value);
          }}
        />
        <textarea
          type="text"
          placeholder="Enter Details"
          className="px-5 w-full h-32 py-2 flex items-start flex-row border-2 rounded"
          value={Dets}
          onChange={(e) => {
            setDets(e.target.value);
          }}
        ></textarea>

        <button className="bg-white w-full active:scale-95 outline-none text-black px-5 py-2">
          Note
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-l-2 bg-gray-900  p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex gap-5 flex-wrap overflow-auto mt-6 justify-start h-[90%]">
         {Task.map((elem,idex)=>{
          return   <Card  idex = {idex} elem ={elem} DeletedNote={DeletedNote} />
         })}
        </div>
        
      </div>
    </div>
  );
};

export default App;

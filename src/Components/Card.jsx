import React from 'react'

const Card = (props) => {
  return (
    <div className="flex justify-between flex-col items-start relative h-64 w-52 bg-cover rounded-xl text-black pt-9 pb-6 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
            <h3 className="leading-tight text-lg font-bold text-black">
             {props.elem.Note}
            </h3>
            <p className="leading-tight text-xs font-semibold text-gray-600">
              {props.elem.Dets}
            </p>

            <button onClick={()=>{
              props.DeletedNote(props.idex);
            }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-2 mt-4 text-xs rounded font-bold text-white">
              Delete
            </button>
          </div>
  )
}

export default Card
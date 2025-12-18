import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])


  const submitHandeler=(e)=>{
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({title,details})
    setTask(copyTask)


    setTitle('')
    setDetails('')
  }

  const deleteNote=(idx)=>{
    const copyTask = [...task]

    copyTask.splice(idx,1)

    setTask(copyTask)
  }


  return (

    <div className='lg:flex h-screen bg-black text-white' >
      <form onSubmit={(e)=>{
        submitHandeler(e)
      }} 
      className='flex flex-col lg:w-1/2 items-start p-10 gap-4 ' >
        

        {/* heading input */}
          <input 
          type="text"
          placeholder='Notes Heading'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
          className='font-medium w-full  px-5 py-5 border-2 outline-none rounded  '
        />

        {/* detailed input */}
        <textarea 
          type="text"
          placeholder='Write note in Details'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
          className='font-medium w-full h-40 px-5 py-5 flex items-start flex-row border-2 outline-none rounded'
        />

        <button 
          className='font-medium w-full bg-white text-black my-5 px-5 py-2 rounded active:scale-98 '
        >
        Add Note
        </button>
            

      </form>

      <div className='lg:w-1/2 lg:border-l-2  px-2 py-10 '>      {/*give it fixed height if you want */} 
        <h1 className='text-4xl '>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start  gap-4 mt-6 h-[90%] overflow-auto rounded'>

          {task.map(function(e,idx){
            return <div key={idx} className="flex flex-col justify-between text-black h-50 w-40 p-4 rounded-xl relative bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
             <div>
                <h3 className=' mt-2 leading-tight text-xl font-bold'>{e.title}</h3>
                <p className='mt-2 leading-tight font-medium text-gray-600'>{e.details}</p>
             </div>
             <button
             onClick={(e)=>{
              deleteNote(idx)
             }} className='w-full bg-red-500 py-1 rounded font-bold text-white active:scale-95 cursor-pointer '>Delete</button>
            </div>

           
          })}
        </div>
      </div>

    </div>

  )
}

export default App

import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Footer from './components/Footer'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
    saveToLS()

  }
  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos);
  }
  const handleAdd = () => {
    if (todo.trim().length > 3) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo("");
    }
    saveToLS()
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="mx:5 md:container min-h-[86vh] md:w-1/2 md:mx-auto my-2 rounded-xl bg-violet-100 p-5">
        <div className='text-center'>
          <h1 className='text-2xl font-bold py-2'>iTask - Manage your todos at one place</h1>
        </div>
        <h2 className='font-bold text-lg my-2'>Add a Todo</h2>
        <div className="addTodo flex gap-5 justify-center">
          <input onChange={handleChange} value={todo} type="text" className='w-full rounded-lg bg-white  px-5 py-1' />
          <button onClick={handleAdd} className='bg-violet-800 hover:bg-violet-950 p-2 py-1  text-sm font-bold text-white rounded-md mx-1 cursor-pointer'>Save</button>
        </div>
        <div className='flex mx-3'>
          <input className='my-3 cursor-pointer' onChange={toggleFinished} checked={showFinished} type="checkbox" name="" id="show" />
          <label className='mx-2 my-3' htmlFor="show">Show Finished</label>
        </div>
        <h2 className='font-bold text-lg my-2'>Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todo To Display</div>}
          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 justify-between items-center m-2 p-2">
              <div className='flex gap-5 '>
                <input type="checkbox" onChange={handleCheckbox} name={item.id} checked={item.isCompleted} />
                <div className={`${item.isCompleted ? "line-through" : ""} flex-1 break-words whitespace-normal`}>{item.todo}</div>
              </div>
              <div className="btn flex flex-shrink-0 ml-3 items-start">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 cursor-pointer'><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1 cursor-pointer'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default App

import React,{useState} from 'react'



function ToDoList(){

    const[task,setTask] = useState([])
    const[newTask,setNewTask] = useState("")

    function handleInputChange(event){
        setNewTask(event.target.value)
    }

    function addTask(){
        if(newTask.trim() !== ""){
            setTask(t => [...t,newTask]);
            setNewTask("");
        }
        
    }

    function deleteTask(index){
        const updatedTask = task.filter(( _ , i) => i !== index)
        setTask(updatedTask)
    }

    function moveTaskUp(index) {
        if (index > 0) { // Check if it's not the first item
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTask(updatedTasks);
        }
    }
    

    function moveTaskDown(index) {
        if (index < task.length - 1) { // Check if it's not the last item
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTask(updatedTasks);
        }
    }
    


    return(
        <div className='ToDoList'>
            <h1>To-Do-List</h1>
            <div>
                <input className='input-task'
                type="text"
                placeholder='ADD TASK ...'
                value={newTask}
                onChange={handleInputChange}
                />
                <button 
                className='add-button'
                onClick={addTask}>ADD TASK➕</button>
            </div>
            <ol>
                {task.map((task,index) => 
                <li key={index}><span className='text'>
                    {task} 
                                        <button className='del-button'
                                          onClick={() => deleteTask(index)} // without an arrow function this will call the value right away
                                           >DELETE</button></span>
                                            <button className='up-button'
                                            onClick={() => moveTaskUp(index)} // without an arrow function this will call the value right away
                                            >👆</button>
                                            <button className='down-button'
                                            onClick={() => moveTaskDown(index)} // without an arrow function this will call the value right away
                                            >👇</button>

                                            </li>
                )}
            </ol>
        </div>
    )
}
export default ToDoList
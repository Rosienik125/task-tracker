import { useState } from 'react'
import TaskItem from './TaskItem'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Props', completed: false },
    { id: 2, text: 'Build Task Tracker', completed: false },
    { id: 3, text: 'Push to GitHub', completed: false },
  ])

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function handleComplete(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Interactive Task Tracker</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={handleDelete}
            onComplete={handleComplete}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
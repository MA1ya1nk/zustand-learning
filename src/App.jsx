import CourseForm from './components/CourseForm.jsx'
import './index.css'

function App() {
  
  return (
    <>
      <div className='flex flex-col items-center'>
        <h1 className='pt-5'>My Course List</h1>
        <CourseForm />
      </div>
    </>
  )
}

export default App

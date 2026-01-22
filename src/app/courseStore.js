// step-1 importing all necessary modules
import {create} from 'zustand';
import { devtools, persist } from 'zustand/middleware';  // persist is used to store the state in local storage and devtools is used to debug the state
 
// step-2 defining the store with middleware
const courseStore = (set) => ({  // courseStore is like recipe where we define state and actions
    courses: [],
    addCourse: (course) => {
        set((state) => ({   // state is the current state of the store
            courses: [...state.courses, course]
        }))
    },

    removeCourse: (courseId) => {
        set((state) => ({
            courses: state.courses.filter((c) => c.id !== courseId)
        }))
    },
    toggleCourseStatus: (courseId) => {
        set((state) => ({
            courses: state.courses.map((c) => c.id === courseId ? {...c, completed: !c.completed} : c) // imp syntax
        }))
    }
})

const useCourseStore = create(  // useCourseStore is kitchen where we can use the recipe
    devtools(
        persist(courseStore, {
            name: 'courses', // unique name for storage
        })
    )
)

export default useCourseStore;
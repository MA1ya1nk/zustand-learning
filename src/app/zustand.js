// step-1 importing all necessary modules
import create from 'zustand/vanilla';
import { devtools, persist } from 'zustand/middleware';
 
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
    }
})

const useCourseStore = create(  // useCourseStore is kitchen where we can use the recipe
    devtools(
        persist(courseStore, {
            name: 'course-storage', // unique name for storage
        })
    )
)
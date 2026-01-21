import {useDispatch} from "react-redux";

import { addTask } from "@/app/redux/reducers/task reducer/taskReducer";

export default function AddTaskButton({taskName, taskDescription}: {taskName: string, taskDescription: string}) {

    const dispatch = useDispatch();

    return (
        <>
            <div className="text-center mt-5">
                <button className="border border-white w-48" onClick={() => dispatch(addTask({taskName: taskName, taskDescription: taskDescription, id: Date.now()}))}>
                    Add task
                </button>
            </div>
        </>
    )
}
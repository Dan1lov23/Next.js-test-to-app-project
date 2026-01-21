import {removeTask} from "@/app/redux/reducers/task reducer/taskReducer";

import {useDispatch} from "react-redux";

export default function DeleteTaskButton({taskId}:{taskId:number}) {

    const dispatch = useDispatch();

    return (
        <>
            <div>
                <button onClick={() => dispatch(removeTask(taskId))} className="border border-white">
                    Удалить задачу
                </button>
            </div>
        </>
    )
}
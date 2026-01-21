"use client"

import {useSelector} from "react-redux";

import Task from "@/app/(pages)/tasks/components/task/Task";

export default function TasksList() {

    const tasks = useSelector((state: any) => state.tasks.tasks);

    return (
        <>
            <div>
                <div className="grid">
                    {tasks.length > 0 ? (
                        <div className="grid grid-cols-3 gap-2">
                            {tasks.map((task: any, index: number) => (
                                <div key={index}>
                                    <Task taskName={task.taskName} taskDescription={task.taskDescription} taskId={task.id} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div></div>
                    )}
                </div>
            </div>
        </>
    )
}

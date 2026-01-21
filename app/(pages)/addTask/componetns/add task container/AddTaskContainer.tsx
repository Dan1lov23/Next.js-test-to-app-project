'use client'

import {useState} from "react";

import TaskNameInput from "@/app/(pages)/addTask/componetns/task name input/TaskNameInput";
import TaskDescriptionInput from "@/app/(pages)/addTask/componetns/task description input/TaskDescriptionInput";
import AddTaskButton from "@/app/(pages)/addTask/componetns/add task button/AddTaskButton";

export default function AddTaskContainer() {

    const [taskName, setTaskName] = useState<string>("");
    const [taskDescription, setTaskDescription] = useState<string>("");

    return (
        <>
            <div className="border border-white h-50 w-100 mt-10">
                <TaskNameInput setTaskName={setTaskName}/>
                <TaskDescriptionInput setTaskDescription={setTaskDescription}/>
                <AddTaskButton taskName={taskName} taskDescription={taskDescription}/>
            </div>
        </>
    )
}
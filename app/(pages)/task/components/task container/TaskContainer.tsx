'use client';

import { useSelector } from "react-redux";
import { usePathname } from 'next/navigation';

import { useState, useEffect } from 'react'

import searchCurrentTask from "@/app/functions/searchCurrentTask";

import TaskTitle from "@/app/(pages)/task/components/task title/TaskTitle";
import TaskDescription from "@/app/(pages)/task/components/task description/TaskDescription";

export default function TaskContainer() {

    const tasks = useSelector((state: any) => state.tasks.tasks);
    const pathname = usePathname();

    const [task, setTask] = useState<any>({});

    const getIdFromPathname = () => {
        const parts = pathname.split('/');
        return parts[parts.length - 1];
    };

    const taskId = getIdFromPathname();

    useEffect(() => {
        const currentTask = searchCurrentTask(tasks, Number(taskId));
        setTask(currentTask);
    }, [])

    return (
        <div className="border border-white min-h-120 w-100 mt-10">
            <TaskTitle taskName={task.taskName} />
            <TaskDescription taskDescription={task.taskDescription} />
        </div>
    );
}
import Link from "next/link";

import DeleteTaskButton from "@/app/(pages)/tasks/components/delete task button/DeleteTaskButton";

export default function Task({taskName, taskDescription, taskId}:{taskName:string, taskDescription:string, taskId:number}) {
    return (
        <>
            <div className="text-center grid border border-white h-112">
                <Link href={`/task/${taskId}`}>
                    <p className="text-4xl">{taskName}</p>
                </Link>
                <p className="text-2xl">{taskDescription}</p>
                <DeleteTaskButton taskId={taskId}/>
            </div>
        </>
    )
}

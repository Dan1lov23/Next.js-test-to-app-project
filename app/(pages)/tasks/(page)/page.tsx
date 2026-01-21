import TasksTitle from "@/app/(pages)/tasks/components/tasks title/TasksTitle";
import TasksList from "@/app/(pages)/tasks/components/tasks list/TasList";

export default function page() {

    return (
        <>
            <div>
                <TasksTitle/>
                <TasksList/>
            </div>
        </>
    )
}
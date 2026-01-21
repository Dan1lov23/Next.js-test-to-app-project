export default function TaskDescriptionInput({setTaskDescription}:{setTaskDescription: (setTaskDescription:string) => void}) {
    return (
        <>
            <div className="text-center mt-5">
                <input className="border border-white" placeholder="Enter task name" onChange={(e) => setTaskDescription(e.target.value)} />
            </div>
        </>
    )
}

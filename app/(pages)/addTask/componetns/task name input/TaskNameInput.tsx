export default function TaskNameInput({setTaskName}:{setTaskName: (taskName:string) => void}) {
    return (
        <>
            <div className="text-center mt-5">
                <input className="border border-white" placeholder="enter task name" onChange={(e) => setTaskName(e.target.value)}/>
            </div>
        </>
    )
}

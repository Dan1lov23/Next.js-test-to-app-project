export default function TaskDescription({taskDescription}:{taskDescription:string}) {
    return (
        <>
            <div className="text-center">
                <p>{taskDescription}</p>
            </div>
        </>
    )
}
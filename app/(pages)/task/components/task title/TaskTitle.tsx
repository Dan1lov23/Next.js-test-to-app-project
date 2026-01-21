export default function TaskTitle({taskName}:{taskName:string}) {
    return (
        <>
            <div className="text-center">
                <p className="text-6xl">{taskName}</p>
            </div>
        </>
    )
}
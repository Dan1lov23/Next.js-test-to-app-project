import HeaderLink from "@/app/UI components/Header/components/header link/HeaderLink";

export default function Header() {
    return (
        <>
            <div className="grid grid-cols-4 place-items-center gap-2.5 h-30 border-b-2 border-white-100">
                <HeaderLink linkName={"home"} linkSrc={"/"}/>
                <HeaderLink linkName={"tasks"} linkSrc={"/tasks"}/>
                <HeaderLink linkName={"add task"} linkSrc={"/addTask"}/>
                <HeaderLink linkName={"about"} linkSrc={"/about"}/>
            </div>
        </>
    )
}

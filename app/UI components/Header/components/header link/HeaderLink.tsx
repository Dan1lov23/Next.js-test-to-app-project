import Link from "next/link";

export default function HeaderLink({linkName, linkSrc}:{linkName:string, linkSrc:string}) {
    return (
        <>
            <div>
                <Link href={linkSrc} className="text-4xl transition duration-400 hover:text-blue-400">
                    {linkName}
                </Link>
            </div>
        </>
    )
}
interface layoutProps {
    children: React.ReactNode;
}

const layout = ({
    children,
}: layoutProps) => {
    return (
        <div className="flex flex-col gap-y-4">
            <nav className="text-sm p-1 bg-red-500 text-white">I am a usable navbar</nav>
            {children}
        </div>
    )
}

export default layout;
const Heading = ({ children , className = ""}) => {
    return (
        <h1 className={`text-3xl font-bold text-black ${className}`}>
            {children}
        </h1>
    )
}

export default Heading

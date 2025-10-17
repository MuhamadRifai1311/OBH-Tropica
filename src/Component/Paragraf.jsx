const Paragraph = ({ children , className = ""}) => {
    return (
        <p className={`text-base text-black leading-relaxed ${className}`}>
            {children}
        </p>
    )
}

export default Paragraph

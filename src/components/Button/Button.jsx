import './Button.css'

export default function Button({children, onClick, isActiv, className=''}) {

    const baseClass = isActiv ? "button" : "button-n"
    return <button className={`${baseClass} ${className}`} onClick={onClick}>{children}</button>
}
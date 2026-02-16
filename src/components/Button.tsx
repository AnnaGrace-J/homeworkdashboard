type ButtonProps = {
    label : string;
    disabled? : boolean;
    onClick? : () => void;
}
function Button({label,disabled,onClick} : ButtonProps){
    return (
        <>
        <div>
            <button className="btn btn-primary"
                disabled = {disabled}
                onClick={onClick}
                >{label}
            </button>
        </div>
        </>
    )
}

export default Button;
import clsx from "clsx";
export const MyButton = ({label, icon, level, clickHandler}) => {
    console.log('label', label);
    const btnClass = [
        'btn-primary', 
        'btn-secondary', 
        'btn-success', 
        'btn-warning', 
        'btn-danger' 
    ][level ?? 0];
    return (
        <button className={clsx('btn', btnClass)} onClick={clickHandler}>
            {/* metodo 1 con operatore ternario standard */}
            {/* {icon ? <i className={clsx('fa', icon)}></i> : null} */}

            {/* metodo 2 alternativo su operatore ternario se l'alternativa è null */}
            {icon && <i className={clsx('fa', icon)}></i>}
            {label}
        </button>
    )
}
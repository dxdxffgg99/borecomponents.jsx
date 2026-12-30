import { useState } from "react";

export default function Accordion({ children, title = "", defaultOpen = false, disabled = false}) {
    const [ open, setOpen ] = useState(defaultOpen);

    function handleToggle(event) {
        setOpen(prev => !prev);
    }

    return (
        <>
            <button
                type="button"
                onClick={handleToggle}
                disabled={disabled}
                aria-expanded={open}
            >
                {title}
            </button>
            <div hidden={!open}>{children}</div>
        </>
    );
}
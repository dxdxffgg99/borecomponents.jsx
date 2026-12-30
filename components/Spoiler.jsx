import { useState } from "react";

export default function Spoiler({ children, overlayColor = "#1e1f22" }) {
    const [open, setOpen] = useState(false);

    function handleOpen() {
        setOpen(true);
    }

    return (
        <span style={{ position: "relative", display: "inline-block" }}>
            <span inert={!open}>{children}</span>
            {!open && (
                <span
                    onClick={handleOpen}
                    style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: overlayColor,
                        cursor: "pointer",
                    }}
                />
            )}
        </span>
    );
}
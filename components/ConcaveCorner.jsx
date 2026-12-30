export default function ConcaveCorner({ size = 30, ...props }) {
    if (!Number.isFinite(size) || size < 0) return null;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 30 30"
            fill="currentColor"
            {...props}
        >
            <path d="M30 0H0V30C0 13.431 13.431 0 30 0Z" />
        </svg>
    );
}
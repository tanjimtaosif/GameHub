export default function SiteContainer({ className = "", children }) {
    return (
        <div className={`w-full max-w-[90rem] mx-auto px-4 md:px-5 ${className}`}>
            {children}
        </div>
    );
}

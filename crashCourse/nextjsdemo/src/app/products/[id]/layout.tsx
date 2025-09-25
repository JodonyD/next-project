//nested layout
//default export a react componet with a children prop

export default function ProductLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
    <div>
        {children}
        <div>
            <h2>Featured products section</h2>
        </div>
    </div>
    );
}
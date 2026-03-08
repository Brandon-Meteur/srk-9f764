export const metadata = {
    title: 'Photography Portfolio'
};

export default function PhotographyLayout({ children }) {
    return (
        <div className="photography-page-wrapper">
            {children}
        </div>
    );
}

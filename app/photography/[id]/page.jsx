import Image from 'next/image';
import Link from 'next/link';

const photos = [
    { id: 1, src: 'https://picsum.photos/id/10/1200/800', title: 'Forest & Lake', description: 'Serene woodland waters' },
    { id: 2, src: 'https://picsum.photos/id/1015/1200/800', title: 'Mountain River', description: 'Winding through peaks' },
    { id: 3, src: 'https://picsum.photos/id/1018/1200/800', title: 'Misty Peaks', description: 'Above the clouds' },
    { id: 4, src: 'https://picsum.photos/id/1025/1200/800', title: 'Dog Portrait', description: 'A loyal companion' },
    { id: 5, src: 'https://picsum.photos/id/1035/1200/800', title: 'Mountain View', description: 'Vast alpine landscape' },
    { id: 6, src: 'https://picsum.photos/id/1039/1200/800', title: 'Misty Bridge', description: 'Crossing through fog' },
    { id: 7, src: 'https://picsum.photos/id/1043/1200/800', title: 'Urban Lines', description: 'Architectural geometry' },
    { id: 8, src: 'https://picsum.photos/id/1047/1200/800', title: 'Sunset Silhouette', description: 'Golden hour magic' },
    { id: 9, src: 'https://picsum.photos/id/1050/1200/800', title: 'Ocean Waves', description: 'Coastal rhythms' },
    { id: 10, src: 'https://picsum.photos/id/1067/1200/800', title: 'Night City', description: 'Urban glow after dark' },
];

export function generateStaticParams() {
    return photos.map((photo) => ({ id: String(photo.id) }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const photo = photos.find((p) => p.id === Number(id));
    return {
        title: photo ? `${photo.title} — Photography Portfolio` : 'Photo Not Found',
    };
}

export default async function PhotoPage({ params }) {
    const { id } = await params;
    const photo = photos.find((p) => p.id === Number(id));

    if (!photo) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-light mb-4">Photo not found</h1>
                    <Link href="/photography" className="text-white/70 hover:text-white transition-colors">
                        &larr; Back to gallery
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
                <Link
                    href="/photography"
                    className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 text-sm"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 12H5" />
                        <path d="M12 19l-7-7 7-7" />
                    </svg>
                    Back to gallery
                </Link>

                <div className="relative w-full aspect-[3/2] overflow-hidden rounded-sm mb-8">
                    <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                        priority
                    />
                </div>

                <div className="max-w-2xl">
                    <h1 className="text-3xl sm:text-4xl font-light tracking-wide mb-3">
                        {photo.title}
                    </h1>
                    <p className="text-white/60 text-lg font-light leading-relaxed">
                        {photo.description}
                    </p>
                </div>
            </div>
        </div>
    );
}

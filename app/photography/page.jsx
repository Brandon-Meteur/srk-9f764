'use client';

import Image from 'next/image';
import Link from 'next/link';

const photos = [
    { id: 1, src: 'https://picsum.photos/id/10/800/800', title: 'Forest & Lake', description: 'Serene woodland waters' },
    { id: 2, src: 'https://picsum.photos/id/1015/800/800', title: 'Mountain River', description: 'Winding through peaks' },
    { id: 3, src: 'https://picsum.photos/id/1018/800/800', title: 'Misty Peaks', description: 'Above the clouds' },
    { id: 4, src: 'https://picsum.photos/id/1025/800/800', title: 'Dog Portrait', description: 'A loyal companion' },
    { id: 5, src: 'https://picsum.photos/id/1035/800/800', title: 'Mountain View', description: 'Vast alpine landscape' },
    { id: 6, src: 'https://picsum.photos/id/1039/800/800', title: 'Misty Bridge', description: 'Crossing through fog' },
    { id: 7, src: 'https://picsum.photos/id/1043/800/800', title: 'Urban Lines', description: 'Architectural geometry' },
    { id: 8, src: 'https://picsum.photos/id/1047/800/800', title: 'Sunset Silhouette', description: 'Golden hour magic' },
    { id: 9, src: 'https://picsum.photos/id/1050/800/800', title: 'Ocean Waves', description: 'Coastal rhythms' },
    { id: 10, src: 'https://picsum.photos/id/1067/800/800', title: 'Night City', description: 'Urban glow after dark' },
];

function ScrollArrow() {
    const scrollToGallery = () => {
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <button
            onClick={scrollToGallery}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/70 hover:text-white transition-colors"
            aria-label="Scroll to gallery"
        >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 13l5 5 5-5" />
                <path d="M7 7l5 5 5-5" />
            </svg>
        </button>
    );
}

export default function PhotographyPage() {
    return (
        <div className="photography-page">
            {/* Cover / Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
                <div className="absolute inset-0">
                    <Image
                        src="https://picsum.photos/id/1020/1920/1080"
                        alt="Cover photograph"
                        fill
                        className="object-cover opacity-50"
                        sizes="100vw"
                        priority
                    />
                </div>
                <div className="relative z-10 text-center px-6 max-w-3xl">
                    <h1 className="text-5xl sm:text-7xl font-light tracking-wide text-white mb-6">
                        Photography Portfolio
                    </h1>
                    <p className="text-lg sm:text-xl text-white/70 font-light leading-relaxed">
                        A curated collection of moments captured through the lens — exploring light,
                        shadow, and the beauty found in everyday scenes.
                    </p>
                </div>
                <ScrollArrow />
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="bg-black px-4 sm:px-8 lg:px-16 py-16">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                        {photos.map((photo) => (
                            <Link
                                key={photo.id}
                                href={`/photography/${photo.id}`}
                                className="relative group overflow-hidden block aspect-square no-underline"
                            >
                                <Image
                                    src={photo.src}
                                    alt={photo.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                                    <h3 className="text-white text-base sm:text-lg font-semibold leading-tight mb-1 drop-shadow-lg">
                                        {photo.title}
                                    </h3>
                                    <p className="text-white/70 text-sm font-light leading-snug drop-shadow-md">
                                        {photo.description}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

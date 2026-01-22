import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";

const PodcastSection = ({ podcasts }) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              MEDIA & INSIGHTS
            </span>
            <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight">
              Taking Care of <br /> Business Podcast
            </h2>
          </div>
          <Link
            href="/podcasts"
            className="mt-6 md:mt-0 text-[11px] font-bold tracking-widest text-[#002E53] border-b-2 border-[#B8CFD6] pb-1 hover:text-[#B8CFD6] transition-colors uppercase"
          >
            VIEW ALL EPISODES
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {podcasts?.map((podcast) => (
            <div key={podcast._id} className="group cursor-pointer">
              <div className="relative aspect-video overflow-hidden rounded-sm mb-6">
                <Image
                  src={podcast.thumbnail || "/luxury_villa_dubai.png"}
                  alt={podcast.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="text-white fill-current ml-1" size={24} />
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[#B8CFD6] tracking-[0.2em] uppercase mb-2 block">
                {podcast.category || "PODCAST"}
              </span>
              <h3 className="text-xl font-bold text-[#002E53] group-hover:text-[#B8CFD6] transition-colors line-clamp-2">
                {podcast.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PodcastSection;

import { Star, MapPin } from "lucide-react";
import { Dormitory } from "../data/mockData";

interface DormitoryCardProps {
  dormitory: Dormitory;
  onClick?: () => void;
}

export function DormitoryCard({ dormitory, onClick }: DormitoryCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-2xl"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={dormitory.image}
          alt={dormitory.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 backdrop-blur-md">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-white">{dormitory.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-white">{dormitory.name}</h3>
        
        <div className="mb-3 flex items-start gap-1.5 text-white/80">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-sm">{dormitory.address}</p>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-white/70">
          {dormitory.description}
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          {dormitory.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-white">{dormitory.price}</span>
          <span className="text-sm text-white/60">
            {dormitory.reviewCount} отзывов
          </span>
        </div>
      </div>
    </div>
  );
}

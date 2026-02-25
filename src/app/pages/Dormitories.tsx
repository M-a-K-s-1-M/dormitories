import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { DormitoryCard } from "../components/DormitoryCard";
import { dormitories } from "../data/mockData";

export function Dormitories() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"rating" | "price" | "reviews">("rating");

  const filteredDormitories = dormitories
    .filter(
      (dorm) =>
        dorm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dorm.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dorm.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "reviews") return b.reviewCount - a.reviewCount;
      if (sortBy === "price") {
        const priceA = parseInt(a.price.replace(/\D/g, ""));
        const priceB = parseInt(b.price.replace(/\D/g, ""));
        return priceA - priceB;
      }
      return 0;
    });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg">
        <h1 className="mb-6 text-4xl font-bold text-white">
          Все общежития
        </h1>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Search */}
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
            <Search className="h-5 w-5 text-white/60" />
            <input
              type="text"
              placeholder="Поиск по названию или адресу..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
            <SlidersHorizontal className="h-5 w-5 text-white/60" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-white outline-none"
            >
              <option value="rating" className="bg-gray-800">
                По рейтингу
              </option>
              <option value="price" className="bg-gray-800">
                По цене
              </option>
              <option value="reviews" className="bg-gray-800">
                По отзывам
              </option>
            </select>
          </div>
        </div>

        <div className="mt-4 text-white/60">
          Найдено общежитий: {filteredDormitories.length}
        </div>
      </div>

      {/* Dormitories Grid */}
      {filteredDormitories.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDormitories.map((dormitory) => (
            <DormitoryCard
              key={dormitory.id}
              dormitory={dormitory}
              onClick={() => navigate(`/dormitories/${dormitory.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/20 bg-white/10 p-12 text-center backdrop-blur-lg">
          <p className="text-lg text-white/60">
            По вашему запросу ничего не найдено
          </p>
        </div>
      )}
    </div>
  );
}

import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Star,
  MapPin,
  Users,
  DollarSign,
  Heart,
  Share2,
} from "lucide-react";
import { dormitories, reviews } from "../data/mockData";
import { ReviewCard } from "../components/ReviewCard";
import { useState } from "react";

export function DormitoryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const dormitory = dormitories.find((d) => d.id === Number(id));
  const dormitoryReviews = reviews.filter((r) => r.dormitoryId === Number(id));

  if (!dormitory) {
    return (
      <div className="rounded-2xl border border-white/20 bg-white/10 p-12 text-center backdrop-blur-lg">
        <p className="text-xl text-white">Общежитие не найдено</p>
        <button
          onClick={() => navigate("/dormitories")}
          className="mt-4 rounded-xl border border-white/30 bg-white/20 px-6 py-3 text-white backdrop-blur-lg transition-all hover:bg-white/30"
        >
          Вернуться к списку
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur-lg transition-all hover:bg-white/20"
      >
        <ArrowLeft className="h-5 w-5" />
        Назад
      </button>

      {/* Hero Image */}
      <div className="relative h-[400px] overflow-hidden rounded-2xl border border-white/20">
        <img
          src={dormitory.image}
          alt={dormitory.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Action Buttons */}
        <div className="absolute right-4 top-4 flex gap-2">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`rounded-xl border border-white/30 p-3 backdrop-blur-lg transition-all ${
              isFavorite
                ? "bg-red-500/80 text-white"
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`}
            />
          </button>
          <button className="rounded-xl border border-white/30 bg-white/20 p-3 text-white backdrop-blur-lg transition-all hover:bg-white/30">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Title and Rating */}
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="mb-2 text-4xl font-bold text-white">
            {dormitory.name}
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 backdrop-blur-lg">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="text-lg font-semibold text-white">
                {dormitory.rating}
              </span>
              <span className="text-white/80">
                ({dormitory.reviewCount} отзывов)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          {/* Info Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
              <MapPin className="mb-2 h-6 w-6 text-white/60" />
              <div className="text-sm text-white/60">Адрес</div>
              <div className="font-semibold text-white">
                {dormitory.address}
              </div>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
              <DollarSign className="mb-2 h-6 w-6 text-white/60" />
              <div className="text-sm text-white/60">Цена</div>
              <div className="font-semibold text-white">{dormitory.price}</div>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-lg">
              <Users className="mb-2 h-6 w-6 text-white/60" />
              <div className="text-sm text-white/60">Вместимость</div>
              <div className="font-semibold text-white">
                {dormitory.capacity} мест
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="mb-4 text-2xl font-bold text-white">Описание</h2>
            <p className="text-white/80">{dormitory.description}</p>
          </div>

          {/* Amenities */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="mb-4 text-2xl font-bold text-white">Удобства</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {dormitory.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2"
                >
                  <div className="h-2 w-2 rounded-full bg-green-400" />
                  <span className="text-white">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="mb-6 text-2xl font-bold text-white">
              Отзывы ({dormitoryReviews.length})
            </h2>

            {dormitoryReviews.length > 0 ? (
              <div className="space-y-4">
                {dormitoryReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <p className="text-center text-white/60">
                Пока нет отзывов об этом общежитии
              </p>
            )}

            <button className="mt-6 w-full rounded-xl border border-white/30 bg-white/20 py-3 font-semibold text-white backdrop-blur-lg transition-all hover:bg-white/30">
              Оставить отзыв
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 lg:col-span-1">
          {/* Tags */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h3 className="mb-4 text-xl font-bold text-white">Теги</h3>
            <div className="flex flex-wrap gap-2">
              {dormitory.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h3 className="mb-4 text-xl font-bold text-white">
              Расположение
            </h3>
            <div className="flex h-48 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
              <div className="text-center">
                <MapPin className="mx-auto mb-2 h-12 w-12 text-white/40" />
                <p className="text-sm text-white/60">Карта</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h3 className="mb-4 text-xl font-bold text-white">Контакты</h3>
            <button className="w-full rounded-xl border border-white/30 bg-white/20 py-3 font-semibold text-white backdrop-blur-lg transition-all hover:bg-white/30">
              Связаться
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

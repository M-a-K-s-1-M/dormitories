import { useState } from "react";
import { useNavigate } from "react-router";
import {
  User,
  Mail,
  Calendar,
  Star,
  Heart,
  MessageSquare,
  Settings,
} from "lucide-react";
import { currentUser, userReviews, dormitories, userFavorites } from "../data/mockData";
import { ReviewCard } from "../components/ReviewCard";
import { DormitoryCard } from "../components/DormitoryCard";

export function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"reviews" | "favorites">("reviews");

  const favoriteDormitories = dormitories.filter((d) =>
    userFavorites.includes(d.id)
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
    });
  };

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-32 w-32 rounded-full border-4 border-white/20"
          />

          <div className="flex-1 text-center sm:text-left">
            <h1 className="mb-2 text-3xl font-bold text-white">
              {currentUser.name}
            </h1>

            <div className="mb-4 space-y-2">
              <div className="flex items-center justify-center gap-2 text-white/80 sm:justify-start">
                <Mail className="h-4 w-4" />
                <span>{currentUser.email}</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-white/80 sm:justify-start">
                <Calendar className="h-4 w-4" />
                <span>Участник с {formatDate(currentUser.memberSince)}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <MessageSquare className="h-5 w-5 text-white/60" />
                <span className="font-semibold text-white">
                  {currentUser.reviewsCount}
                </span>
                <span className="text-white/60">отзывов</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <Heart className="h-5 w-5 text-white/60" />
                <span className="font-semibold text-white">
                  {currentUser.favoritesCount}
                </span>
                <span className="text-white/60">избранных</span>
              </div>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/20 px-6 py-3 text-white backdrop-blur-lg transition-all hover:bg-white/30">
            <Settings className="h-5 w-5" />
            Настройки
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-lg">
        <button
          onClick={() => setActiveTab("reviews")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
            activeTab === "reviews"
              ? "border border-white/30 bg-white/20 text-white shadow-lg"
              : "text-white/60 hover:text-white"
          }`}
        >
          <MessageSquare className="h-5 w-5" />
          Мои отзывы
        </button>

        <button
          onClick={() => setActiveTab("favorites")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
            activeTab === "favorites"
              ? "border border-white/30 bg-white/20 text-white shadow-lg"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Heart className="h-5 w-5" />
          Избранное
        </button>
      </div>

      {/* Content */}
      {activeTab === "reviews" ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">
                Мои отзывы ({userReviews.length})
              </h2>
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-white">
                  {(
                    userReviews.reduce((acc, r) => acc + r.rating, 0) /
                    userReviews.length
                  ).toFixed(1)}
                </span>
                <span className="text-white/60">средний рейтинг</span>
              </div>
            </div>

            {userReviews.length > 0 ? (
              <div className="space-y-4">
                {userReviews.map((review) => {
                  const dormitory = dormitories.find(
                    (d) => d.id === review.dormitoryId
                  );
                  return (
                    <div key={review.id} className="space-y-3">
                      {dormitory && (
                        <button
                          onClick={() =>
                            navigate(`/dormitories/${dormitory.id}`)
                          }
                          className="text-lg font-semibold text-white hover:underline"
                        >
                          {dormitory.name}
                        </button>
                      )}
                      <ReviewCard review={review} />
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-center text-white/60">
                У вас пока нет отзывов
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
            <h2 className="mb-6 text-2xl font-bold text-white">
              Избранные общежития ({favoriteDormitories.length})
            </h2>

            {favoriteDormitories.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteDormitories.map((dormitory) => (
                  <DormitoryCard
                    key={dormitory.id}
                    dormitory={dormitory}
                    onClick={() => navigate(`/dormitories/${dormitory.id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center">
                <p className="mb-4 text-white/60">
                  У вас пока нет избранных общежитий
                </p>
                <button
                  onClick={() => navigate("/dormitories")}
                  className="rounded-xl border border-white/30 bg-white/20 px-6 py-3 font-semibold text-white backdrop-blur-lg transition-all hover:bg-white/30"
                >
                  Посмотреть все общежития
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

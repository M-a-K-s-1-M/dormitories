import { Star, ThumbsUp } from "lucide-react";
import { Review } from "../data/mockData";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="rounded-xl border border-white/20 bg-white/10 p-5 backdrop-blur-lg">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src={review.userAvatar}
            alt={review.userName}
            className="h-12 w-12 rounded-full border-2 border-white/20"
          />
          <div>
            <h4 className="font-semibold text-white">{review.userName}</h4>
            <p className="text-sm text-white/60">{formatDate(review.date)}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-white">{review.rating}</span>
        </div>
      </div>

      <p className="mb-4 text-white/80">{review.text}</p>

      <div className="flex items-center gap-2 text-white/60">
        <button className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 transition-all hover:bg-white/10">
          <ThumbsUp className="h-4 w-4" />
          <span className="text-sm">{review.likes}</span>
        </button>
      </div>
    </div>
  );
}

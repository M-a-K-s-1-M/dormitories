import { useNavigate } from "react-router";
import { MapPin, TrendingUp, Search, Star, X } from "lucide-react";
import { DormitoryCard } from "../components/DormitoryCard";
import { dormitories } from "../data/mockData";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom marker icon
const createCustomIcon = (isSelected: boolean) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div class="relative">
        <div class="flex items-center justify-center w-10 h-10 rounded-full border-2 ${
          isSelected
            ? "border-yellow-400 bg-yellow-500"
            : "border-white bg-blue-500"
        } shadow-lg transition-all hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });
};

// Component to handle map centering
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export function Home() {
  const navigate = useNavigate();
  const [selectedDormitory, setSelectedDormitory] = useState<number | null>(null);

  // Топ-3 общежития по рейтингу
  const topDormitories = [...dormitories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <div className="mb-8 inline-block rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          <h1 className="mb-4 text-5xl font-bold text-white">
            Найди лучшее общежитие
          </h1>
          <p className="mb-6 text-xl text-white/80">
            Рейтинги и отзывы студентов о общежитиях
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-2xl">
            <div className="flex gap-2">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-lg">
                <Search className="h-5 w-5 text-white/60" />
                <input
                  type="text"
                  placeholder="Поиск по названию или адресу..."
                  className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
                />
              </div>
              <button className="rounded-xl border border-white/30 bg-white/20 px-6 py-3 font-semibold text-white backdrop-blur-lg transition-all hover:bg-white/30">
                Найти
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Top 3 Dormitories */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-white" />
          <h2 className="text-3xl font-bold text-white">
            Топ-3 Популярных Общежития
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topDormitories.map((dormitory, index) => (
            <div key={dormitory.id} className="relative">
              {index === 0 && (
                <div className="absolute -left-3 -top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 bg-gradient-to-br from-yellow-400 to-orange-500 text-xl font-bold text-white shadow-lg">
                  👑
                </div>
              )}
              <DormitoryCard
                dormitory={dormitory}
                onClick={() => navigate(`/dormitories/${dormitory.id}`)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Map Section */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <MapPin className="h-6 w-6 text-white" />
          <h2 className="text-3xl font-bold text-white">Карта Общежитий</h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="space-y-4 lg:col-span-1">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg">
              <h3 className="mb-4 text-xl font-bold text-white">
                Список общежитий
              </h3>
              <div className="space-y-3">
                {dormitories.map((dorm) => (
                  <button
                    key={dorm.id}
                    onClick={() => setSelectedDormitory(dorm.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-all ${
                      selectedDormitory === dorm.id
                        ? "border-white/30 bg-white/20 shadow-lg"
                        : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="mb-1 font-semibold text-white">
                      {dorm.name}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/60">
                      <span>★ {dorm.rating}</span>
                      <span>•</span>
                      <span>{dorm.price}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <div className="relative h-[600px] overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-lg">
              <MapContainer
                center={[55.7558, 37.6173]}
                zoom={11}
                className="h-full w-full rounded-2xl"
                zoomControl={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {selectedDormitory && (
                  <MapController
                    center={[
                      dormitories.find((d) => d.id === selectedDormitory)
                        ?.coordinates.lat || 55.7558,
                      dormitories.find((d) => d.id === selectedDormitory)
                        ?.coordinates.lng || 37.6173,
                    ]}
                    zoom={13}
                  />
                )}
                {dormitories.map((dorm) => (
                  <Marker
                    key={dorm.id}
                    position={[dorm.coordinates.lat, dorm.coordinates.lng]}
                    icon={createCustomIcon(selectedDormitory === dorm.id)}
                    eventHandlers={{
                      click: () => setSelectedDormitory(dorm.id),
                    }}
                  >
                    <Popup className="custom-popup" maxWidth={300}>
                      <div className="rounded-lg bg-white p-4 shadow-xl">
                        <div className="mb-3 flex items-start justify-between">
                          <h3 className="text-lg font-bold text-gray-900">
                            {dorm.name}
                          </h3>
                          <button
                            onClick={() => setSelectedDormitory(null)}
                            className="ml-2 rounded-full p-1 hover:bg-gray-100"
                          >
                            <X className="h-4 w-4 text-gray-500" />
                          </button>
                        </div>

                        <img
                          src={dorm.image}
                          alt={dorm.name}
                          className="mb-3 h-40 w-full rounded-lg object-cover"
                        />

                        <div className="mb-2 flex items-center gap-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-gray-900">
                            {dorm.rating}
                          </span>
                          <span className="text-sm text-gray-500">
                            ({dorm.reviewCount} отзывов)
                          </span>
                        </div>

                        <p className="mb-3 text-sm text-gray-600 line-clamp-2">
                          {dorm.description}
                        </p>

                        <div className="mb-3 flex flex-wrap gap-1">
                          {dorm.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mb-3 flex items-center justify-between">
                          <span className="font-bold text-gray-900">
                            {dorm.price}
                          </span>
                          <MapPin className="h-4 w-4 text-gray-500" />
                        </div>

                        <button
                          onClick={() => navigate(`/dormitories/${dorm.id}`)}
                          className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition-all hover:bg-blue-700"
                        >
                          Подробнее
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
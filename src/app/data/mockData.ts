export interface Dormitory {
  id: number;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  image: string;
  tags: string[];
  address: string;
  price: string;
  coordinates: { lat: number; lng: number };
  amenities: string[];
  capacity: number;
}

export interface Review {
  id: number;
  dormitoryId: number;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  text: string;
  likes: number;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  memberSince: string;
  reviewsCount: number;
  favoritesCount: number;
}

export const dormitories: Dormitory[] = [
  {
    id: 1,
    name: "Общежитие МГУ №1",
    description: "Современное общежитие в главном здании университета с отличным видом на город",
    rating: 4.8,
    reviewCount: 156,
    image: "https://images.unsplash.com/photo-1651093791347-4898d49c573a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkb3JtaXRvcnklMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MjAwNzkzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Кухня", "Прачечная", "Парковка"],
    address: "Ленинские горы, д. 1",
    price: "5000 ₽/мес",
    coordinates: { lat: 55.7033, lng: 37.5302 },
    amenities: ["Wi-Fi", "Общая кухня", "Прачечная", "Охрана 24/7", "Парковка", "Спортзал"],
    capacity: 500,
  },
  {
    id: 2,
    name: "Студенческий городок МФТИ",
    description: "Комфортные условия проживания с современной инфраструктурой",
    rating: 4.6,
    reviewCount: 234,
    image: "https://images.unsplash.com/photo-1650501890362-9aba860877d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwcmVzaWRlbmNlJTIwaGFsbHxlbnwxfHx8fDE3NzIwMDc5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Столовая", "Библиотека", "Спортзал"],
    address: "Институтский пер., д. 9",
    price: "4500 ₽/мес",
    coordinates: { lat: 55.9295, lng: 37.5186 },
    amenities: ["Wi-Fi", "Столовая", "Библиотека", "Спортзал", "Охрана 24/7", "Медпункт"],
    capacity: 1200,
  },
  {
    id: 3,
    name: "Общежитие МГИМО",
    description: "Уютное общежитие с видом на парк, отличная транспортная доступность",
    rating: 4.7,
    reviewCount: 189,
    image: "https://images.unsplash.com/photo-1764757172402-e1ea14f31d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwaG91c2luZyUyMGludGVyaW9yfGVufDF8fHx8MTc3MjAwODAxMnww&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Кухня", "Парковка", "Кондиционер"],
    address: "Проспект Вернадского, д. 76",
    price: "6000 ₽/мес",
    coordinates: { lat: 55.6772, lng: 37.4789 },
    amenities: ["Wi-Fi", "Общая кухня", "Парковка", "Кондиционер", "Охрана 24/7", "Прачечная"],
    capacity: 800,
  },
  {
    id: 4,
    name: "Общежитие ВШЭ на Дубининской",
    description: "Новое здание с современным ремонтом в центре Москвы",
    rating: 4.5,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1504390747618-f9ea2a96c487?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwZG9ybSUyMHJvb218ZW58MXx8fHwxNzcyMDA3ODQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Кухня", "Ремонт", "Центр"],
    address: "ул. Дубининская, д. 29",
    price: "7500 ₽/мес",
    coordinates: { lat: 55.7209, lng: 37.6359 },
    amenities: ["Wi-Fi", "Общая кухня", "Охрана 24/7", "Прачечная", "Лифт"],
    capacity: 350,
  },
  {
    id: 5,
    name: "Общежитие МАДИ",
    description: "Доступное жильё с хорошими условиями для студентов",
    rating: 4.2,
    reviewCount: 98,
    image: "https://images.unsplash.com/photo-1680919838857-d54e011093d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYXBhcnRtZW50JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyMDA4MDEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Столовая", "Прачечная"],
    address: "Ленинградский проспект, д. 64",
    price: "3500 ₽/мес",
    coordinates: { lat: 55.7885, lng: 37.5642 },
    amenities: ["Wi-Fi", "Столовая", "Прачечная", "Охрана 24/7"],
    capacity: 600,
  },
  {
    id: 6,
    name: "Общежитие РУДН",
    description: "Международная атмосфера, множество удобств",
    rating: 4.4,
    reviewCount: 176,
    image: "https://images.unsplash.com/photo-1759889392274-246af1a984ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wdXMlMjByZXNpZGVuY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzIwMDgwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Wi-Fi", "Спортзал", "Кафе", "Парк"],
    address: "ул. Миклухо-Маклая, д. 6",
    price: "5500 ₽/мес",
    coordinates: { lat: 55.6489, lng: 37.5434 },
    amenities: ["Wi-Fi", "Спортзал", "Кафе", "Охрана 24/7", "Прачечная", "Медпункт"],
    capacity: 900,
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    dormitoryId: 1,
    userName: "Мария Иванова",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    rating: 5,
    date: "2026-02-20",
    text: "Отличное общежитие! Чистые комнаты, приветливый персонал. Wi-Fi работает стабильно, что очень важно для учёбы. Рекомендую!",
    likes: 24,
  },
  {
    id: 2,
    dormitoryId: 1,
    userName: "Алексей Петров",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alexey",
    rating: 4,
    date: "2026-02-15",
    text: "Хорошее место, но бывает шумно по вечерам. В целом условия отличные, кухня оборудована всем необходимым.",
    likes: 12,
  },
  {
    id: 3,
    dormitoryId: 1,
    userName: "Екатерина Смирнова",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ekaterina",
    rating: 5,
    date: "2026-02-10",
    text: "Живу здесь уже второй год. Всё устраивает - близко к корпусам, хороший ремонт, есть все удобства.",
    likes: 18,
  },
  {
    id: 4,
    dormitoryId: 2,
    userName: "Дмитрий Козлов",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dmitry",
    rating: 5,
    date: "2026-02-18",
    text: "Прекрасная столовая, спортзал бесплатный для всех проживающих. Администрация всегда идёт навстречу.",
    likes: 31,
  },
  {
    id: 5,
    dormitoryId: 2,
    userName: "Анна Волкова",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anna",
    rating: 4,
    date: "2026-02-12",
    text: "Хорошее общежитие, но до метро далековато. Зато тихо и спокойно.",
    likes: 8,
  },
  {
    id: 6,
    dormitoryId: 3,
    userName: "Сергей Новиков",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sergey",
    rating: 5,
    date: "2026-02-22",
    text: "Отличная транспортная доступность, рядом метро и остановки. Комнаты просторные.",
    likes: 15,
  },
];

export const currentUser: User = {
  name: "Иван Соколов",
  email: "ivan.sokolov@example.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan",
  memberSince: "2025-09-01",
  reviewsCount: 3,
  favoritesCount: 4,
};

export const userReviews: Review[] = [
  {
    id: 101,
    dormitoryId: 1,
    userName: "Иван Соколов",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan",
    rating: 5,
    date: "2026-01-15",
    text: "Прекрасное место для проживания! Все условия созданы для комфортной учёбы и отдыха.",
    likes: 42,
  },
  {
    id: 102,
    dormitoryId: 3,
    userName: "Иван Соколов",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan",
    rating: 4,
    date: "2025-12-10",
    text: "Хорошее расположение, удобная транспортная доступность. Небольшой минус - иногда бывает шумно.",
    likes: 28,
  },
  {
    id: 103,
    dormitoryId: 6,
    userName: "Иван Соколов",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan",
    rating: 4,
    date: "2025-11-20",
    text: "Международная атмосфера, много новых друзей из разных стран. Спортзал на высоте!",
    likes: 35,
  },
];

export const userFavorites = [1, 3, 4, 6];

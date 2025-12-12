export interface EventItem {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "Tech Conference 2024",
    slug: "tech-conference-2024",
    location: "New York",
    date: "2024-10-15",
    time: "09:00",
  },
  {
    image: "/images/event2.png",
    title: "Web Development Workshop",
    slug: "web-dev-workshop",
    location: "Los Angeles",
    date: "2024-10-20",
    time: "14:00",
  },
  {
    image: "/images/event3.png",
    title: "AI & Machine Learning Summit",
    slug: "ai-ml-summit",
    location: "Chicago",
    date: "2024-10-25",
    time: "10:00",
  },
  {
    image: "/images/event4.png",
    title: "Mobile App Development Meetup",
    slug: "mobile-dev-meetup",
    location: "Miami",
    date: "2024-11-01",
    time: "18:30",
  },
  {
    image: "/images/event5.png",
    title: "Cloud Infrastructure Bootcamp",
    slug: "cloud-bootcamp",
    location: "Seattle",
    date: "2024-11-05",
    time: "09:30",
  },
];

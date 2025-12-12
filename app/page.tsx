import EventsCard from "@/components/EventsCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

const page = () => {
  return (
    <>
      <section>
        <h1 className="text-center">
          The Hub For Every Dev <br /> Events You Can't Miss
        </h1>
        <p className="text-center mt-5">
          Hackathons, Conferences And Meetups, All in One Place.
        </p>
        <ExploreBtn />
        <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>
          <ul className="events">
            {events.map((event, index) => (
              <EventsCard key={index} {...event} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default page;

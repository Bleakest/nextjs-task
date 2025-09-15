// pages/index.tsx
import { EventCard } from "@/entities/event";
import { JoinEventButton, LeaveEventButton } from "@/features/join-event";
import { EditEventButton } from "@/features/edit-event";
import { trpc } from "@/shared/api";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();
  const { data, refetch } = trpc.event.findMany.useQuery();

  return (
    <ul>
      {data?.map((event) => (
        <li key={event.id} className="mb-6">
          <EventCard
            id={event.id}
            title={event.title}
            description={event.description}
            date={event.date}
            action={
              <div className="flex space-x-2">
                {session && event.isAuthor && (
                  <EditEventButton eventId={event.id} onSuccess={refetch} />
                )}
                {session && !event.isJoined ? (
                  <JoinEventButton eventId={event.id} onSuccess={refetch} />
                ) : session && event.isJoined ? (
                  <LeaveEventButton eventId={event.id} onSuccess={refetch} />
                ) : null}
              </div>
            }
          />
        </li>
      ))}
    </ul>
  );
}

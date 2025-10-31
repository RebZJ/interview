"use client";
import { useState, useEffect } from "react";
import { ApiGet, ApiPost } from "@/app/utils/Api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import EventCard from "./EventCard";
import EventDialog from "./EventDialog";
import CommentDialog from "./CommentDialog";

interface IEvent {
  uqid: string;
  name: string;
  description: string;
  img_link: string;
  number_of_likes: number;
}

interface IComment {
  uqid: string;
  event_id: string;
  username: string;
  content: string;
}

const EventSkeleton = () => (
  <div className="w-full max-w-md mb-6">
    <Skeleton className="w-full h-56 rounded-xl" />
    <Skeleton className="w-3/4 h-6 mt-2" />
    <Skeleton className="w-full h-4 mt-2" />
    <div className="flex justify-between items-center mt-2">
      <Skeleton className="w-20 h-8" />
      <Skeleton className="w-20 h-8" />
    </div>
  </div>
);

const EventList = () => {
  const [events, setEvents] = useState<IEvent[]>([]);
  const [comments, setComments] = useState<Record<string, IComment[]>>({});
  const [newEvent, setNewEvent] = useState<Partial<IEvent>>({});
  const [newComment, setNewComment] = useState<Partial<IComment>>({});
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [isCommentDialogOpen, setIsCommentDialogOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setIsLoading(true);
    try {
      const data = await ApiGet("event");
      setEvents(data);
      // Fetch comments for each event
      const commentsData: Record<string, IComment[]> = {};
      for (const event of data) {
        try {
          const eventComments = await ApiGet(`comment?event_id=${event.uqid}`);
          commentsData[event.uqid] = eventComments;
        } catch (error) {
          console.error(
            `Error fetching comments for event ${event.uqid}:`,
            error
          );
          commentsData[event.uqid] = [];
        }
      }
      setComments(commentsData);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateOrUpdateEvent = async () => {
    try {
      await ApiPost("event", newEvent);
      setNewEvent({});
      setIsEventDialogOpen(false);
      fetchEvents();
    } catch (error) {
      console.error("Error creating/updating event:", error);
    }
  };

  const handleLikeEvent = async (uqid: string) => {
    try {
      await ApiPost("event/like", { uqid });
      fetchEvents();
    } catch (error) {
      console.error("Error liking event:", error);
    }
  };

  const handleEditEvent = (event: IEvent) => {
    setNewEvent(event);
    setIsEventDialogOpen(true);
  };

  const handleAddComment = (eventId: string) => {
    setSelectedEventId(eventId);
    setNewComment({});
    setIsCommentDialogOpen(true);
  };

  const handleCreateComment = async () => {
    try {
      await ApiPost("comment", { event_id: selectedEventId, ...newComment });
      setNewComment({});
      setIsCommentDialogOpen(false);
      fetchEvents(); // Refresh to get updated comments
    } catch (error) {
      console.error("Error creating comment:", error);
    }
  };

  return (
    <div className="relative p-6">
      <Button
        className="bg-[#970fff] text-white"
        onClick={() => {
          setNewEvent({});
          setIsEventDialogOpen(true);
        }}>
        Create New Event
      </Button>

      <EventDialog
        isOpen={isEventDialogOpen}
        onOpenChange={setIsEventDialogOpen}
        event={newEvent}
        onEventChange={setNewEvent}
        onSave={handleCreateOrUpdateEvent}
      />

      <CommentDialog
        isOpen={isCommentDialogOpen}
        onOpenChange={setIsCommentDialogOpen}
        comment={newComment}
        onCommentChange={setNewComment}
        onSave={handleCreateComment}
      />

      <div className="flex flex-col items-center mt-12">
        {isLoading ? (
          Array(3)
            .fill(null)
            .map((_, index) => <EventSkeleton key={index} />)
        ) : events.length === 0 ? (
          <div>No events found.</div>
        ) : (
          events.map((event) => (
            <EventCard
              key={event.uqid}
              {...event}
              comments={comments[event.uqid] || []}
              onLike={handleLikeEvent}
              onEdit={handleEditEvent}
              onAddComment={handleAddComment}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default EventList;

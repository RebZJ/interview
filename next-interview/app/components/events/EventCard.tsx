import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

interface IEventCardProps {
  name: string;
  description: string;
  img_link: string;
  number_of_likes: number;
  uqid: string;
  comments: IComment[];
  onLike: (uqid: string) => void;
  onEdit: (event: IEvent) => void;
  onAddComment: (eventId: string) => void;
}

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

const EventCard = (props: IEventCardProps) => {
  const {
    name,
    description,
    img_link,
    number_of_likes,
    uqid,
    comments,
    onLike,
    onEdit,
    onAddComment,
  } = props;

  return (
    <div className="w-full max-w-md mb-6">
      <div
        className="relative w-full rounded-xl overflow-hidden"
        style={{ paddingTop: "56.25%" }}>
        <Image
          src={img_link}
          alt={name}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-xl border border-gray-500"
        />
      </div>
      <div className="mt-2">
        <h3 className="font-bold text-lg">{name}</h3>
        <p className="text-sm text-white text-opacity-60">{description}</p>

        {/* Comments Section */}
        <div className="mt-4">
          <h4 className="font-semibold text-sm mb-2">
            Comments ({comments.length})
          </h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {comments.map((comment) => (
              <div
                key={comment.uqid}
                className="bg-gray-800 p-2 rounded text-sm">
                <div className="font-medium text-[#970fff]">
                  {comment.username}
                </div>
                <div className="text-white text-opacity-80">
                  {comment.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mt-2">
          <Button
            onClick={() => onLike(uqid)}
            className="bg-blue-500 text-white"
            aria-label={`Like event: ${name}`}>
            Like ({number_of_likes})
          </Button>
          <Button
            onClick={() => onAddComment(uqid)}
            className="bg-orange-600 text-white">
            Comment
          </Button>
          <Button
            onClick={() =>
              onEdit({ uqid, name, description, img_link, number_of_likes })
            }
            className="bg-green-500 text-white">
            Edit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;

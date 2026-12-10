import deleteComment from "@/app/utils/deleteComment";
import { FaX } from "react-icons/fa6";

type CommentType = {
  id: number;
  eventId: number;
  name: string;
  date: string;
  content: string;
};

const LAST_COMMENT_ID = 6;

const Comment = ({ id, eventId, name, date, content }: CommentType) => {
  const canDelete = id > LAST_COMMENT_ID;

  return (
    <article className="pt-8 pb-8">
      <div className="flex justify-between items-end max-w-3xl">
        <p className="m-0">
          {name} - <span className="text-accent1">Posted {date}</span>
        </p>
        {canDelete && (
          <form action={deleteComment} className="flex align-bottom">
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="eventId" value={eventId} />
            <button
              type="submit"
              aria-label={`Delete comment by ${name}`}
              className="text-text hover:text-accent1 cursor-pointer focus:outline-0 focus:text-accent1"
            >
              <FaX className="size-4" />
            </button>
          </form>
        )}
      </div>
      <p className="text-subtle-text mt-5 max-w-3xl">{content}</p>
    </article>
  );
};

export default Comment;

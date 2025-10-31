import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ICommentDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  comment: Partial<IComment>;
  onCommentChange: (comment: Partial<IComment>) => void;
  onSave: () => void;
}

interface IComment {
  username: string;
  content: string;
}

const CommentDialog = (props: ICommentDialogProps) => {
  const { isOpen, onOpenChange, comment, onCommentChange, onSave } = props;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Comment</DialogTitle>
          <DialogDescription>
            Share your thoughts about this event.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              Username
            </Label>
            <Input
              id="username"
              value={comment.username || ""}
              onChange={(e) =>
                onCommentChange({ ...comment, username: e.target.value })
              }
              className="col-span-3 bg-gray-800 border-[#970fff] text-white"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="content" className="text-right">
              Comment
            </Label>
            <Input
              id="content"
              value={comment.content || ""}
              onChange={(e) =>
                onCommentChange({ ...comment, content: e.target.value })
              }
              className="col-span-3 bg-gray-800 border-[#970fff] text-white"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={onSave}
            disabled={!comment.username || !comment.content}
            className="bg-[#970fff] text-white">
            Add Comment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CommentDialog;

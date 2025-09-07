'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { comments as allComments, type Comment, type User } from '@/lib/data';
import { useState, useMemo, FormEvent } from 'react';
import { Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface CommentsSheetProps {
  videoId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const currentUser: User = {
  id: 'user-0',
  name: 'You',
  avatar: 'https://picsum.photos/id/1005/100/100',
};

export function CommentsSheet({
  videoId,
  open,
  onOpenChange,
}: CommentsSheetProps) {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(
    allComments.filter((c) => c.videoId === videoId)
  );

  const handlePostComment = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const newCommentObject: Comment = {
      id: `comment-${Date.now()}`,
      videoId: videoId,
      user: currentUser,
      text: newComment,
      timestamp: new Date(),
    };
    setComments((prev) => [newCommentObject, ...prev]);
    setNewComment('');
  };
  
  const commentCount = useMemo(() => comments.length, [comments]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>{commentCount} Comments</SheetTitle>
        </SheetHeader>
        <ScrollArea className="flex-1 my-4 pr-4">
          <div className="flex flex-col gap-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 items-start">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={comment.user.avatar} data-ai-hint="profile picture"/>
                  <AvatarFallback>
                    {comment.user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">
                    @{comment.user.name}
                  </p>
                  <p className="text-sm">{comment.text}</p>
                   <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
            {commentCount === 0 && (
              <div className="text-center text-muted-foreground py-10">
                <p>No comments yet.</p>
                <p>Be the first to comment!</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <SheetFooter>
          <form
            onSubmit={handlePostComment}
            className="flex w-full items-center gap-2"
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={currentUser.avatar} data-ai-hint="profile picture"/>
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!newComment.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

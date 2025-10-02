'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Loader2, Paperclip, Send } from 'lucide-react';
import {
  addDocumentNonBlocking,
  setDocumentNonBlocking,
  useCollection,
  useFirestore,
  useMemoFirebase,
  useUser,
  WithId,
} from '@/firebase';
import {
  collection,
  query,
  where,
  orderBy,
  Timestamp,
  serverTimestamp,
  doc,
  updateDoc,
} from 'firebase/firestore';

type Conversation = {
  participants: string[];
  participantNames: { [key: string]: string };
  participantAvatars: { [key: string]: string };
  lastMessage: string;
  lastMessageAt: Timestamp;
};

type Message = {
  senderId: string;
  text: string;
  createdAt: Timestamp;
};

function ConversationItem({
  convo,
  onClick,
  isActive,
  currentUserId,
}: {
  convo: WithId<Conversation>;
  onClick: () => void;
  isActive: boolean;
  currentUserId: string;
}) {
  const otherParticipantId = convo.participants.find(p => p !== currentUserId) || '';
  const name = convo.participantNames[otherParticipantId] || 'Unknown User';
  const avatar = convo.participantAvatars[otherParticipantId] || `https://picsum.photos/seed/${otherParticipantId}/100/100`;

  return (
    <div
      onClick={onClick}
      className={
        `flex items-center gap-4 p-4 cursor-pointer hover:bg-secondary/50 ` +
        (isActive ? 'bg-secondary' : '')
      }
    >
      <Avatar>
        <AvatarImage src={avatar} alt={name} data-ai-hint="person face" />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 overflow-hidden">
        <p className="font-semibold truncate">{name}</p>
        <p className="text-sm text-muted-foreground truncate">
          {convo.lastMessage}
        </p>
      </div>
      <div className="text-right text-xs text-muted-foreground">
        <p>
          {convo.lastMessageAt?.toDate().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  );
}

function ChatView({
  conversation,
  currentUserId,
}: {
  conversation: WithId<Conversation>;
  currentUserId: string;
}) {
  const firestore = useFirestore();
  const [newMessage, setNewMessage] = React.useState('');

  const messagesQuery = useMemoFirebase(() => {
    if (!conversation) return null;
    return query(
      collection(firestore, 'conversations', conversation.id, 'messages'),
      orderBy('createdAt', 'asc')
    );
  }, [firestore, conversation]);

  const { data: messages, isLoading } = useCollection<Message>(messagesQuery);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    if (scrollAreaRef.current) {
        // A simple way to scroll to the bottom. In a real app, you might want a more robust solution.
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  const handleSendMessage = () => {
    if (!newMessage.trim() || !conversation) return;

    const messageColRef = collection(
      firestore,
      'conversations',
      conversation.id,
      'messages'
    );
    addDocumentNonBlocking(messageColRef, {
      senderId: currentUserId,
      text: newMessage,
      createdAt: serverTimestamp(),
    });

    const convoRef = doc(firestore, 'conversations', conversation.id);
    setDocumentNonBlocking(convoRef, {
        lastMessage: newMessage,
        lastMessageAt: serverTimestamp(),
    }, { merge: true });


    setNewMessage('');
  };

  const otherParticipantId = conversation.participants.find(p => p !== currentUserId) || '';
  const otherParticipantName = conversation.participantNames[otherParticipantId] || 'Unknown User';
  const otherParticipantAvatar = conversation.participantAvatars[otherParticipantId] || `https://picsum.photos/seed/${otherParticipantId}/100/100`;


  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-4 p-4 border-b">
        <Avatar>
          <AvatarImage
            src={otherParticipantAvatar}
            alt={otherParticipantName}
            data-ai-hint="person face"
          />
          <AvatarFallback>{otherParticipantName.charAt(0)}</AvatarFallback>
        </Avatar>
        <p className="font-semibold">{otherParticipantName}</p>
      </div>
      <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
        <div className="flex flex-col gap-4">
          {isLoading ? (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            messages?.map((msg, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 ${
                  msg.senderId === currentUserId ? 'justify-end' : ''
                }`}
              >
                {msg.senderId !== currentUserId && (
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={otherParticipantAvatar} alt={otherParticipantName} data-ai-hint="person face" />
                    <AvatarFallback>{otherParticipantName.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    msg.senderId === currentUserId
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-secondary rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                {msg.senderId === currentUserId && (
                  <Avatar className="w-8 h-8">
                    {/* Assuming current user has no avatar, will show fallback */}
                    <AvatarFallback>
                      {currentUserId.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      <Separator />
      <div className="p-4">
        <div className="relative">
          <Input
            placeholder="Type your message..."
            className="pr-20"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-8 w-8" onClick={handleSendMessage} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [activeConversationId, setActiveConversationId] = React.useState<
    string | null
  >(null);

  const conversationsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'conversations'),
      where('participants', 'array-contains', user.uid)
    );
  }, [firestore, user]);

  const { data: conversations, isLoading } = useCollection<Conversation>(
    conversationsQuery
  );

  const activeConversation = React.useMemo(
    () => conversations?.find((c) => c.id === activeConversationId),
    [conversations, activeConversationId]
  );
  
  // Set first conversation as active by default
  React.useEffect(() => {
    if (!activeConversationId && conversations && conversations.length > 0) {
      setActiveConversationId(conversations[0].id);
    }
  }, [conversations, activeConversationId]);


  if (!user) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] rounded-lg border grid md:grid-cols-[300px_1fr]">
      <div className="flex flex-col border-r">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Messages</h2>
        </div>
        <ScrollArea className="flex-1">
          {isLoading ? (
            <div className='p-4'>
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : (
            conversations?.map((convo) => (
              <ConversationItem
                key={convo.id}
                convo={convo}
                onClick={() => setActiveConversationId(convo.id)}
                isActive={activeConversationId === convo.id}
                currentUserId={user.uid}
              />
            ))
          )}
        </ScrollArea>
      </div>
      {activeConversation ? (
        <ChatView conversation={activeConversation} currentUserId={user.uid} />
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
          {isLoading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
             <p>Select a conversation to start chatting.</p>
          )}
        </div>
      )}
    </div>
  );
}

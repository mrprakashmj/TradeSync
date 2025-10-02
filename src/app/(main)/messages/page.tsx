import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Paperclip, Send } from 'lucide-react';

const conversations = [
  {
    name: 'Sarah from Global Tech',
    avatar: 'https://picsum.photos/seed/user2/100/100',
    lastMessage: 'Sure, I can get you a quote for 10,000 units.',
    time: '2:45 PM',
    unread: 2,
  },
  {
    name: 'John from Innovate',
    avatar: 'https://picsum.photos/seed/user3/100/100',
    lastMessage: 'Sounds good, let\'s proceed with the order.',
    time: '1:30 PM',
  },
  {
    name: 'Li from Advanced Materials',
    avatar: 'https://picsum.photos/seed/user4/100/100',
    lastMessage: 'The shipment is scheduled for tomorrow.',
    time: 'Yesterday',
  },
];

export default function MessagesPage() {
  return (
    <div className="h-[calc(100vh-8rem)] rounded-lg border grid md:grid-cols-[300px_1fr]">
      <div className="flex flex-col border-r">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold">Messages</h2>
        </div>
        <ScrollArea className="flex-1">
          {conversations.map((convo) => (
            <div
              key={convo.name}
              className="flex items-center gap-4 p-4 hover:bg-secondary/50 cursor-pointer"
            >
              <Avatar>
                <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint="person face" />
                <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold truncate">{convo.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {convo.lastMessage}
                </p>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                <p>{convo.time}</p>
                {convo.unread && (
                  <span className="mt-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-primary rounded-full">
                    {convo.unread}
                  </span>
                )}
              </div>
            </div>
          ))}
        </ScrollArea>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-4 p-4 border-b">
          <Avatar>
            <AvatarImage src={conversations[0].avatar} alt={conversations[0].name} data-ai-hint="person face" />
            <AvatarFallback>{conversations[0].name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="font-semibold">{conversations[0].name}</p>
        </div>
        <ScrollArea className="flex-1 p-6">
          <div className="flex flex-col gap-4">
            {/* Mock messages */}
            <div className="flex items-end gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={conversations[0].avatar} alt={conversations[0].name} data-ai-hint="person face" />
                <AvatarFallback>{conversations[0].name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="max-w-xs p-3 bg-secondary rounded-lg rounded-bl-none">
                <p className="text-sm">
                  Sure, I can get you a quote for 10,000 units.
                </p>
              </div>
            </div>
            <div className="flex items-end gap-2 justify-end">
              <div className="max-w-xs p-3 bg-primary text-primary-foreground rounded-lg rounded-br-none">
                <p className="text-sm">
                  Great, please include shipping costs to our main warehouse.
                </p>
              </div>
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://picsum.photos/seed/user1/100/100" alt="Admin" data-ai-hint="person face" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </ScrollArea>
        <Separator />
        <div className="p-4">
          <div className="relative">
            <Input placeholder="Type your message..." className="pr-20" />
            <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button size="icon" className="h-8 w-8">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

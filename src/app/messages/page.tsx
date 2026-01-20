import Image from "next/image";
import { conversations, users } from "@/lib/data";
import { UserAvatar } from "@/components/user-avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Search } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const currentUser = users[0];
  const selectedConversation = conversations[0];

  return (
    <div className="h-[calc(100vh-5rem)]">
      <div className="grid h-full grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        {/* Conversation List */}
        <div className="flex flex-col border-r">
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages" className="pl-9" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-1 p-2">
              {conversations.map((convo) => (
                <Link href="#" key={convo.id}>
                  <div
                    className={cn(
                      "flex items-center gap-3 rounded-md p-3 transition-colors hover:bg-muted",
                      convo.id === selectedConversation.id && "bg-muted"
                    )}
                  >
                    <UserAvatar
                      user={convo.participant}
                      className="h-12 w-12"
                    />
                    <div className="flex-1 overflow-hidden">
                      <p className="font-semibold truncate">
                        {convo.participant.fullName}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {convo.messages[convo.messages.length - 1].text}
                      </p>
                    </div>
                    <time className="text-xs text-muted-foreground self-start">
                      {convo.lastMessageTimestamp}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Message View */}
        <div className="md:col-span-2 lg:col-span-3 flex flex-col">
          <CardHeader className="flex flex-row items-center border-b">
            <UserAvatar
              user={selectedConversation.participant}
              className="h-10 w-10"
            />
            <div className="ml-3">
              <p className="font-bold">
                {selectedConversation.participant.fullName}
              </p>
              <p className="text-sm text-muted-foreground">
                @{selectedConversation.participant.username}
              </p>
            </div>
          </CardHeader>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-end gap-2",
                    message.sender.id === currentUser.id && "justify-end"
                  )}
                >
                  {message.sender.id !== currentUser.id && (
                    <UserAvatar
                      user={selectedConversation.participant}
                      className="h-8 w-8"
                    />
                  )}
                  <div
                    className={cn(
                      "max-w-xs rounded-lg p-3 md:max-w-md",
                      message.sender.id === currentUser.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <p>{message.text}</p>
                    <time className="text-xs opacity-70 mt-1 block">
                      {message.timestamp}
                    </time>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <CardFooter className="p-4 border-t">
            <div className="relative w-full">
              <Input placeholder="Type a message..." className="pr-12 h-12" />
              <Button
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/80"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </CardFooter>
        </div>
      </div>
    </div>
  );
}

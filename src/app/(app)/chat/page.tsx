'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Bot, ArrowUp, User as UserIcon, Plus, MessageSquare } from 'lucide-react';
import { aiChatAssistant } from '@/ai/flows/ai-chat-assistant';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Conversation {
    id: string;
    title: string;
    messages: Message[];
}

const initialConversation: Conversation = {
    id: `chat-${Date.now()}`,
    title: 'New Chat',
    messages: [
        {
            role: 'assistant',
            content: "Hello! I'm NexZen, your AI assistant. How can I help you today?",
        },
    ]
}

export default function ChatPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [conversations, setConversations] = useState<Conversation[]>([initialConversation]);
  const [activeConversationId, setActiveConversationId] = useState<string>(initialConversation.id);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const userInitial = user?.email.charAt(0).toUpperCase() || 'U';

  const activeConversation = conversations.find(c => c.id === activeConversationId) || initialConversation;

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation.messages]);
  
  const handleNewChat = () => {
    const newConversation: Conversation = {
        id: `chat-${Date.now()}`,
        title: 'New Chat',
        messages: [
            {
                role: 'assistant',
                content: "Hello! I'm NexZen, your AI assistant. How can I help you today?",
            },
        ]
    };
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  }

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    const currentInput = input;
    
    const updatedConversations = conversations.map(c => {
        if(c.id === activeConversationId) {
            const isNewChat = c.messages.length <= 1;
            return {
                ...c,
                title: isNewChat ? currentInput.substring(0, 30) + '...' : c.title,
                messages: [...c.messages, userMessage],
            }
        }
        return c;
    });
    setConversations(updatedConversations);

    setInput('');
    setIsLoading(true);

    try {
      const { response } = await aiChatAssistant({ query: currentInput });
      const aiMessage: Message = { role: 'assistant', content: response };
       const finalConversations = updatedConversations.map(c => {
        if(c.id === activeConversationId) {
            return {
                ...c,
                messages: [...c.messages, aiMessage],
            }
        }
        return c;
    });
    setConversations(finalConversations);
    } catch (error) {
      console.error('AI Chat Error:', error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: 'There was a problem with the AI response. Please try again.',
      });
      const errorMessage: Message = { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' };
      const errorConversations = updatedConversations.map(c => {
        if(c.id === activeConversationId) {
            return {
                ...c,
                messages: [...c.messages, errorMessage],
            }
        }
        return c;
    });
    setConversations(errorConversations);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] border rounded-lg">
      <aside className="w-64 border-r flex flex-col">
        <div className="p-2 border-b">
            <Button onClick={handleNewChat} className="w-full justify-start gap-2">
                <Plus className="h-4 w-4" />
                New Chat
            </Button>
        </div>
        <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
                {conversations.map(convo => (
                    <Button 
                        key={convo.id}
                        variant={convo.id === activeConversationId ? 'secondary' : 'ghost'}
                        className="w-full justify-start gap-2 truncate"
                        onClick={() => setActiveConversationId(convo.id)}
                    >
                        <MessageSquare className="h-4 w-4" />
                        <span className="truncate">{convo.title}</span>
                    </Button>
                ))}
            </div>
        </ScrollArea>
      </aside>
      <div className="flex flex-1 flex-col">
          <ScrollArea className="flex-1" ref={scrollAreaRef}>
            <div className="space-y-6 p-4">
              {activeConversation.messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-4',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-md rounded-lg p-3 text-sm',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    )}
                  >
                    {message.content}
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-muted-foreground text-muted">
                        {userInitial}
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-4 justify-start">
                  <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="max-w-md rounded-lg p-3 text-sm bg-secondary space-y-2">
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <div className="border-t p-4">
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                autoComplete="off"
                disabled={isLoading}
                className="rounded-full"
              />
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <ArrowUp className="h-4 w-4" />
              </Button>
            </form>
          </div>
      </div>
    </div>
  );
}

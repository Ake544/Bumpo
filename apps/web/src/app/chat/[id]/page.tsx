'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

import { api } from '@/lib/api';

interface Message {
  id: string;
  sender_id: string;
  kind: string;
  body: string | null;
  client_msg_id: string | null;
  reply_to: string | null;
  pinned: boolean;
  created_at: string | null;
}

export default function ChatPage({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const conversationId = (searchParams.id as string) || '';
  const [messages, setMessages] = useState<Message[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [body, setBody] = useState('');
  const [clientMsgId] = useState(() => crypto.randomUUID());
  const wsRef = useRef<WebSocket | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [myId, setMyId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('bumpo_token');
    if (!token) return;
    try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
    setMyId(String(payload.sub));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!conversationId || !myId) return;
    const ws = new WebSocket(`ws://localhost:8001/ws/conversations/${conversationId}`);
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({ token: localStorage.getItem('bumpo_token') }));
    };
    ws.onmessage = (evt) => {
      try {
        const data = JSON.parse(evt.data);
        if (data.type === 'chat.message') {
          setMessages((prev) => [data, ...prev]);
        }
      } catch {
        // ignore
      }
    };
    return () => ws.close();
  }, [conversationId, myId]);

  const loadMore = useCallback(async () => {
    if (!conversationId) return;
    const res = await api.getMessages(conversationId, { limit: 20, cursor: nextCursor ?? undefined });
    const data = res.data as any;
    setMessages((prev) => [...prev, ...data.messages]);
    setNextCursor(data.next_cursor);
    setHasMore(data.has_more);
  }, [conversationId, nextCursor]);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || !conversationId || !wsRef.current) return;
    const id = crypto.randomUUID();
    wsRef.current.send(
      JSON.stringify({
        kind: 'text',
        body,
        client_msg_id: id,
        reply_to: null,
      })
    );
    setBody('');
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <div aria-hidden="true" className="h-16 shrink-0" />
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-line bg-white h-16 flex items-center justify-between px-4">
        <a href="/feed" className="text-sm text-muted hover:text-brand-blue">
          ← Back to feed
        </a>
        <div className="text-sm font-semibold text-ink">Conversation</div>
        <div className="w-8" />
      </nav>
      <div className="flex-1 overflow-y-auto p-4" ref={scrollRef}>
        {messages.length === 0 && <div className="text-muted text-center mt-20">No messages yet.</div>}
        {messages.map((m) => (
          <div key={m.id} className={`mb-3 max-w-[80%] ${m.sender_id === myId ? 'ml-auto text-right' : 'mr-auto'}`}>
            <div className={`inline-block rounded-lg px-3 py-2 ${
              m.sender_id === myId ? 'bg-brand-blue text-white' : 'bg-white border border-line text-ink'
            }`}>
              {m.body}
            </div>
            <div className="text-[10px] text-muted mt-1">
              {new Date(m.created_at || '').toLocaleTimeString()}
            </div>
          </div>
        ))}
        {hasMore && (
          <button onClick={loadMore} className="mx-auto my-4 text-sm text-brand-blue hover:underline">
            Load more
          </button>
        )}
      </div>
      <form onSubmit={send} className="border-t border-line bg-white p-3">
        <div className="flex gap-2">
          <input
            className="flex-1 border border-line rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Type a message…"
            disabled={!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN}
          />
          <button
            type="submit"
            className="px-4 py-2 bg-brand-blue text-white rounded-full hover:bg-brand-blue-dark disabled:opacity-50"
            disabled={!body.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN}
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

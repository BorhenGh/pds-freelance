/**
 * DEMO ONLY: replaces StompService so the chat works in the browser without a WebSocket server
 * (and never tries to reach ws://localhost on the visitor's machine). Messages are kept in localStorage.
 */
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

const KEY = 'pds.demo-chat.v1';
type Msg = { id: number; chatId?: string; sender: { id: number }; recipient: { id: number }; content: string; dateSent: string };

@Injectable()
export class DemoStompService {
  private chats: Record<string, Msg[]> = this.load();
  private subjects = new Map<string, BehaviorSubject<Msg[]>>();

  initAndConnect(): void { /* nothing to connect to in the demo */ }
  connected(): boolean { return true; }

  publish(destination: string, body: string): void {
    if (destination !== '/app/send/message') return;
    const m = JSON.parse(body) as Msg;
    const key = this.key(m.sender.id, m.recipient.id);
    const list = (this.chats[key] = this.chats[key] ?? []);
    list.push({ ...m, id: Date.now(), dateSent: m.dateSent ?? new Date().toISOString() });
    this.save();
    this.subject(key).next([...list]);
  }

  subscribe(destination: string): Observable<{ body: string }> {
    const [, a, b] = destination.match(/\/app\/chat\/(\d+)\/(\d+)/) ?? [];
    const key = this.key(+a, +b);
    return this.subject(key).pipe(map((list) => ({ body: JSON.stringify(list) })));
  }

  private key(a: number, b: number): string { return [a, b].sort((x, y) => x - y).join('_'); }
  private subject(key: string): BehaviorSubject<Msg[]> {
    if (!this.subjects.has(key)) this.subjects.set(key, new BehaviorSubject<Msg[]>([...(this.chats[key] ?? [])]));
    return this.subjects.get(key)!;
  }
  private load(): Record<string, Msg[]> {
    try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch { /* ignore */ }
    const d = '2026-12-09T10:00:00.000Z';
    return {
      '1_2': [
        { id: 1, chatId: 'chat_1_2', sender: { id: 2 }, recipient: { id: 1 }, content: 'Bonjour, votre profil nous intéresse pour le projet de réservation.', dateSent: d },
        { id: 2, chatId: 'chat_1_2', sender: { id: 1 }, recipient: { id: 2 }, content: 'Bonjour ! Avec plaisir, je suis disponible pour en parler.', dateSent: d },
      ],
    };
  }
  private save(): void { try { localStorage.setItem(KEY, JSON.stringify(this.chats)); } catch { /* ignore */ } }
}

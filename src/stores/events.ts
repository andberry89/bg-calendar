import { defineStore } from 'pinia';
import { type Unsubscribe } from 'firebase/firestore';
import { subscribeToEvents as subscribeToEventsData } from '@/features/calendar/services/calendar-data';
import {
  addEvent as addEventMutation,
  deleteEvent as deleteEventMutation,
  updateEvent as updateEventMutation
} from '@/services';
import type { CalendarEvent, MutationResult, NewCalendarEvent } from '@/types/calendar';

interface EventsState {
  events: CalendarEvent[];
}

let unsubscribeEvents: Unsubscribe | null = null;
let initialEventsSnapshot: Promise<void> | null = null;

export const useEventsStore = defineStore('events', {
  state: (): EventsState => ({
    events: []
  }),

  actions: {
    subscribeToEvents(): Promise<void> {
      if (initialEventsSnapshot) {
        return initialEventsSnapshot;
      }

      let resolveInitialSnapshot: () => void = () => undefined;
      let rejectInitialSnapshot: (error: Error) => void = () => undefined;
      let hasReceivedInitialSnapshot = false;

      initialEventsSnapshot = new Promise<void>((resolve, reject) => {
        resolveInitialSnapshot = resolve;
        rejectInitialSnapshot = reject;
      });

      unsubscribeEvents = subscribeToEventsData(
        (events) => {
          this.events = events;

          if (!hasReceivedInitialSnapshot) {
            hasReceivedInitialSnapshot = true;
            resolveInitialSnapshot();
          }
        },
        (error) => {
          console.error('Error listening for calendar events.', error);
          unsubscribeEvents = null;
          initialEventsSnapshot = null;

          if (!hasReceivedInitialSnapshot) {
            rejectInitialSnapshot(error);
          }
        }
      );

      return initialEventsSnapshot;
    },

    stopEventsSubscription(): void {
      unsubscribeEvents?.();
      unsubscribeEvents = null;
      initialEventsSnapshot = null;
    },

    async addEvent(event: NewCalendarEvent): Promise<MutationResult> {
      return addEventMutation(event);
    },

    async updateEvent(id: string, event: NewCalendarEvent): Promise<MutationResult> {
      return updateEventMutation(id, event);
    },

    async deleteEvent(id: string): Promise<MutationResult> {
      return deleteEventMutation(id);
    }
  }
});

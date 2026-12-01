import { defineStore } from 'pinia';
import { fetchStaff as fetchStaffData } from '@/features/calendar/services/calendar-data';
import {
  addStaff as addStaffMutation,
  deleteStaff as deleteStaffMutation,
  saveStaffBirthday
} from '@/services';
import { getPersonColorKeyByIndex, type PersonColorKey } from '@/features/calendar/utils';
import type { MutationResult, NewStaffInput, Staff } from '@/types/calendar';

interface StaffState {
  staff: Staff[];
}

export const useStaffStore = defineStore('staff', {
  state: (): StaffState => ({
    staff: []
  }),

  getters: {
    staffColorKeyById(state): Record<string, PersonColorKey> {
      // Sort by ID first so staff keep the same color assignment across reloads.
      const sortedStaff = [...state.staff].sort((left, right) => left.id.localeCompare(right.id));

      return Object.fromEntries(
        sortedStaff.map((member, index) => [member.id, getPersonColorKeyByIndex(index)])
      );
    }
  },

  actions: {
    // Re-fetch staff to keep the store in sync after a successful change.
    async fetchStaff(): Promise<void> {
      this.staff = await fetchStaffData();
    },

    async addStaff(person: NewStaffInput): Promise<MutationResult> {
      const result = await addStaffMutation(person);

      if (result.success) {
        await this.fetchStaff();
      }

      return result;
    },

    async updateBirthday(id: string, birthday: string): Promise<void> {
      await saveStaffBirthday(id, birthday);
      await this.fetchStaff();
    },

    async deleteStaff(id: string): Promise<MutationResult> {
      const result = await deleteStaffMutation(id);

      if (result.success) {
        await this.fetchStaff();
      }

      return result;
    }
  }
});

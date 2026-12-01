import { computed, type ComputedRef, type Ref } from 'vue';
import type { AssignedCalendarEvent, CalendarEvent as CalendarEventType } from '@/types/calendar';
import type {
  CalendarWeekCell,
  CalendarWeekSegmentState,
  CalendarWeekSpanningSegment
} from '@/types/calendar-layout';

type UseCalendarWeekSpansParams = {
  weeks: ComputedRef<CalendarWeekCell[][]>;
  weekEvents: ComputedRef<AssignedCalendarEvent[][][]>;
  orderedWeekEvents: ComputedRef<AssignedCalendarEvent[][][]>;
  weekRegularEventPlacements: ComputedRef<
    {
      event: AssignedCalendarEvent;
      laneIndex: number;
      startDayIndex: number;
      endDayIndex: number;
    }[][]
  >;
  weekRegularEventLanePlan: ComputedRef<
    {
      laneIndexByKey: Map<string, { startRow: number; spanRows: number }>;
      totalRows: number;
    }[]
  >;
  viewportWidth: Ref<number>;
  getEventKey: (event: CalendarEventType) => string;
};

function getWeekSegmentState(startsInView: boolean, endsInView: boolean): CalendarWeekSegmentState {
  if (startsInView && endsInView) {
    return 'single';
  }

  if (startsInView) {
    return 'start';
  }

  if (endsInView) {
    return 'end';
  }

  return 'middle';
}

export function useCalendarWeekSpans({
  weeks,
  weekEvents,
  orderedWeekEvents,
  weekRegularEventPlacements,
  weekRegularEventLanePlan,
  viewportWidth,
  getEventKey
}: UseCalendarWeekSpansParams) {
  // Marks spans that begin on a current-month day with a full-closure holiday.
  function isFullCloseStart(weekIdx: number, dayIdx: number): boolean {
    return (
      weeks.value[weekIdx][dayIdx]?.month === 'current' &&
      orderedWeekEvents.value[weekIdx][dayIdx]?.some(
        (event) => event.type === 'Holiday' && event.closed === 'full'
      ) === true
    );
  }

  // Limits how many spanning-event rows are shown before overflow is hidden behind the more button.
  const maxVisibleWeekSpanRows = computed((): number => {
    return viewportWidth.value <= 640 ? 2 : 3;
  });

  // Builds the visible multi-day segments for each week using only current-month cells.
  const weekSpanningSegments = computed((): CalendarWeekSpanningSegment[][] => {
    return weeks.value.map((week, weekIdx) => {
      const lanePlan = weekRegularEventLanePlan.value[weekIdx];
      const segments: CalendarWeekSpanningSegment[] = [];

      weekRegularEventPlacements.value[weekIdx].forEach((placement) => {
        const event = placement.event;
        if (!event.display?.isMultiDay) {
          return;
        }

        const lane = lanePlan.laneIndexByKey.get(getEventKey(event));

        if (!lane || lane.startRow >= maxVisibleWeekSpanRows.value) {
          return;
        }

        const visibleDayIndices = week.reduce<number[]>((indices, cell, dayIdx) => {
          if (cell.month !== 'current') {
            return indices;
          }

          const hasEvent = weekEvents.value[weekIdx][dayIdx].some(
            (dayEvent) => getEventKey(dayEvent) === getEventKey(event)
          );

          if (hasEvent) {
            indices.push(dayIdx);
          }

          return indices;
        }, []);

        if (!visibleDayIndices.length) {
          return;
        }

        const startDayIndex = visibleDayIndices[0];
        const endDayIndex = visibleDayIndices[visibleDayIndices.length - 1];

        const startBoundaryEvent = weekEvents.value[weekIdx][startDayIndex].find(
          (dayEvent) => getEventKey(dayEvent) === getEventKey(event)
        );
        const endBoundaryEvent = weekEvents.value[weekIdx][endDayIndex].find(
          (dayEvent) => getEventKey(dayEvent) === getEventKey(event)
        );

        if (!startBoundaryEvent || !endBoundaryEvent) {
          return;
        }

        segments.push({
          event: startBoundaryEvent,
          laneIndex: lane.startRow,
          startDayIndex,
          endDayIndex,
          state: getWeekSegmentState(
            startBoundaryEvent.display.startsToday,
            endBoundaryEvent.display.endsToday
          ),
          isFullCloseStart: isFullCloseStart(weekIdx, startDayIndex)
        });
      });

      return segments;
    });
  });

  // Counts multi-day events that exist in the week but fall below the visible row limit.
  const hiddenWeekSpanningEventCounts = computed((): number[][] => {
    return weeks.value.map((week, weekIdx) => {
      const hiddenCounts = Array.from({ length: week.length }, () => 0);
      const lanePlan = weekRegularEventLanePlan.value[weekIdx];

      weekRegularEventPlacements.value[weekIdx].forEach((placement) => {
        const event = placement.event;
        if (!event.display?.isMultiDay) {
          return;
        }

        const lane = lanePlan.laneIndexByKey.get(getEventKey(event));

        if (!lane || lane.startRow < maxVisibleWeekSpanRows.value) {
          return;
        }

        week.forEach((cell, dayIdx) => {
          if (cell.month !== 'current') {
            return;
          }

          const hasEvent = weekEvents.value[weekIdx][dayIdx].some(
            (dayEvent) => getEventKey(dayEvent) === getEventKey(event)
          );

          if (hasEvent) {
            hiddenCounts[dayIdx] += 1;
          }
        });
      });

      return hiddenCounts;
    });
  });

  function getWeekSpanningSegmentClasses(
    segment: CalendarWeekSpanningSegment
  ): Record<string, boolean> {
    return {
      'calendar-week-span--full-close-start': segment.isFullCloseStart
    };
  }

  function getWeekSpanningSegmentStyle(segment: CalendarWeekSpanningSegment): {
    gridColumn: string;
    gridRow: string;
  } {
    return {
      gridColumn: `${segment.startDayIndex + 1} / ${segment.endDayIndex + 2}`,
      gridRow: `${segment.laneIndex + 1} / span 1`
    };
  }

  return {
    hiddenWeekSpanningEventCounts,
    maxVisibleWeekSpanRows,
    weekSpanningSegments,
    getWeekSpanningSegmentClasses,
    getWeekSpanningSegmentStyle
  };
}

# Backlog

## Active (Ready / In Progress)

- [ ] (none)

---

## Planned (Not Started)

- [ ] (none)

---

## Icebox (Future Ideas)

- [ ] (none)

---

## Completed

- [x] CAL-013 Utils barrel exports
  - PR: refactor(utils): add calendar utils barrel exports and standardize imports

- [x] CAL-014 Codebase audit and refactor plan
  - PR: (audit only, no code changes)

- [x] CAL-015 Component responsibility audit
  - PR: refactor(calendar): audit large calendar files and extract shared display logic

- [x] CAL-017 Types robustness audit
  - PR: refactor(types): audit calendar type system and define follow-up tasks

- [x] **CAL-017A — Lane slot type tightening**
  - PR: refactor(types): tighten calendar event lane slot typing

- [x] **CAL-017B — Draft vs saved event boundary**
  - PR: refactor(events): remove derived class from draft event state

- [x] **CAL-017C — Event identity audit**
  - PR: refactor(events): rely on event id for calendar event identity

- [x] **CAL-017D — Date typing audit**
  - PR: refactor(types): clarify calendar event date string contract

- [x] **CAL-017E — Local state/type cleanup**
  - PR: refactor(events): remove non-null assertion in CalendarDay modal

- [x] CAL-018 Code comments and documentation pass
  - PR:refactor(calendar): add high-signal comments across calendar components

- [x] CAL-019 File and folder organization review
  - PR:refactor(calendar): reorganize calendar feature structure and utils

- [x] CAL-020 README documentation

- [x] CAL-021 Improve disabled form section visibility
  - PR: feat(events): improve event form field visibility by type

- [x] CAL-022 Indicate multi-staff membership on spanning calendar events
  - PR: feat(events): add multi-staff indicator to event pills

- [x] CAL-023 Annual staff birthdays
  - type: feature
  - priority: P2
  - notes: Generate birthdays from staff profiles beginning in 2027. Holidays and office closures are entered manually.
  - details: [CAL-023](cal-023.md)

- [x] CAL-024 Revisit event form field rules alignment
  - PR: refactor(events): align event form field visibility with event type config

- [x] CAL-025 Audit click-outside directive usage
  - PR: refactor(directives): remove unused click-outside directive

- [x] CAL-026 Calendar type organization review
  - PR: refactor(types): extract shared calendar layout and draft types

- [x] CAL-027 Remove legacy StaffList component
  - PR: refactor(calendar): remove unused StaffList component

- [x] CAL-028 Unify event type source of truth
  - PR: refactor(events): use shared event type list across app

- [x] CAL-029 Consolidate duplicated event modal patterns
  - PR: refactor(modals): align event modal patterns

- [x] CAL-030 Centralize event display formatting helpers
  - PR: refactor(events): use shared date formatting in event details

- [x] CAL-031 Standardize staff identity presentation
  - PR: refactor(identity): standardize staff identity presentation across calendar

- [x] CAL-032 Clean up unstable Vue keys
  - PR: refactor(calendar): clean up remaining unstable Vue keys

- [x] CAL-033 Consolidate event display mapping
  - PR: refactor(events): consolidate shared event display mapping across calendar surfaces

- [x] CAL-034 Keep open calendars in sync when events change
  - type: feature
  - notes:
    - Update calendars for all users who currently have the calendar open when an event is added, modified, or deleted

- [x] CAL-035 Fix rendering for long events
  - type: bug
  - notes:
    - Correct the shape and appearance of events that span a long period

- [x] CAL-036 Improve overlapping event tracks
  - type: improvement
  - notes:
    - Address track assignment and display for overlapping events

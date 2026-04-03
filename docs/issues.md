# PRD to Issues

Parent PRD: [`docs/prd.md`](/home/jd/aidi2001-4/docs/prd.md)

## Proposed Vertical Slices

1. **Title**: Render a usable calculator shell
   **Type**: AFK
   **Blocked by**: None
   **User stories covered**: 1, 5, 6, 12

2. **Title**: Add digit and decimal entry through the engine
   **Type**: AFK
   **Blocked by**: Slice 1
   **User stories covered**: 1, 3, 5

3. **Title**: Add operator and equals flow through the engine
   **Type**: AFK
   **Blocked by**: Slice 2
   **User stories covered**: 2, 4, 6, 11

4. **Title**: Add clear, delete, and divide-by-zero handling
   **Type**: AFK
   **Blocked by**: Slice 3
   **User stories covered**: 7, 8, 10, 11

5. **Title**: Connect keyboard controls to the same engine boundary
   **Type**: AFK
   **Blocked by**: Slice 4
   **User stories covered**: 9, 11

6. **Title**: Refine module boundaries and document the architecture choice
   **Type**: AFK
   **Blocked by**: Slice 5
   **User stories covered**: 11, 12

## Granularity Decision

The slices are intentionally thin and demoable:

- Slice 1 proves the browser shell and rendering path.
- Slices 2 through 5 each add one end-to-end behavior seam.
- Slice 6 captures the architectural improvement pass after working code exists.

Because the repo is local-only, these slices are recorded here instead of being created as GitHub issues.

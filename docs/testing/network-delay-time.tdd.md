# Network Delay Time visualisation — TDD evidence

Source plan: derived from the request to add the existing Dijkstra heap trace to this library.

## User journey

As a learner, I can open Network Delay Time from the visualisation library and follow its standalone Dijkstra trace.

## Evidence

| Guarantee | Test or check | Result |
| --- | --- | --- |
| The catalogue lists and filters Network Delay Time as a graph visualisation. | `npm test -- --run src/catalog.test.ts` | PASS (6 tests) |
| Its clean route resolves to the standalone embed source. | `npm test -- --run src/catalog.test.ts` | PASS (6 tests) |
| The TypeScript app builds with the new catalogue entry. | `npm run build` | PASS |

RED evidence: the focused catalogue test initially failed because the Network Delay Time entry and route did not exist. GREEN evidence: the same focused test passed after adding the catalogue entry and standalone export.

The exported trace is a static interactive document; its step states are validated by the existing rendered source containing the Dijkstra heap trace. No browser E2E test is configured in this project.

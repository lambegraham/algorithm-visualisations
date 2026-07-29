# Visualisation context — TDD evidence

Source plan: derived from the request to make each visualisation show its LeetCode source, a clear example input/output, and the relevant working data structure.

## User journey

As a learner, I can immediately see the exact problem example, expected result, and the state representation used by a visualisation before stepping through it.

## Evidence

| Guarantee | Test or check | Result |
| --- | --- | --- |
| Every catalogue item has its direct LeetCode URL. | `npm test` (`src/catalog.test.ts`) | PASS |
| Each static trace contains a source link, example input/output, and its relevant structure label. | `npm test` (`src/embed-content.test.ts`) | PASS |
| The React site and static public embeds build for production. | `npm run build` | PASS |
| The Zigzag and Number of Provinces pages visibly render the new context alongside the deque or DFS stack/matrix. | Local browser verification | PASS |

RED evidence: the new catalogue and embedded-context tests initially failed because the required URLs and problem-context blocks did not exist. GREEN evidence: after adding the metadata and static context panels, `npm test` passed with 10 tests.

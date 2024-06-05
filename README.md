# KYC risk scoring with a rules file

Keep your onboarding risk rules in data, get a score and the reasons behind it, and change the rules without touching code.

Risk scoring in onboarding usually starts as a pile of if statements, and the first question from compliance is why a particular applicant was flagged. Rules as data fix that: every rule has an id, a condition, points and a reason, and the result lists exactly which ones fired.

## Quick start

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd customer-risk-score-js
npm test
```

## Example

```js
import { scoreApplicant } from "./src/index.js";

const result = scoreApplicant(
  {
    "liveness_score": 0.42,
    "document": {
      "expired": false,
      "suspect": true
    },
    "country": "XX",
    "age": 19
  },
  [
    {
      "id": "low_liveness",
      "field": "liveness_score",
      "op": "lt",
      "value": 0.5,
      "points": 40,
      "reason": "liveness score below 0.5"
    },
    {
      "id": "doc_suspect",
      "field": "document.suspect",
      "op": "eq",
      "value": true,
      "points": 30,
      "reason": "document flagged by forensic check"
    },
    {
      "id": "young",
      "field": "age",
      "op": "lt",
      "value": 18,
      "points": 15,
      "reason": "under 18"
    }
  ],
);
console.log(result);
```

Result:

```json
{
  "score": 70,
  "level": "high",
  "triggered": [
    {
      "id": "low_liveness",
      "points": 40,
      "reason": "liveness score below 0.5"
    },
    {
      "id": "doc_suspect",
      "points": 30,
      "reason": "document flagged by forensic check"
    }
  ]
}
```

Or from the command line:

```bash
node bin/cli.js '{"liveness_score":0.42,"document":{"expired":false,"suspect":true},"country":"XX","age":19}' '[{"id":"low_liveness","field":"liveness_score","op":"lt","value":0.5,"points":40,"reason":"liveness score below 0.5"},{"id":"doc_suspect","field":"document.suspect","op":"eq","value":true,"points":30,"reason":"document flagged by forensic check"},{"id":"young","field":"age","op":"lt","value":18,"points":15,"reason":"under 18"}]'
```

## What it does

- A rule names a field (dotted paths such as `document.expired` work), an operator, a value, the points to add and a human-readable reason.
- Operators: eq, ne, gt, gte, lt, lte, in, not_in, contains, exists, missing. A missing field only triggers `missing`, so incomplete data never fires a comparison by accident.
- Points can be negative, which makes it easy to lower the risk for a strong signal such as a passed liveness check.
- The total is mapped to a level through bands (low up to 29, medium up to 59 and high above, unless you pass your own).

## Known limits

- The example rules and the numbers in them are illustrations. Calibrate them on your own data and with your compliance team.
- A score is a triage aid. Decisions about people need a process around them, and a human review path.

## Running the tests

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## Beyond this repo

The signals that feed rules like these (liveness score, face match score, document checks) come from SDKs: FaceOnLive provides liveness detection, face recognition and ID document recognition.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).

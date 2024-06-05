import { scoreApplicant } from "../src/index.js";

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

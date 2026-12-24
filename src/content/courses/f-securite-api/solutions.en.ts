import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "f-securite-api",
  "practice": {
    "matrice": {
      "blocks": [
        {
          "t": "p",
          "text": "The customer acts on their own bookings, the agent on those of their hotel, the administrator under a traced procedure. Permanent deletion is not offered to the customer, who cancels."
        },
        {
          "t": "p",
          "text": "A customer may change dates or guest count within the sales rules, never the price, payment status or owner."
        },
        {
          "t": "p",
          "text": "Tests: customer A on B’s booking, hotel 1 agent on hotel 2, customer sending `\"price\": 1`. All must fail and leave a trace."
        }
      ]
    },
    "journal": {
      "blocks": [
        {
          "t": "p",
          "text": "Group by identity, then compare the caller’s organisation with the owner of each object served with status 200."
        },
        {
          "t": "p",
          "text": "404 responses are not leaks; 200 responses on another owner are. Containment revokes the token, the fix adds the owner filter."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "This is abuse of a sensitive business flow: each request is valid, but together they subvert the intent."
        },
        {
          "t": "p",
          "text": "One voucher per verified customer, minimum account age, limit per payment method or delivery address. Measure the number of legitimate customers blocked and the complaints, then adjust."
        }
      ]
    }
  }
};

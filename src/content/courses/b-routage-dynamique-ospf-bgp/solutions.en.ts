import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-routage-dynamique-ospf-bgp",
  "practice": {
    "adjacence": {
      "blocks": [
        {
          "t": "p",
          "text": "Hellos are exchanged both ways and neighbour parameters match: the problem lies in the database exchange."
        },
        {
          "t": "p",
          "text": "The MTU difference is the likely cause: align both interfaces on the link’s correct value, after checking intermediate equipment. Ignoring the MTU check would hide the defect."
        },
        {
          "t": "p",
          "text": "Confirm with the Full state, the presence of the expected routes and an end-to-end test with a large packet."
        }
      ]
    },
    "fuite": {
      "blocks": [
        {
          "t": "p",
          "text": "It will re-advertise to each provider the routes learned from the other and offer itself as transit between them."
        },
        {
          "t": "p",
          "text": "The outbound policy must allow only 203.0.113.0/24 to each neighbour, with implicit denial of the rest."
        },
        {
          "t": "p",
          "text": "Safeguards: a maximum inbound prefix limit, an explicit inbound policy, and external monitoring of announcements."
        }
      ]
    },
    "cas-changement-routage": {
      "blocks": [
        {
          "t": "list",
          "items": [
            "Local preference acts on your outbound traffic; check it in the BGP table then with witness destinations.",
            "Rollback is triggered by a threshold set in advance, not by a feeling."
          ]
        }
      ]
    }
  }
};

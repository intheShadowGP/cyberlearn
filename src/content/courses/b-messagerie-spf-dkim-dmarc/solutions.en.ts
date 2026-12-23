import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "b-messagerie-spf-dkim-dmarc",
  "practice": {
    "enregistrements": {
      "blocks": [
        {
          "t": "p",
          "text": "Two records give a permanent error: SPF cannot pass."
        },
        {
          "t": "p",
          "text": "`v=spf1 ip4:192.0.2.10 include:_spf.provider.example -all`"
        },
        {
          "t": "p",
          "text": "`v=DMARC1; p=none; rua=mailto:dmarc@exemple.com` under `_dmarc.exemple.com`, then tighten after reading reports."
        }
      ]
    },
    "entetes": {
      "blocks": [
        {
          "t": "p",
          "text": "A positive result for a third-party domain does not validate the displayed address: alignment is the decisive point."
        },
        {
          "t": "p",
          "text": "Actions cover blocking, finding other recipients and checking replies that were sent."
        }
      ]
    }
  }
};

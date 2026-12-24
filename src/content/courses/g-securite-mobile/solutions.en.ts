import type { CourseSolutions } from '../../types';

export const solutions: CourseSolutions = {
  "courseId": "g-securite-mobile",
  "practice": {
    "inventaire": {
      "blocks": [
        {
          "t": "p",
          "text": "Receipts stay until sent then are deleted; the position need not be kept; the token is protected by Keystore or Keychain."
        },
        {
          "t": "p",
          "text": "To check: logs, automatic backup, app-switcher screenshots, crash reports."
        }
      ]
    },
    "manifeste": {
      "blocks": [
        {
          "t": "p",
          "text": "An unprotected exported component and clear-text traffic are reachable under few conditions; debug mode and backup expose local data."
        }
      ]
    },
    "cas": {
      "blocks": [
        {
          "t": "p",
          "text": "Revoke and replace the key, examine the provider logs for misuse, inform those responsible. A new release alone is not enough."
        },
        {
          "t": "p",
          "text": "The secret key stays on the server, which calls the provider after authenticating the user and checking the amount. The server rejects versions that are too old, and the researcher is thanked following the disclosure policy."
        }
      ]
    }
  }
};

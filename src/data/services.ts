import type { Status } from '../lib/status';

/**
 * Service pages. Training for teams was not described as a separate service on
 * the original site beyond "הדרכת צוותים ומשפחות"; its page stays pending until
 * the clinician confirms what is offered.
 */
export const trainingStatus: Status = 'pending-review';

export const services = [
  { href: '/services/swallowing-assessment/', title: 'הערכת בליעה קלינית', text: 'מה בודקים, איך נראה המפגש ומה מקבלים בסופו.' },
  { href: '/services/home-assessment/', title: 'הערכת בליעה בבית', text: 'ביקור בסביבה המוכרת, כשהמצב הרפואי מאפשר זאת.' },
  { href: '/services/institutional-assessment/', title: 'הערכה במוסדות ובמסגרות', text: 'במחלקה, בבית אבות, בהוסטל או בדיור נתמך, בתיאום עם הצוות.' },
];

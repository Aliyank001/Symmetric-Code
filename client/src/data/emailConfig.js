const env = import.meta.env;

export const primaryEmail = 'contact@symmetriccode.tech';
export const secondaryEmail = 'symmetriccode01@gmail.com';

export const emailConfig = {
  enabled: env.VITE_EMAIL_ENABLED === 'true',
  recipient: env.VITE_RECIPIENT_EMAIL || secondaryEmail,
  turnstileSiteKey: env.VITE_TURNSTILE_SITE_KEY || '',
};

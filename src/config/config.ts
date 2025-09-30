import dotenv from "dotenv";

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || "development",

  server: {
    port: (process.env.PORT as string) || 3000,
  },

  database: {
    uri: process.env.MONGO_URI as string,
  },

  firebase: {
    type: process.env.FIREBASE_ADMIN_TYPE as string,
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID as string,
    privateKeyId: process.env.FIREBASE_ADMIN_PRIVATE_KEY_ID as string,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL as string,
    clientId: process.env.FIREBASE_ADMIN_CLIENT_ID as string,
    authURI: process.env.FIREBASE_ADMIN_AUTH_URI as string,
    tokenURI: process.env.FIREBASE_ADMIN_TOKEN_URI as string,
    authProviderCertURL: process.env
      .FIREBASE_ADMIN_AUTH_PROVIDER_CERT_URL as string,
    clientCertURL: process.env.FIREBASE_ADMIN_CLIENT_CERT_URL as string,
    universeDomain: process.env.FIREBASE_ADMIN_UNIVERSE_DOMAIN as string,
  },
};

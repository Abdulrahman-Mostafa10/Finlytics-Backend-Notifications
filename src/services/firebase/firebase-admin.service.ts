// Libs
import * as admin from "firebase-admin";

// Interfaces
import {IFireBaseConfiguration} from "../../modules/notification/notification-sender.interface";

export class FirebaseAdminService {
  private static app: admin.app.App;

  constructor(private readonly configuration: IFireBaseConfiguration) {}

  init() {
    if (FirebaseAdminService.app) {
      return FirebaseAdminService.app;
    }

    FirebaseAdminService.app = admin.initializeApp({
      credential: admin.credential.cert(
        JSON.parse(
          JSON.stringify({
            type: this.configuration.type,
            project_id: this.configuration.projectId,
            private_key_id: this.configuration.privateKeyId,
            private_key: this.configuration.privateKey.replace(/\\n/g, "\n"),
            client_email: this.configuration.clientEmail,
            client_id: this.configuration.clientId,
            auth_uri: this.configuration.authURI,
            token_uri: this.configuration.tokenURI,
            auth_provider_x509_cert_url: this.configuration.authProviderCertURL,
            client_x509_cert_url: this.configuration.clientCertURL,
            universe_domain: this.configuration.universeDomain,
          })
        )
      ),
    });

    console.log("[FirebaseAdminService] Admin initialized");
    return FirebaseAdminService.app;
  }

  static getMessaging(): admin.messaging.Messaging {
    return this.app.messaging();
  }
}

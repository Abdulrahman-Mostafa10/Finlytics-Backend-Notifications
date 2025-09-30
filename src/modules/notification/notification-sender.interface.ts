export interface IFireBaseConfiguration {
  type: string;
  projectId: string;
  privateKeyId: string;
  privateKey: string;
  clientEmail: string;
  clientId: string;
  authURI: string;
  tokenURI: string;
  authProviderCertURL: string;
  clientCertURL: string;
  universeDomain: string;
}

export interface IFirebasePayLoad {
  token: string;
  notification: {
    body: string;
    title?: string;
  };
  data: {
    offerId: string;
  };
  android?: {
    notification: {
      sound: string;
    };
  };
}

export interface INotificationSender {
  sendToUser(payload: IFirebasePayLoad): Promise<void>;
}

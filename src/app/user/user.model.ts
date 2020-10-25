export class IUser {
  referenceId?: string;
  business?: IBusiness;
  businessSubscriptionExpire?: Date;
  fullName?: string;
  userName?: string;
  email?: string;
  emailVerified?: boolean;
  phoneNumber?: string;
  phoneNumberVerified?: boolean;
  imageUrl?: string;
  businessName?: string;
}

export class IBusiness {
  referenceId?: string;
  name?: string;
  website?: string;
  yearEstablish?: string;
  businessField?: string;
  ownershipType?: string;
  country?: string;
  state?: string;
  city?: string;
  zip?: string;
  address?: string;
  subscriptionExpire?: Date;
}

export interface ProfileModel {
    _id: string;
    name: string;
    email: string;
    role: 'admin' | 'customer';
    phoneNumber: string;
    isBlocked: boolean;
    address: {
        street?: string;
        city?: string;
        state?: string;
        postalCode?: string;
        country?: string;
    }
}
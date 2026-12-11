export interface AddressInterface {
  street: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

export interface UserInterface {
  id: string;
  name: string;
  email: string;
  role: string;
  contactNo: string;
  address: AddressInterface;
}

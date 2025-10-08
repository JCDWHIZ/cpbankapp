// Auth Types
export interface RegisterRequest {
  bvnNumber: number;
  email: string;
  password: string;
  pin: string;
  phoneNumber: number;
  fullName: string;
  dateOfBirth: string;
  address: string;
  stateOfOrgin: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  pin: string;
}

export interface LoginResponse {
  message: string;
  token: string;
}

export interface ForgotPinRequest {
  email: string;
}

export interface SetPinRequest {
  token: string;
  pin: string;
}

export interface ApiResponse {
  message: string;
}

// User Types
export interface User {
  _id: string;
  email: string;
  phoneNumber: number;
  fullName: string;
  dateOfBirth: string;
  address: string;
  gamePoints: number;
  bvnNumber: number;
  tier: number;
  accountBalance?: number;
  __v: number;
}

export interface Beneficiary {
  _id: string;
  phoneNumber: number;
  fullName: string;
  accountBalance: number;
}

export interface AddBeneficiaryRequest {
  beneficiaryAccountNumber: number;
  beneficiaryAccountName: string;
}

export interface BeneficiariesResponse {
  message: string;
  beneficiaries: Beneficiary[];
}

export interface FindUserResponse {
  user: {
    name: string;
    accountNumber: number;
  };
}

export interface FindMeResponse {
  user: User;
}

// Transfer Types
export interface TransferRequest {
  amount: number;
  recipientAccountNumber: number;
  recipientAccountName: string;
}

export interface GetHistory {
  message: string;
  history: History[];
}

export interface History {
  _id: string;
  category: string;
  amount: number;
  transactionId: string;
  status: string;
}

export interface Transaction {
  _id: string;
  amount: number;
  recipientAccountName: string;
  recipientAccountNumber: number;
  status: string;
  senderAccountName: string;
  senderAccountNumber: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface TransferResponse {
  message: string;
  transaction: Transaction;
}

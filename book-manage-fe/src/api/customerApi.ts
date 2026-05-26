import api from './axios';

export interface Customer {
    customerId: number;
    fullName: string;
    email: string;
}

export const getCustomer = (id: number) =>
    api.get<Customer>(`/api/customers/${id}`);

export interface IUser {
    id: number,
    uuid: string,
    name: string,
    email: string,
    password: string,
    profile_picture: string,
    role: string,
    createdAt: string,
    updatedAt: string
}

export interface IProduct {
    id: number;
    uuid: string;
    name: string;
    price: number;
    category: string;
    stock: number;
    profile_picture: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export interface IOrderItem {
    id: number;
    uuid: string;
    quantity: number;
    note: string;
    createdAt: string;
    updatedAt: string;
    product: IProduct | null;
}

export interface IOrder {
    id: number;
    uuid: string;
    customer: string;
    total_price: number;
    payment_method: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    orderItems: IOrderItem[];
}

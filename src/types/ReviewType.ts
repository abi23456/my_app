type ReviwerType ={
    userId: string
    name: string
    email: string
}

export type ReviewType={
    id: number;
    productid: string;
    rating: number;
    comment: string;
    tags: string;
    status: string;
    reviewer: ReviwerType;
    createdAt: number;
}


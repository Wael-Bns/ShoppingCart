export interface CategoryType{
    id: number;
    name: string;
    image: string;
    slug: string;
};

export interface ProductType{
    id: number;
    title: string;
    price: number;
    description: string;
    categoryId: number;
    category: CategoryType;
    images: string[];
    slug: string;
    creationAt: string;
    updatedAt: string;
};

export interface ProductCardProps{
    product: ProductType;
}

export interface ProductsReducerParams{
    products: ProductType[];
    action: object;
}

export interface ProductsProps{
    products: ProductType[];
}

export interface NavBarProps{
    handle: (e:React.MouseEvent<HTMLLIElement,MouseEvent>) => void;
}

export interface CartItemType{
    id: string;
    name: string;
    price: number;
    quantity: number;
}
import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: string;
    inventoryPerVariant: Array<[Material, bigint]>;
    title: string;
    leadTimeLabel: string;
    materialVariants: Array<Material>;
    description: string;
    category: ProductCategory;
    image: string;
    price: bigint;
    personalizationOptions: {
        chainLength: boolean;
        engravingText: boolean;
        birthstone: boolean;
        monogram: boolean;
    };
}
export interface ShippingInfo {
    name: string;
    email: string;
    address: string;
    shippingSpeed: Variant_express_2_3_days_standard_5_7_days_overnight;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface ShopOrder {
    id: string;
    lineItems: Array<LineItem>;
    createdAt: Time;
    shipping: ShippingInfo;
    totalAmount: bigint;
}
export interface LineItem {
    chainLength?: string;
    giftMessage?: string;
    engravingText?: string;
    productId: string;
    fontChoice?: string;
    monogram?: string;
    quantity: bigint;
    caseOption?: string;
    unitPrice: bigint;
    variant: Material;
    giftWrap: boolean;
    birthstoneColor?: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export enum Material {
    gold_fill = "gold_fill",
    rose_gold_plated = "rose_gold_plated",
    sterling_silver = "sterling_silver"
}
export enum ProductCategory {
    ring = "ring",
    necklace = "necklace",
    bracelet = "bracelet"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_express_2_3_days_standard_5_7_days_overnight {
    express_2_3_days = "express_2_3_days",
    standard_5_7_days = "standard_5_7_days",
    overnight = "overnight"
}
export interface backendInterface {
    addProduct(product: Product): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createOrder(order: ShopOrder): Promise<void>;
    deleteProduct(productId: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getOrder(orderId: string): Promise<ShopOrder>;
    getOrders(): Promise<Array<ShopOrder>>;
    getProduct(productId: string): Promise<Product>;
    getProducts(): Promise<Array<Product>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    seedProducts(): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateProduct(product: Product): Promise<void>;
}

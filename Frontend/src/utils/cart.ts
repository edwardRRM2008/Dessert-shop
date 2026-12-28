import type { Product } from '../ProductType'

export interface CartItem extends Product {
  quantity: number
}

export const isProductInCart = (cart: CartItem[], name: string): boolean =>
  cart.some((item) => item.name === name)

export const increaseQuantity = (cart: CartItem[], name: string): CartItem[] =>
  cart.map((item) =>
    item.name === name ? { ...item, quantity: item.quantity + 1 } : item
  )

export const decreaseQuantity = (cart: CartItem[], name: string): CartItem[] =>
  cart
    .map((item) =>
      item.name === name ? { ...item, quantity: item.quantity - 1 } : item
    )
    .filter((item) => item.quantity > 0)

export const addItem = (cart: CartItem[], product: Product): CartItem[] =>
  isProductInCart(cart, product.name)
    ? increaseQuantity(cart, product.name)
    : [...cart, { ...product, quantity: 1 }]

export const getTotalQuantity = (cart: CartItem[]): number =>
  cart.reduce((total, item) => total + item.quantity, 0)
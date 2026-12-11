export type FlowerCategory = 
'Romantic' | "Seasonal" | "Elegant"

export interface Flower {
    id: number
    name: string
    description: string
    category: FlowerCategory
    price: number
    image: string
}

import { Typography } from "@/components/common/typography"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, ArrowRight } from "lucide-react"

const DUMMY_PRODUCTS = [
    {
        id: "1",
        name: "Premium Wireless Headphones",
        price: "$299.00",
        category: "Electronics",
    },
    {
        id: "2",
        name: "Minimalist Smartwatch Series 7",
        price: "$399.00",
        category: "Wearables",
    },
    {
        id: "3",
        name: "Ergonomic Office Chair",
        price: "$199.00",
        category: "Furniture",
    },
    {
        id: "4",
        name: "Ultra-Thin 4K Monitor",
        price: "$499.00",
        category: "Electronics",
    },
]

export function FeaturedProductsSection() {
    return (
        <section className="w-full py-16 md:py-24 bg-background" id="store">
            <div className="container px-4 md:px-8 mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                    <div className="space-y-2 text-center md:text-left">
                        <Typography variant="h2" className="text-3xl font-bold tracking-tight sm:text-4xl border-none">
                            Featured Products
                        </Typography>
                        <Typography variant="muted" className="text-lg max-w-2xl">
                            Explore top-tier items from our verified global sellers. Use your wallet balance to shop instantly.
                        </Typography>
                    </div>
                    
                    <Button variant="outline" className="hidden md:flex gap-2">
                        View All Products <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {DUMMY_PRODUCTS.map((product) => (
                        <Card key={product.id} className="group overflow-hidden border-border/50 bg-card hover:shadow-lg transition-all duration-300">
                            {/* Placeholder for Product Image */}
                            <div className="w-full aspect-square bg-muted/30 relative flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-muted/50 group-hover:scale-105 transition-transform duration-500" />
                                <ShoppingBag className="w-12 h-12 text-muted-foreground/50 z-10" />
                            </div>
                            
                            <CardContent className="p-5">
                                <Typography variant="caption" className="uppercase tracking-wider font-semibold text-primary">
                                    {product.category}
                                </Typography>
                                <Typography variant="large" className="mt-2 line-clamp-1 group-hover:text-primary transition-colors">
                                    {product.name}
                                </Typography>
                                <Typography variant="h4" className="mt-2 text-foreground font-mono">
                                    {product.price}
                                </Typography>
                            </CardContent>
                            
                            <CardFooter className="px-5 pb-5 pt-0">
                                <Button className="w-full font-semibold">
                                    Add to Cart
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="mt-10 flex justify-center md:hidden">
                    <Button variant="outline" className="gap-2 w-full sm:w-auto">
                        View All Products <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </section>
    )
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const laws = [
    {
        name: "Jakob's Law",
        description: "Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know.",
        applications: [
            "Familiar Layout: The website uses a standard e-commerce layout with a header, main content area, and footer. The shopping cart is located in the top-right corner, which is a common convention.",
            "Consistent Navigation: Navigation links are clearly visible in the header, providing a predictable way for users to move around the site.",
            "Standard Icons: Recognizable icons like the shopping cart are used to ensure users understand their function without needing to learn new symbols.",
        ],
    },
    {
        name: "Hick's Law",
        description: "The time it takes to make a decision increases with the number and complexity of choices.",
        applications: [
            "Categorized Products: Products are grouped into simple categories (e.g., 'Music', 'Electronics', 'Home'). Users can filter by these categories, reducing the initial number of products they see.",
            "Clear Calls-to-Action: Each product has a clear 'Add to Cart' button, simplifying the decision to purchase.",
            "Simplified Navigation: The main navigation has only a few key options, preventing choice paralysis and helping users find what they're looking for faster.",
        ],
    },
    {
        name: "Fitts's Law",
        description: "The time to acquire a target is a function of the distance to and size of the target.",
        applications: [
            "Large, Clickable Buttons: Key action buttons like 'Add to Cart' and 'Proceed to Checkout' are large, have high-contrast colors, and are placed in easy-to-reach locations.",
            "Clickable Product Cards: The entire product card is designed to be a large, easily clickable target to view product details.",
            "Accessible Cart: The shopping cart icon is a large and easily clickable target in the header, making it quick to access.",
        ],
    },
    {
        name: "Weber's Law",
        description: "The just-noticeable difference between two stimuli is proportional to the magnitude of the stimuli. In UX, this means users are more likely to notice small, subtle changes than large, abrupt ones.",
        applications: [
            "Personalized Recommendations: The 'Just For You' section uses AI to provide product recommendations that are subtly tailored to the user's browsing history and past purchases. The recommendations evolve gradually, making them feel personal and relevant rather than random or jarring.",
            "Subtle Animations: Transitions and animations on the site are designed to be smooth and subtle, providing feedback without distracting the user from their task.",
        ],
    },
];

export default function UXLawsExplainedPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 md:py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">The Science of Shopping</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    LawfulCart is more than just an e-commerce site; it's an experiment in applied UX psychology. Here's how we use established principles to make your experience better.
                </p>
            </div>

            <div className="space-y-8">
                {laws.map((law) => (
                    <Card key={law.name} className="overflow-hidden shadow-lg">
                        <CardHeader className="bg-primary/5">
                            <CardTitle className="text-2xl font-headline text-primary">{law.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <p className="italic text-muted-foreground mb-6">{law.description}</p>
                            <h4 className="font-semibold mb-4">How we apply it:</h4>
                            <ul className="space-y-3">
                                {law.applications.map((app, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                                        <span>{app}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Phone, MapPin } from "lucide-react";

export default function UserProfilePage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 md:py-20">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">User Profile</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    View and manage your account details.
                </p>
            </div>

            <Card className="shadow-lg">
                <CardHeader className="bg-primary/5">
                    <div className="flex items-center gap-6">
                        <Avatar className="h-24 w-24 border-4 border-background">
                            <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-3xl font-headline text-primary">User-123</CardTitle>
                            <CardDescription className="text-base">Your personal account dashboard.</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
                        <div className="flex items-center gap-3">
                            <User className="h-6 w-6 text-accent" />
                            <span><span className="font-semibold">Username:</span> user-123</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="h-6 w-6 text-accent" />
                            <span><span className="font-semibold">Email:</span> user-123@example.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="h-6 w-6 text-accent" />
                            <span><span className="font-semibold">Phone:</span> (123) 456-7890</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="h-6 w-6 text-accent" />
                            <span><span className="font-semibold">Address:</span> 123 Main St, Anytown, USA</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

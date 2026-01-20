"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wand2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const captionSuggestions = [
    "Chasing sunsets and dreams.",
    "Golden hour glow.",
    "Another beautiful day in paradise.",
    "Lost in the beauty of the moment.",
];

export default function CreatePage() {
    const [caption, setCaption] = useState("");
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSuggestCaptions = () => {
        setIsLoading(true);
        setSuggestions([]);
        setTimeout(() => {
            setSuggestions(captionSuggestions);
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="container mx-auto max-w-4xl py-8">
            <Card>
                <CardHeader>
                    <CardTitle>Create a new post</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-8">
                    <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8">
                         <div className="relative aspect-square w-full max-w-sm">
                            <Image src="https://picsum.photos/seed/214/600/600" alt="Placeholder" fill className="object-cover rounded-md" data-ai-hint="surfing wave" />
                        </div>
                        <Button variant="outline">Upload Photo</Button>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="caption">Caption</Label>
                             <div className="relative">
                                <Textarea id="caption" placeholder="Write a caption..." value={caption} onChange={(e) => setCaption(e.target.value)} />
                                <Button size="icon" variant="ghost" className="absolute bottom-2 right-2 h-7 w-7" onClick={handleSuggestCaptions} aria-label="Suggest captions">
                                    <Wand2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        
                        {(isLoading || suggestions.length > 0) && (
                            <div className="space-y-2">
                                <Label>AI Suggestions</Label>
                                <div className="space-y-2">
                                    {isLoading && (
                                        <>
                                            <Skeleton className="h-8 w-full" />
                                            <Skeleton className="h-8 w-4/5" />
                                            <Skeleton className="h-8 w-2/3" />
                                        </>
                                    )}
                                    {suggestions.map((s, i) => (
                                        <Button key={i} variant="outline" size="sm" className="w-full justify-start text-left h-auto" onClick={() => setCaption(s)}>
                                            {s}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" placeholder="Add location" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="tags">Tag people</Label>
                            <Input id="tags" placeholder="Search for people" />
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="ml-auto bg-primary hover:bg-primary/90">Share</Button>
                </CardFooter>
            </Card>
        </div>
    );
}

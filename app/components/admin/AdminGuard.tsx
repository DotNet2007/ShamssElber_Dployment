"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

export default function AdminGuard({ children } : { children: React.ReactNode; }) {
    
    const router = useRouter();
    const { user, isLoading, isAuthenticated } = useAuth();

    const isAdmin = user?.isAdmin === true;

    useEffect(() => {
        if (isLoading) return;

        if (!isAuthenticated) {
            router.replace("/sign-in");
            return;
        }

        if (!isAdmin) {
            router.replace("/");
        }
    }, [isLoading, isAuthenticated, isAdmin, router]);

    if (isLoading || !isAuthenticated || !isAdmin) {
        return null;
    }

    return <>{children}</>;
}

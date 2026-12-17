"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

export default function AdminEmployeeGuard({ children } : { children: React.ReactNode; }) {
    const router = useRouter();
    const { user, isLoading, isAuthenticated } = useAuth();

    const isAdmin = user?.isAdmin === true;
    const isViewer = user?.isViewer === true;

    const hasAccess = isAdmin || (!isAdmin && !isViewer);

    useEffect(() => {
        if (isLoading) return;

        if (!isAuthenticated) {
            router.replace("/sign-in");
            return;
        }

        if (!hasAccess) {
            router.replace("/");
        }
    }, [isLoading, isAuthenticated, hasAccess, router]);

    if (isLoading || !isAuthenticated || !hasAccess) {
        return null;
    }

    return <>{children}</>;
}

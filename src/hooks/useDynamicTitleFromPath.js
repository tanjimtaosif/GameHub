import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE = "Gamehub";
const LABELS = {
    "": "Home",
    home: "Home",
    discover: "Discover",
    login: "Login",
    register: "Register",
    forgot: "Reset Password",
    "my-profile": "My Profile",
    "update-profile": "Update Profile",
    games: "Games",
};

export default function useDynamicTitleFromPath() {
    const location = useLocation();

    useEffect(() => {
        const { pathname, state } = location;
        const parts = pathname.split("/").filter(Boolean);

        if (parts.length === 0) {
            document.title = `${BASE} | ${LABELS[""]}`;
            return;
        }

        const labels = parts.map((seg, idx) => {
            const isLast = idx === parts.length - 1;
            const mapped = LABELS[seg];
            const looksDynamic =
                !mapped && (/\d/.test(seg) || seg.length > 24 || seg.includes("-"));

            if (isLast && (looksDynamic || !mapped)) {
                return state?.title || "Details";
            }
            return mapped || seg.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
        });

        const breadcrumb = [LABELS[""], ...labels].join(" › ");
        document.title = `${BASE} | ${breadcrumb}`;
    }, [location]);
}

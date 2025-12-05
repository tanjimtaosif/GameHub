import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import Loader from "../components/Loader";

// Lazy-load pages for faster first paint
const Home = lazy(() => import("../pages/Home"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Forgot = lazy(() => import("../pages/Forgot"));
const GameDetails = lazy(() => import("../pages/GameDetails"));
const MyProfile = lazy(() => import("../pages/MyProfile"));
const UpdateProfile = lazy(() => import("../pages/UpdateProfile"));
const Discover = lazy(() => import("../pages/Discover"));
const NotFound = lazy(() => import("../pages/NotFound"));

export default function AppRoutes() {
    return (
        <Suspense fallback={<Loader />}>
            <Routes>
                <Route element={<MainLayout />}>
                    {/* Public */}
                    <Route index element={<Home />} />
                    <Route path="discover" element={<Discover />} />

                    {/* Public-only (redirects if not logged in) */}
                    <Route
                        path="login"
                        element={
                            <PublicRoute>
                                <Login />
                            </PublicRoute>
                        }
                    />
                    <Route
                        path="register"
                        element={
                            <PublicRoute>
                                <Register />
                            </PublicRoute>
                        }
                    />
                    <Route path="forgot" element={<Forgot />} />

                    {/* Protected */}
                    <Route
                        path="games/:id"
                        element={
                            <ProtectedRoute>
                                <GameDetails />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="my-profile"
                        element={
                            <ProtectedRoute>
                                <MyProfile />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="update-profile"
                        element={
                            <ProtectedRoute>
                                <UpdateProfile />
                            </ProtectedRoute>
                        }
                    />

                    {/* 404 */}
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </Suspense>
    );
}

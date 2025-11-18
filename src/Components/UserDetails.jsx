import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUser } from "../Services/api";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";

const UserDetails = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);


   // Load user by id 
    useEffect(() => {
        const loadUser = async () => {
            try {
                const data = await fetchUser(id);
                setUser(data);
            } catch (error) {
                alert(error.message);
            }
        };

        loadUser();
    }, [id]);


    if (!user)
        return (
            <Card className="mx-auto mt-6 w-full max-w-2xl border-white/10 bg-slate-900/60 text-white">
                <CardContent className="flex h-48 items-center justify-center text-slate-300">Loading profile...</CardContent>
            </Card>
        );

    return (
        // Show User detail
        <Card className="mx-auto mt-6 w-full max-w-2xl border-white/10 bg-slate-900/60 text-white shadow-2xl shadow-slate-900/40">
            <CardHeader>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Profile Snapshot</p>
                <CardTitle className="text-2xl text-white">{user.name}</CardTitle>
                <CardDescription className="text-slate-300">Full detail view for quick verification.</CardDescription>
            </CardHeader>

            <CardContent className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                    <p className="text-xs uppercase tracking-widest text-slate-400">Email</p>
                    <p className="text-lg font-medium text-white">{user.email}</p>
                </div>
                <div className="space-y-2">
                    <p className="text-xs uppercase tracking-widest text-slate-400">Phone</p>
                    <p className="text-lg font-medium text-white">{user.phone}</p>
                </div>
            </CardContent>
            {/* Navigate to '/' */}
            <CardFooter>
                <Link to="/">
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                        Back to dashboard
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
};

export default UserDetails;

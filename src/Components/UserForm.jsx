import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchUser, createUser, updateUser } from "../Services/api";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

const UserForm = () => {
    // get id received throw params
    const { id } = useParams();

    const navigate = useNavigate();

    //set userdata through usestate hook
    const [data, setData] = useState({ name: "", email: "", phone: "" });
    const [loading, setLoading] = useState(false);

    // Load user data by id
    const loadUser = useCallback( async () => {
        try {
            setLoading(true);
            const user = await fetchUser(id);
            setData(user);
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    },[id])


    // Handle Submit function call when we click on create user or Update user button  
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) await updateUser(id, data);
            else await createUser(data);

            alert(id ? "User updated!" : "User created!");
            navigate("/");
        } catch (error) {
            alert(error.message);
        }
    };
   
    //Check on every rerender
    useEffect(() => {
        if (id) loadUser();
    }, [id, loadUser]);

    return (
        <Card className="mx-auto mt-6 w-full max-w-2xl border-white/10 bg-slate-900/60 text-white shadow-2xl shadow-slate-900/40">
            <CardHeader>
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Profile Studio</p>
                <CardTitle className="text-2xl text-white">{id ? "Update Profile" : "Create Profile"}</CardTitle>
                <CardDescription className="text-slate-300">
                    {id ? "Adjust contact details and confirm the changes below." : "Provide core contact information and submit."}
                </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-5">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-white">Full Name</p>
                        <Input
                            placeholder="Jane Cooper"
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            required
                            className="border-white/20 bg-white/5 text-white placeholder:text-slate-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <p className="text-sm font-medium text-white">Email address</p>
                        <Input
                            type="email"
                            placeholder="jane@company.com"
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            required
                            className="border-white/20 bg-white/5 text-white placeholder:text-slate-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <p className="text-sm font-medium text-white">Phone number</p>
                        <Input
                            placeholder="+1 (555) 987-6543"
                            value={data.phone}
                            onChange={(e) => setData({ ...data, phone: e.target.value })}
                            required
                            className="border-white/20 bg-white/5 text-white placeholder:text-slate-500"
                        />
                    </div>
                </CardContent>

                <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full border-white/30 text-white hover:bg-white/10 sm:w-auto"
                        onClick={() => navigate("/")}>
                        Cancel
                    </Button>
                    <Button type="submit" className="w-full bg-sky-500 text-white shadow-lg shadow-sky-500/40 sm:w-auto">
                        {loading ? "Saving..." : id ? "Update user" : "Create user"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
};

export default UserForm;

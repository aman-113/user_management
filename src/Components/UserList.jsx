import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers, deleteUser } from "../Services/api";
import { Button } from "@/Components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/Components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Components/ui/table";
import { Skeleton } from "@/Components/ui/skeleton";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

 // Call on every rerender 
  const loadData = async () => {
    try {
      console.log("load data called");   
      const data = await fetchUsers();
      console.log("This is data" , data)
      setUsers(data);
      console.log("this is set user" , setUsers)
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // call when we click on Delete button 
  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      alert("User deleted (simulated)");
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  // loadUser Function run on every rerender
  useEffect(() => {
    loadData();
  }, []);

  const totalUsers = users.length;

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-slate-900/60 text-white shadow-2xl shadow-slate-900/30">
        <CardHeader className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-2xl text-white">Directory Overview</CardTitle>
            <CardDescription className="text-slate-300">
              Monitor active profiles, audit statuses, and take action instantaneously.
            </CardDescription>
          </div>
          <Link to="/create">
            <Button className="shadow-lg shadow-sky-500/30">Add User</Button>
          </Link>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Total Users</p>
              <p className="text-3xl font-semibold text-white">{totalUsers}</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Pending Actions</p>
              <p className="text-3xl font-semibold text-white">—</p>
            </div>
            <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Last Refresh</p>
              <p className="text-sm text-slate-200">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>


          {/* Conditionally render th view*/}
          <div className="rounded-2xl border border-white/5 bg-slate-950/40 p-1">
            {loading ? (
              <Skeleton className="h-48 w-full rounded-2xl bg-white/5" />
            ) : users.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-slate-300">
                <p className="text-lg font-medium text-white">No profiles yet</p>
                <p className="text-sm text-slate-400">Start building your directory by adding a user.</p>
                <Link to="/create">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    Create first user
                  </Button>
                </Link>
              </div>
            ) : (
              <Table className="[&_tr]:border-white/5">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-slate-400">Name</TableHead>
                    <TableHead className="text-slate-400">Email</TableHead>
                    <TableHead className="text-slate-400">Phone</TableHead>
                    <TableHead className="text-right text-slate-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} className="bg-white/0 hover:bg-white/5">
                      <TableCell>
                        <Link className="font-medium text-white transition hover:text-sky-300" to={`/user/${user.id}`}>
                          {user.name}
                        </Link>
                      </TableCell>
                      <TableCell className="text-slate-300">{user.email}</TableCell>
                      <TableCell className="text-slate-300">{user.phone}</TableCell>
                      <TableCell className="space-x-2 text-right">
                        <Link to={`/edit/${user.id}`}>
                          <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="destructive"
                          className="bg-rose-600 text-white hover:bg-rose-500"
                          onClick={() => handleDelete(user.id)}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserList;

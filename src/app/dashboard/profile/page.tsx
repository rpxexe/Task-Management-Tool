"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Calendar,
  Shield,
  Database,
  LogOut,
  Pencil,
  Check,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { signOut, useSession } from "@/lib/auth-client";

interface UserProfileData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  createdAt: string;
  _count?: {
    tasks: number;
  };
}

export function ProfilePage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [profile, setProfile] = React.useState<UserProfileData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [editing, setEditing] = React.useState(false);
  const [name, setName] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  // Fetch full profile info
  const fetchProfile = React.useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/profile");
      if (!res.ok) throw new Error("Failed to load profile");
      const data = await res.json();
      setProfile(data.user);
      setName(data.user.name);
    } catch (err) {
      console.error(err);
      toast.error("Error loading profile");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }

    try {
      setSaving(true);
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });

      if (!res.ok) throw new Error("Failed to update profile");
      const data = await res.json();
      setProfile((prev) => (prev ? { ...prev, name: data.user.name } : null));
      setEditing(false);
      toast.success("Profile name updated successfully");
      router.refresh();
    } catch {
      toast.error("Failed to update profile name");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Signed out successfully");
            router.push("/login");
          },
        },
      });
    } catch {
      toast.error("Failed to sign out");
    }
  };

  const userInitials =
    (profile?.name || session?.user?.name || "U")
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Profile & Settings"
        description="Manage your account credentials, workspace profile, and active session"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Card */}
        <Card className="border border-border/80 bg-card shadow-xs md:col-span-1">
          <CardHeader className="text-center pb-2">
            <div className="mx-auto mb-3">
              <Avatar className="h-20 w-20 border-2 border-primary/20 shadow-xs">
                <AvatarImage src={profile?.image || undefined} />
                <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
            </div>
            <CardTitle className="text-lg font-bold text-foreground">
              {profile?.name || session?.user?.name || "User"}
            </CardTitle>
            <CardDescription className="text-xs">
              {profile?.email || session?.user?.email}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Member Since</span>
              </span>
              <span className="font-medium text-foreground">
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      year: "numeric",
                    })
                  : "Recently"}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span>Tasks Created</span>
              </span>
              <span className="font-semibold text-foreground">
                {profile?._count?.tasks ?? "—"}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-1">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-500" />
                <span>Auth Provider</span>
              </span>
              <span className="font-medium text-foreground">Better Auth</span>
            </div>
          </CardContent>

          <CardFooter className="pt-2 border-t border-border/60">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="w-full text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20 gap-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign out of TaskPulse</span>
            </Button>
          </CardFooter>
        </Card>

        {/* Profile Settings and System Details */}
        <div className="space-y-6 md:col-span-2">
          {/* Edit Profile Form */}
          <Card className="border border-border/80 bg-card shadow-xs">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">
                    Personal Information
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Update your displayed name across the workspace
                  </CardDescription>
                </div>
                {!editing && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(true)}
                    className="gap-1.5 text-xs"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit Name</span>
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {editing ? (
                <form onSubmit={handleUpdateName} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-name" className="text-xs font-medium">
                      Display Name
                    </Label>
                    <Input
                      id="profile-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={saving}
                      className="text-sm max-w-md"
                      autoFocus
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="submit"
                      size="sm"
                      disabled={saving}
                      className="gap-1.5 bg-primary text-primary-foreground"
                    >
                      {saving ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      <span>Save Changes</span>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditing(false);
                        setName(profile?.name || "");
                      }}
                      disabled={saving}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 rounded-lg bg-secondary/40 border border-border/60 space-y-1">
                    <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
                      <User className="h-3.5 w-3.5" />
                      <span>Full Name</span>
                    </span>
                    <p className="text-sm font-semibold text-foreground">
                      {profile?.name || "—"}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-secondary/40 border border-border/60 space-y-1">
                    <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email Address</span>
                    </span>
                    <p className="text-sm font-semibold text-foreground truncate">
                      {profile?.email || "—"}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Infrastructure & Architecture Details */}
          <Card className="border border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Architecture & Security Specifications
              </CardTitle>
              <CardDescription className="text-xs">
                Developer skills assessment deployment stack
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-xl bg-secondary/40 border border-border flex items-start gap-3">
                <Database className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs">
                  <p className="font-semibold text-foreground">
                    Neon PostgreSQL Cloud Database
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Serverless Postgres with native pooling and SSL encryption.
                    All tasks and user accounts are permanently persisted in the cloud database.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-secondary/40 border border-border flex items-start gap-3">
                <Shield className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs">
                  <p className="font-semibold text-foreground">
                    Better Auth Session Authentication
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Cryptographic HTTP-only session cookies with Prisma ORM adapter.
                    Passwords securely hashed using modern cryptographic algorithms.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;

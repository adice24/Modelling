import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { api, DashboardSummary } from "@/lib/api";
import { Briefcase, Camera, GraduationCap, Bell, Plus, ArrowUpRight, Building2, Sparkles, LogOut } from "lucide-react";

const Dashboard = () => {
  const { user, roles, signOut, session } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  const isModel = roles.includes("model");
  const isClient = roles.includes("client");

  useEffect(() => {
    if (!session?.access_token) return;
    api.dashboardSummary(session.access_token).then(setSummary).catch(() => undefined);
  }, [session?.access_token]);

  const displayName = summary?.user?.name || user?.name || user?.email || "Creator";
  const stats = summary?.stats ?? { applications: 0, opportunities: 0, portfolio: 0, saved: 0, profileCompletion: 20 };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <section className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-primary-deep mb-3">
                {isClient ? "Client dashboard" : "Model dashboard"}
              </p>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground">
                Welcome, <span className="italic font-light">{displayName.split(" ")[0]}</span>
              </h1>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => signOut().then(() => navigate("/"))}>
                <LogOut className="w-4 h-4" /> Sign out
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {isModel && (
              <>
                <StatCard icon={Briefcase} label="Applications" value={stats.applications} />
                <StatCard icon={Camera} label="Portfolio items" value={stats.portfolio} />
                <StatCard icon={GraduationCap} label="Courses" value={0} hint="Launching soon" />
              </>
            )}
            {isClient && (
              <>
                <StatCard icon={Briefcase} label="Open jobs" value={stats.opportunities} />
                <StatCard icon={Bell} label="Applicants" value={stats.applications} />
                <StatCard icon={Building2} label="Verified" value={summary?.user?.isVerified ? "Yes" : "—"} hint="Complete profile" />
              </>
            )}
          </div>

          {isModel && (
            <div className="bg-card rounded-3xl border border-border/60 shadow-card p-8 mb-10">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-xs tracking-widest uppercase text-muted-foreground">Profile completion</p>
                  <h3 className="font-serif text-3xl text-foreground mt-2">{stats.profileCompletion}% complete</h3>
                </div>
                <Sparkles className="w-6 h-6 text-primary-deep" />
              </div>
              <Progress value={stats.profileCompletion} className="h-2" />
              <p className="text-sm text-muted-foreground mt-4">
                Complete your profile to appear in the talent directory and unlock applications.
              </p>
              <Link to="/edit-profile">
                <Button variant="peach" size="sm" className="mt-5">
                  Edit profile
                </Button>
              </Link>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {isModel ? (
              <>
                <ActionCard
                  to="/opportunities"
                  icon={Briefcase}
                  title="Browse opportunities"
                  desc="Apply to live castings from brands and photographers."
                />
                <ActionCard to="/programs" icon={GraduationCap} title="Continue learning" desc="Master posing, walk and expressions." />
              </>
            ) : (
              <>
                <ActionCard to="/post-opportunity" icon={Plus} title="Post a casting" desc="Create a new casting and find the perfect talent." />
                <ActionCard to="/models" icon={Camera} title="Browse models" desc="Discover talent across cities and categories." />
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, hint }: { icon: any; label: string; value: number | string; hint?: string }) => (
  <div className="bg-card rounded-3xl border border-border/60 shadow-card p-6">
    <div className="flex items-start justify-between mb-6">
      <p className="text-xs tracking-widest uppercase text-muted-foreground">{label}</p>
      <div className="w-9 h-9 rounded-xl bg-gradient-warm flex items-center justify-center">
        <Icon className="w-4 h-4 text-foreground" />
      </div>
    </div>
    <p className="font-serif text-4xl text-foreground">{value}</p>
    {hint && <p className="text-xs text-muted-foreground mt-2">{hint}</p>}
  </div>
);

const ActionCard = ({ to, icon: Icon, title, desc, disabled }: { to: string; icon: any; title: string; desc: string; disabled?: boolean }) => {
  const inner = (
    <div className={`group bg-card rounded-3xl border border-border/60 shadow-card p-8 transition-smooth ${disabled ? "opacity-60" : "hover:shadow-elegant hover:-translate-y-1"}`}>
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-warm flex items-center justify-center">
          <Icon className="w-5 h-5 text-foreground" />
        </div>
        <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-primary-deep transition-smooth" />
      </div>
      <h3 className="font-serif text-2xl text-foreground">{title}</h3>
      <p className="text-muted-foreground mt-2">{desc}</p>
    </div>
  );
  return disabled ? inner : <Link to={to}>{inner}</Link>;
};

export default Dashboard;

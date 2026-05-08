import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";

const EditProfile = () => {
  const { user, session, roles } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  
  const [formData, setFormData] = useState({
    fullName: "",
    city: "",
    bio: "",
    heightCm: "",
    categories: "",
  });

  const isModel = roles.includes("model");

  useEffect(() => {
    if (!session?.access_token) return;
    
    const loadData = async () => {
      try {
        const summary = await api.dashboardSummary(session.access_token);
        if (isModel && summary.modelProfile) {
          setFormData({
            fullName: summary.modelProfile.fullName || "",
            city: summary.modelProfile.city || "",
            bio: summary.modelProfile.bio || "",
            heightCm: String(summary.modelProfile.heightCm || ""),
            categories: (summary.modelProfile.categories || []).join(", "),
          });
        } else if (!isModel && summary.clientProfile) {
          setFormData({
            fullName: summary.clientProfile.companyName || "",
            city: summary.clientProfile.location || "",
            bio: summary.clientProfile.businessType || "",
            heightCm: "",
            categories: "",
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    };
    
    loadData();
  }, [session?.access_token, isModel]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.access_token) return;

    try {
      setLoading(true);
      if (isModel) {
        await api.upsertModelProfile({
          fullName: formData.fullName,
          city: formData.city,
          bio: formData.bio,
          heightCm: Number(formData.heightCm),
          categories: formData.categories.split(",").map(s => s.trim()).filter(Boolean),
        }, session.access_token);
      } else {
        await api.upsertClientProfile({
          companyName: formData.fullName,
          location: formData.city,
          businessType: formData.bio,
        }, session.access_token);
      }
      toast.success("Profile updated successfully!");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-deep" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <section className="container max-w-2xl">
          <Button variant="ghost" className="mb-6 -ml-4" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
            Edit your <span className="italic font-light">profile</span>
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border/60 rounded-3xl p-8 shadow-card">
            <div className="space-y-2">
              <label className="text-sm font-medium">{isModel ? "Full Name" : "Company Name"}</label>
              <Input 
                value={formData.fullName} 
                onChange={e => setFormData({...formData, fullName: e.target.value})} 
                required 
                className="rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">City</label>
              <Input 
                value={formData.city} 
                onChange={e => setFormData({...formData, city: e.target.value})} 
                required 
                className="rounded-xl h-12"
              />
            </div>

            {isModel && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Height (cm)</label>
                <Input 
                  type="number"
                  value={formData.heightCm} 
                  onChange={e => setFormData({...formData, heightCm: e.target.value})} 
                  className="rounded-xl h-12"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium">{isModel ? "Bio" : "Business Type"}</label>
              <Textarea 
                value={formData.bio} 
                onChange={e => setFormData({...formData, bio: e.target.value})} 
                className="rounded-xl min-h-[120px]"
                placeholder={isModel ? "Tell brands about yourself..." : "e.g. Fashion Brand, Creative Agency..."}
              />
            </div>

            {isModel && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Categories (comma separated)</label>
                <Input 
                  value={formData.categories} 
                  onChange={e => setFormData({...formData, categories: e.target.value})} 
                  className="rounded-xl h-12"
                  placeholder="Fashion, Runway, Commercial..."
                />
              </div>
            )}

            <Button type="submit" variant="hero" className="w-full h-12 rounded-xl" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Save changes
            </Button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EditProfile;

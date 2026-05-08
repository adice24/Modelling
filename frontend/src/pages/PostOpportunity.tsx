import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";

const PostOpportunity = () => {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    category: "Fashion",
    description: "",
    requirements: "",
    location: "",
    budgetMin: "",
    budgetMax: "",
    projectType: "photoshoot",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.access_token) {
        toast.error("Please login as a client to post opportunities");
        return;
    }

    try {
      setLoading(true);
      await api.createOpportunity({
        ...formData,
        budgetMin: Number(formData.budgetMin),
        budgetMax: Number(formData.budgetMax),
        currency: "INR",
        status: "open",
      }, session.access_token);
      
      toast.success("Opportunity posted successfully!");
      navigate("/opportunities");
    } catch (err: any) {
      toast.error(err.message || "Failed to post opportunity");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-20">
        <section className="container max-w-2xl">
          <Button variant="ghost" className="mb-6 -ml-4" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
            Post a <span className="italic font-light">casting</span>
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border/60 rounded-3xl p-8 shadow-card">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input 
                placeholder="e.g. Editorial Shoot for Summer Collection"
                value={formData.title} 
                onChange={e => setFormData({...formData, title: e.target.value})} 
                required 
                className="rounded-xl h-12"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fashion">Fashion</SelectItem>
                    <SelectItem value="Runway">Runway</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Beauty">Beauty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project Type</label>
                <Select value={formData.projectType} onValueChange={v => setFormData({...formData, projectType: v})}>
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Project Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="photoshoot">Photoshoot</SelectItem>
                    <SelectItem value="fashion_show">Fashion Show</SelectItem>
                    <SelectItem value="commercial">Commercial/TV</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Location</label>
              <Input 
                placeholder="e.g. Mumbai, Maharashtra"
                value={formData.location} 
                onChange={e => setFormData({...formData, location: e.target.value})} 
                required 
                className="rounded-xl h-12"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea 
                placeholder="Describe the project and what you're looking for..."
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                required
                className="rounded-xl min-h-[120px]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Requirements</label>
              <Textarea 
                placeholder="e.g. Height 175cm+, prior experience preferred..."
                value={formData.requirements} 
                onChange={e => setFormData({...formData, requirements: e.target.value})} 
                className="rounded-xl min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Min Budget (₹)</label>
                <Input 
                  type="number"
                  placeholder="0"
                  value={formData.budgetMin} 
                  onChange={e => setFormData({...formData, budgetMin: e.target.value})} 
                  className="rounded-xl h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Max Budget (₹)</label>
                <Input 
                  type="number"
                  placeholder="1,00,000"
                  value={formData.budgetMax} 
                  onChange={e => setFormData({...formData, budgetMax: e.target.value})} 
                  className="rounded-xl h-12"
                />
              </div>
            </div>

            <Button type="submit" variant="hero" className="w-full h-12 rounded-xl" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Post Casting
            </Button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PostOpportunity;

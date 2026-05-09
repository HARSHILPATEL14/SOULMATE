import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

export default function TechnicalSupport() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    deviceInfo: "",
    osVersion: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Tech Support Request Sent",
      description: "Our engineers will investigate your issue and contact you.",
    });
    setFormData({ name: "", email: "", deviceInfo: "", osVersion: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-24 bg-secondary/30 relative">
        <button 
          onClick={() => navigate("/contact")}
          className="absolute top-8 left-4 md:left-12 flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Contact
        </button>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center mt-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Technical Support</h1>
          <p className="text-lg text-muted-foreground">Having issues with our Augmented Reality try-on or the app generally? Let us know.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="bg-card rounded-3xl p-8 border border-border shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Device Info</label>
                  <Input
                    type="text"
                    placeholder="e.g. iPhone 14 Pro, Chrome on Windows"
                    value={formData.deviceInfo}
                    onChange={(e) => setFormData({ ...formData, deviceInfo: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">OS / App Version</label>
                  <Input
                    type="text"
                    placeholder="e.g. iOS 16.5"
                    value={formData.osVersion}
                    onChange={(e) => setFormData({ ...formData, osVersion: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Steps to Reproduce / Message</label>
                <Textarea
                  placeholder="Describe what happened exactly..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                />
              </div>
              <Button type="submit" variant="hero" size="lg" className="w-full">
                <Send className="w-5 h-5 mr-2" />
                Submit Technical Ticket
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}

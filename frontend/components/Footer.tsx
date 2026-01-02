import React from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Monitor } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-foreground/10 rounded-lg">
                <Monitor className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">SignKit</h3>
            </div>
            <p className="text-primary-foreground/80">
              Professional signage solutions for every space. Quality that
              speaks for itself.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <Button variant="ghost" className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent">
                  About Us
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent">
                  Contact
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent">
                  FAQ
                </Button>
              </li>
              <li>
                <Button variant="ghost" className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-transparent">
                  Shipping Policy
                </Button>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Mail className="w-4 h-4" />
                <span>support@signagekit.com</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <MapPin className="w-4 h-4" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
        <Separator className="my-8 bg-primary-foreground/20" />
        <div className="text-center text-primary-foreground/60">
          <p>© 2026 SignKit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    services: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-transparent border-gray-600 text-white placeholder:text-gray-400 rounded-full px-6 py-3 h-12"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-transparent border-gray-600 text-white placeholder:text-gray-400 rounded-full px-6 py-3 h-12"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="bg-transparent border-gray-600 text-white placeholder:text-gray-400 rounded-full px-6 py-3 h-12"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="services" className="text-white">
                  What services do you need?
                </Label>
                <Input
                  id="services"
                  name="services"
                  type="text"
                  value={formData.services}
                  onChange={handleChange}
                  className="bg-transparent border-gray-600 text-white placeholder:text-gray-400 rounded-full px-6 py-3 h-12"
                  placeholder="Describe the services you need"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">
                  Your Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-transparent border-gray-600 text-white placeholder:text-gray-400 rounded-lg px-6 py-4 min-h-32 resize-none"
                  placeholder="Tell us more about your project..."
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-black font-medium px-8 py-3 rounded-full w-full lg:w-auto"
              >
                Send
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <div className="space-y-3">
                <p className="text-gray-300">+234 706 109 3535</p>
                <p className="text-gray-300">latiledesigns@gmail.com</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Socials</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Twitter
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  LinkedIn
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Facebook
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-800">
              <p className="text-gray-400 text-sm">© 2023</p>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Terms and Conditions
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
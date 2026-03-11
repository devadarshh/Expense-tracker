"use client";

import React, { useState } from "react";
import { Bell, Shield, Moon, Globe, HelpCircle } from "lucide-react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  // Initialize theme from document class
  React.useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    if (newDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-foreground">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground text-sm">
          Configure your application preferences and security.
        </p>
      </div>

      <div className="space-y-6">
        <section className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-border bg-muted/30">
            <h3 className="font-bold">General Preferences</h3>
          </div>
          <div className="p-0">
            <div className="flex items-center justify-between p-6 border-b border-border hover:bg-muted/30 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-indigo-500/10 rounded-lg">
                  <Moon className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-muted-foreground text-xs">
                    Always use dark theme for the interface.
                  </p>
                </div>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`w-12 h-6 rounded-full transition-colors relative ${darkMode ? "bg-primary" : "bg-muted"}`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${darkMode ? "left-7" : "left-1"}`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-6 border-b border-border hover:bg-muted/30 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="font-medium">Language</p>
                  <p className="text-muted-foreground text-xs">
                    Select your preferred application language.
                  </p>
                </div>
              </div>
              <select className="bg-secondary border border-border rounded-lg px-3 py-1 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary/50">
                <option>English (US)</option>
                <option>Hindi</option>
                <option>Spanish</option>
              </select>
            </div>
          </div>
        </section>

        <section className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
          <div className="p-6 border-b border-border bg-muted/30">
            <h3 className="font-bold">Security & Notifications</h3>
          </div>
          <div className="p-0">
            <div className="flex items-center justify-between p-6 border-b border-border hover:bg-muted/30 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <Bell className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-muted-foreground text-xs">
                    Receive monthly reports and budget alerts.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? "bg-primary" : "bg-muted"}`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${notifications ? "left-7" : "left-1"}`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <Shield className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="font-medium">Password</p>
                  <p className="text-muted-foreground text-xs">
                    Update your account password regularly.
                  </p>
                </div>
              </div>
              <button className="text-primary text-sm font-semibold hover:underline">
                Change Password
              </button>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-center space-x-2 text-muted-foreground opacity-60">
          <HelpCircle className="w-4 h-4" />
          <span className="text-xs">Need help? Visit our Support Center</span>
        </div>
      </div>
    </div> );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listeners, reviews, pricingPlans } from "@/lib/data";
import { Users, MessageSquare, Calendar, Activity } from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");

  const stats = [
    { title: "Total Listeners", value: listeners.length, icon: Users },
    { title: "Total Reviews", value: reviews.length, icon: MessageSquare },
    { title: "Bookings Today", value: "12", icon: Calendar },
    { title: "Active Sessions", value: "3", icon: Activity },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage MindMitra platform.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={activeTab === "bookings" ? "default" : "outline"} onClick={() => setActiveTab("bookings")}>Bookings</Button>
          <Button variant={activeTab === "listeners" ? "default" : "outline"} onClick={() => setActiveTab("listeners")}>Listeners</Button>
          <Button variant={activeTab === "reviews" ? "default" : "outline"} onClick={() => setActiveTab("reviews")}>Reviews</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/50 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {activeTab === "bookings" && "Recent Bookings"}
            {activeTab === "listeners" && "Manage Listeners"}
            {activeTab === "reviews" && "Manage Reviews"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {activeTab === "bookings" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-3 rounded-tl-lg">ID</th>
                    <th className="px-6 py-3">Listener</th>
                    <th className="px-6 py-3">Plan</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 rounded-tr-lg">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="border-b dark:border-slate-800">
                      <td className="px-6 py-4 font-medium">#MM-{1000 + i}</td>
                      <td className="px-6 py-4">{listeners[i % 2].name}</td>
                      <td className="px-6 py-4">{pricingPlans[i % 3].name}</td>
                      <td className="px-6 py-4">
                        <Badge variant={i === 1 ? "secondary" : "success"} className={i === 1 ? "" : "bg-emerald-100 text-emerald-800"}>
                          {i === 1 ? "Ongoing" : "Completed"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500">Today, 10:0{i} AM</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "listeners" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-3 rounded-tl-lg">Name</th>
                    <th className="px-6 py-3">Gender</th>
                    <th className="px-6 py-3">Rating</th>
                    <th className="px-6 py-3">Reviews</th>
                    <th className="px-6 py-3 rounded-tr-lg text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {listeners.map((l) => (
                    <tr key={l.id} className="border-b dark:border-slate-800">
                      <td className="px-6 py-4 font-medium flex items-center gap-2">
                        <span>{l.avatar}</span> {l.name}
                      </td>
                      <td className="px-6 py-4 capitalize">{l.gender}</td>
                      <td className="px-6 py-4 text-amber-500 font-medium">⭐ {l.rating}</td>
                      <td className="px-6 py-4">{l.reviews}</td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="outline" size="sm">Edit</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-4">
                <Button>+ Add New Listener</Button>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r.id} className="p-4 rounded-xl border bg-slate-50 dark:bg-slate-800/50 flex justify-between items-start">
                  <div>
                    <p className="font-medium mb-1">{r.name} <span className="text-amber-500 text-sm ml-2">{"⭐".repeat(r.rating)}</span></p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">"{r.text}"</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950">Delete</Button>
                </div>
              ))}
              <Button className="mt-4">+ Add Fake Review (Admin Only)</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

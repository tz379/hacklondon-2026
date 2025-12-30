/*
 * DESIGN: Admin Announcements Management Page
 * - Create, edit, delete announcements
 * - Real-time preview
 * - Admin-only access
 */

import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Trash2, Edit2, ArrowLeft, Bell, AlertTriangle, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Link } from "react-router-dom";

const typeOptions = [
  { value: "info", label: "Info", icon: Info, color: "text-[#00f5d4]" },
  { value: "warning", label: "Warning", icon: AlertTriangle, color: "text-yellow-500" },
  { value: "success", label: "Success", icon: CheckCircle, color: "text-green-500" },
  { value: "urgent", label: "Urgent", icon: AlertCircle, color: "text-[#ff006e]" },
];

export default function AdminAnnouncements() {
  const { user, loading: authLoading } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<"info" | "warning" | "success" | "urgent">("info");
  const [editingId, setEditingId] = useState<number | null>(null);

  const utils = trpc.useUtils();
  const { data: announcements, isLoading } = trpc.announcements.listAll.useQuery();
  
  const createMutation = trpc.announcements.create.useMutation({
    onSuccess: () => {
      toast.success("Announcement created and broadcasted!");
      setTitle("");
      setContent("");
      setType("info");
      utils.announcements.listAll.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const updateMutation = trpc.announcements.update.useMutation({
    onSuccess: () => {
      toast.success("Announcement updated!");
      setEditingId(null);
      setTitle("");
      setContent("");
      setType("info");
      utils.announcements.listAll.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = trpc.announcements.delete.useMutation({
    onSuccess: () => {
      toast.success("Announcement deleted!");
      utils.announcements.listAll.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    if (editingId) {
      updateMutation.mutate({ id: editingId, title, content, type });
    } else {
      createMutation.mutate({ title, content, type });
    }
  };

  const handleEdit = (announcement: { id: number; title: string; content: string; type: string }) => {
    setEditingId(announcement.id);
    setTitle(announcement.title);
    setContent(announcement.content);
    setType(announcement.type as "info" | "warning" | "success" | "urgent");
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      deleteMutation.mutate({ id });
    }
  };

  const toggleActive = (id: number, currentActive: boolean) => {
    updateMutation.mutate({ id, isActive: !currentActive });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-[#00f5d4] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <AlertTriangle className="w-16 h-16 text-[#ff006e] mb-4" />
        <h1 className="font-display text-2xl mb-2">ACCESS DENIED</h1>
        <p className="text-white/60 mb-8">You need admin privileges to access this page.</p>
        <Link to="/">
          <Button variant="outline" className="border-[#00f5d4] text-[#00f5d4]">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">            <Link to="/">              <Button variant="ghost" size="sm" className="text-white/70 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="font-display text-xl tracking-wider text-[#00f5d4]">
              ANNOUNCEMENT CONTROL
            </h1>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Bell className="w-4 h-4" />
            <span>Real-time broadcast enabled</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Create/Edit Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-white/10 bg-black/30 backdrop-blur-sm p-6"
          >
            <h2 className="font-display text-lg tracking-wider mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#00f5d4]" />
              {editingId ? "EDIT ANNOUNCEMENT" : "NEW ANNOUNCEMENT"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">Title</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Announcement title..."
                  className="bg-black/50 border-white/20 text-white placeholder:text-white/30"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">Content</label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Announcement content..."
                  rows={4}
                  className="bg-black/50 border-white/20 text-white placeholder:text-white/30"
                />
              </div>

              <div>
                <label className="block text-white/60 text-sm mb-2">Type</label>
                <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                  <SelectTrigger className="bg-black/50 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-white/20">
                    {typeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value} className="text-white">
                        <div className="flex items-center gap-2">
                          <option.icon className={`w-4 h-4 ${option.color}`} />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  className="flex-1 bg-[#00f5d4] text-black hover:bg-[#00f5d4]/90"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <span className="animate-spin">⏳</span>
                  ) : editingId ? (
                    "Update & Broadcast"
                  ) : (
                    "Create & Broadcast"
                  )}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/20 text-white"
                    onClick={() => {
                      setEditingId(null);
                      setTitle("");
                      setContent("");
                      setType("info");
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </motion.div>

          {/* Announcements List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="border border-white/10 bg-black/30 backdrop-blur-sm p-6"
          >
            <h2 className="font-display text-lg tracking-wider mb-6">
              ALL ANNOUNCEMENTS
            </h2>

            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin w-6 h-6 border-2 border-[#00f5d4] border-t-transparent rounded-full" />
              </div>
            ) : announcements?.length === 0 ? (
              <div className="text-center py-8 text-white/40">
                <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No announcements yet</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {announcements?.map((announcement) => {
                  const typeConfig = typeOptions.find(t => t.value === announcement.type);
                  const Icon = typeConfig?.icon || Info;
                  
                  return (
                    <div
                      key={announcement.id}
                      className={`p-4 border ${
                        announcement.isActive ? "border-white/20" : "border-white/5 opacity-50"
                      } bg-black/20`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <Icon className={`w-5 h-5 ${typeConfig?.color} flex-shrink-0 mt-0.5`} />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-white truncate">
                              {announcement.title}
                            </h4>
                            <p className="text-white/60 text-sm mt-1 line-clamp-2">
                              {announcement.content}
                            </p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-white/40">
                              <span>{new Date(announcement.createdAt).toLocaleDateString()}</span>
                              <span>•</span>
                              <span className={announcement.isActive ? "text-green-400" : "text-red-400"}>
                                {announcement.isActive ? "Active" : "Inactive"}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleActive(announcement.id, announcement.isActive)}
                            className="text-white/60 hover:text-white"
                          >
                            {announcement.isActive ? "Hide" : "Show"}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(announcement)}
                            className="text-white/60 hover:text-[#00f5d4]"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(announcement.id)}
                            className="text-white/60 hover:text-[#ff006e]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

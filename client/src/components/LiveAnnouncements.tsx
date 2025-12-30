/*
 * DESIGN: Live Announcements Component
 * - Real-time updates via SSE
 * - Toast notifications for new announcements
 * - Animated banner display
 */

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { Bell, X, AlertTriangle, Info, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface Announcement {
  id: number;
  title: string;
  content: string;
  type: "info" | "warning" | "success" | "urgent";
  isActive: boolean;
  createdAt: Date;
}

const typeConfig = {
  info: {
    icon: Info,
    bgColor: "bg-[#00f5d4]/10",
    borderColor: "border-[#00f5d4]/30",
    textColor: "text-[#00f5d4]",
  },
  warning: {
    icon: AlertTriangle,
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
    textColor: "text-yellow-500",
  },
  success: {
    icon: CheckCircle,
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    textColor: "text-green-500",
  },
  urgent: {
    icon: AlertCircle,
    bgColor: "bg-[#ff006e]/10",
    borderColor: "border-[#ff006e]/30",
    textColor: "text-[#ff006e]",
  },
};

export default function LiveAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [dismissedIds, setDismissedIds] = useState<Set<number>>(new Set());
  const [isConnected, setIsConnected] = useState(false);

  // Fetch initial announcements
  const { data: initialAnnouncements } = trpc.announcements.list.useQuery();

  useEffect(() => {
    if (initialAnnouncements) {
      setAnnouncements(initialAnnouncements as Announcement[]);
    }
  }, [initialAnnouncements]);

  // SSE connection for real-time updates
  useEffect(() => {
    const eventSource = new EventSource("/api/sse/announcements");

    eventSource.onopen = () => {
      setIsConnected(true);
      console.log("[SSE] Connected to announcements stream");
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === "new" && data.announcement) {
          const newAnnouncement = data.announcement as Announcement;
          setAnnouncements(prev => [newAnnouncement, ...prev]);
          
          // Show toast notification
          toast(newAnnouncement.title, {
            description: newAnnouncement.content,
            icon: <Bell className="w-4 h-4 text-[#00f5d4]" />,
          });
        } else if (data.type === "update") {
          // Refetch announcements on update
          // In a real app, you'd update the specific announcement
        } else if (data.type === "delete" && data.id) {
          setAnnouncements(prev => prev.filter(a => a.id !== data.id));
        }
      } catch (error) {
        console.error("[SSE] Failed to parse message:", error);
      }
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      console.log("[SSE] Connection error, will retry...");
    };

    return () => {
      eventSource.close();
    };
  }, []);

  const dismissAnnouncement = useCallback((id: number) => {
    setDismissedIds(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  }, []);

  const visibleAnnouncements = announcements.filter(
    a => a.isActive && !dismissedIds.has(a.id)
  );

  if (visibleAnnouncements.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-20 left-4 right-4 z-40 pointer-events-none">
      <div className="max-w-2xl mx-auto space-y-2">
        <AnimatePresence>
          {visibleAnnouncements.slice(0, 3).map((announcement) => {
            const config = typeConfig[announcement.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`pointer-events-auto ${config.bgColor} ${config.borderColor} border backdrop-blur-md p-4 shadow-lg`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 ${config.textColor} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-display text-sm tracking-wider ${config.textColor}`}>
                      {announcement.title}
                    </h4>
                    <p className="text-white/70 text-sm mt-1">
                      {announcement.content}
                    </p>
                  </div>
                  <button
                    onClick={() => dismissAnnouncement(announcement.id)}
                    className="text-white/40 hover:text-white/70 transition-colors flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Connection indicator */}
      <div className="fixed bottom-4 right-4 pointer-events-auto">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs ${
          isConnected ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
        }`}>
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400" : "bg-red-400"} animate-pulse`} />
          {isConnected ? "Live" : "Reconnecting..."}
        </div>
      </div>
    </div>
  );
}

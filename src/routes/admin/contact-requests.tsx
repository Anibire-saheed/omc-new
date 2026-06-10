import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/contact-requests")({
  component: AdminContactRequestsPage,
  head: () => ({ meta: [{ title: "Contact Requests — Admin Portal" }] }),
});

const messages = [
  {
    id: 1,
    name: "Aishat Bello",
    date: "May 8, 2026",
    body: "Assalamu Alaikum. I wanted to ask about the Taraweeh schedule for this Ramadan. Will there be separate rows for women, or is there a women's section at the back? Also, is there an exact time for Suhoor announcements? JazakAllah khair.",
    email: "aisha.bello@gmail.com",
    phone: "+234 803 112 4455",
    received: "April 26, 2026 at 10:14 AM",
    read: false,
  },
  {
    id: 2,
    name: "Bilal Usman",
    date: "May 8, 2026",
    body: "Good day. I would like to enquire about renting the mosque hall for a Walimah (wedding reception) in June 2026. Please let me know availability and pricing. Thank you.",
    email: "bilal.usman@gmail.com",
    phone: "+234 802 334 5566",
    received: "April 25, 2026 at 2:00 PM",
    read: true,
  },
  {
    id: 3,
    name: "Maryam Okonkwo",
    date: "May 8, 2026",
    body: "Salam. I saw the announcement for the new Saturday Islamic studies class for youth. My son is 14 years old and I would like to enrol him. What documents do I need to bring and is there a registration fee? Thank you.",
    email: "maryam.okonkwo@gmail.com",
    phone: "+234 807 445 6677",
    received: "April 24, 2026 at 9:30 AM",
    read: true,
  },
  {
    id: 4,
    name: "Ibrahim Suleiman",
    date: "May 8, 2026",
    body: "Alhamdulillah. I saw the announcement about sponsoring iftar for the community and I would like to sponsor one evening. Please let me know how to proceed and which dates are still available.",
    email: "ibrahim.suleiman@gmail.com",
    phone: "+234 806 556 7788",
    received: "April 23, 2026 at 5:15 PM",
    read: true,
  },
];

function AdminContactRequestsPage() {
  const [tab, setTab] = useState<"all" | "unread">("all");
  const [expanded, setExpanded] = useState<number | null>(messages[0].id);
  const [readState, setReadState] = useState<Record<number, boolean>>(
    Object.fromEntries(messages.map((m) => [m.id, m.read]))
  );

  const unreadCount = Object.values(readState).filter((v) => !v).length;
  const displayed = tab === "unread" ? messages.filter((m) => !readState[m.id]) : messages;

  function markRead(id: number) {
    setReadState((prev) => ({ ...prev, [id]: true }));
  }

  function markAllRead() {
    setReadState(Object.fromEntries(messages.map((m) => [m.id, true])));
  }

  return (
    <AdminLayout title="Contact Requests">
      <div className="flex items-center justify-between">
        <p className="text-sm text-primary font-medium">
          {messages.length} contact messages • {unreadCount} unread
        </p>
        <Button size="sm" variant="outline" onClick={markAllRead}>
          Mark all as read
        </Button>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setTab("all")}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            tab === "all" ? "bg-foreground text-background border-foreground" : "bg-background text-foreground/70 hover:bg-muted"
          }`}
        >
          All Messages
        </button>
        <button
          onClick={() => setTab("unread")}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            tab === "unread" ? "bg-foreground text-background border-foreground" : "bg-background text-foreground/70 hover:bg-muted"
          }`}
        >
          Unread
        </button>
      </div>

      <div className="mt-4 space-y-0 rounded-xl border bg-card overflow-hidden divide-y">
        {displayed.map((msg) => {
          const isOpen = expanded === msg.id;
          return (
            <div key={msg.id} className="px-5 py-4">
              <button
                className="flex w-full items-start justify-between gap-4 text-left"
                onClick={() => setExpanded(isOpen ? null : msg.id)}
              >
                <div>
                  <p className={`text-sm ${!readState[msg.id] ? "font-semibold" : "font-medium"}`}>
                    {msg.name} <span className="font-normal text-muted-foreground">• {msg.date}</span>
                  </p>
                  <p className="mt-1 text-sm text-foreground/80 line-clamp-2">{msg.body}</p>
                </div>
                {isOpen ? <ChevronUp className="h-4 w-4 flex-shrink-0 mt-0.5 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 flex-shrink-0 mt-0.5 text-muted-foreground" />}
              </button>

              {isOpen && (
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-medium text-foreground/60">Email address</p>
                    <p className="text-foreground/80">{msg.email}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground/60">Phone number</p>
                    <p className="text-foreground/80">{msg.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground/60">Received</p>
                    <p className="text-foreground/80">{msg.received}</p>
                  </div>
                  {!readState[msg.id] && (
                    <div className="col-span-3 flex justify-end">
                      <Button size="sm" variant="outline" onClick={() => markRead(msg.id)}>
                        Mark as read
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}

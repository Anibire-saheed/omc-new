import { Link } from "@tanstack/react-router";
import { RiHome4Line as Home } from "@remixicon/react";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 text-brand-brown">
            <Home className="h-5 w-5" />
            <span className="font-display text-lg font-bold">Omole Muslim Community</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-foreground">
            A digital home for our community, connecting us through faith and service.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/donate" className="hover:text-primary">
                Donate
              </Link>
            </li>
            <li>
              <Link to="/media" className="hover:text-primary">
                Media Library
              </Link>
            </li>
            <li>
              <Link to="/announcements" className="hover:text-primary">
                Announcements
              </Link>
            </li>
            <li>
              <Link to="/membership" className="hover:text-primary">
                Become a member
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>No. 74, Adeyemo Akaopo Street, Omole Estate Phase 1, Ikeja, Lagos.</li>
            <li>08026661945</li>

            <li>
              <Link
                to="/"
                hash="contact"
                className="text-primary underline-offset-4 hover:underline"
              >
                Send a message
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-5 text-center text-sm text-muted-foreground">
        © 2026 Omole Community Mosque. All rights reserved
      </div>
    </footer>
  );
}

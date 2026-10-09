import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { RiMore2Fill } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { demoPayments, formatAmount } from "@/lib/house-payments";
import { houseAccounts } from "@/lib/house-accounts";

export const Route = createFileRoute("/admin/donate")({
  component: HousePaymentsPage,
  head: () => ({ meta: [{ title: "House Donations — Admin Portal" }] }),
});

function HousePaymentDetails({
  house,
  menu = false,
}: {
  house: (typeof houseAccounts)[number];
  menu?: boolean;
}) {
  const link = (
    <Link
      to="/admin/donate/$houseId"
      params={{ houseId: house.id }}
      className={
        menu ? "" : "rounded-sm text-primary underline underline-offset-4 hover:text-primary/80"
      }
    >
      {menu ? "View payment details" : house.name}
    </Link>
  );
  if (!menu) return link;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Actions for ${house.name}`}>
          <RiMore2Fill className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>{link}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function HousePaymentsPage() {
  const [search, setSearch] = useState("");
  const paidHouses = houseAccounts.flatMap((house) => {
    const payments = demoPayments.filter((payment) => payment.houseId === house.id);
    if (!payments.length) return [];
    return [
      {
        ...house,
        total: payments.reduce((sum, payment) => sum + payment.amount, 0),
        count: payments.length,
      },
    ];
  });
  const visibleHouses = paidHouses.filter((house) =>
    house.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const total = paidHouses.reduce((sum, house) => sum + house.total, 0);

  return (
    <AdminLayout title="House Donations">
      {/* <div className="rounded-xl border border-brand-tan/30 bg-brand-cream p-4 text-sm text-brand-brown">
        <p className="font-semibold">Demo data</p>
        <p className="mt-1">
          These sample payments are for preview only and do not represent money received.
        </p>
      </div> */}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Houses paid", value: paidHouses.length },
          { label: "Total donations", value: formatAmount(total) },
          { label: "Payments received", value: demoPayments.length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-brand-brown">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-brand-brown">Houses that have paid</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Donation totals and payment counts for each house.
          </p>
        </div>
        <Input
          aria-label="Search houses"
          placeholder="Search houses…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="sm:max-w-64"
        />
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5">House</TableHead>
              <TableHead className="text-right">Total paid</TableHead>
              <TableHead className="text-right">Payments</TableHead>
              <TableHead className="pl-10 pr-5">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleHouses.map((house) => (
              <TableRow key={house.id}>
                <TableCell className="whitespace-nowrap py-5 pl-5 font-medium">
                  <HousePaymentDetails house={house} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-right font-semibold">
                  {formatAmount(house.total)}
                </TableCell>
                <TableCell className="text-right">{house.count}</TableCell>
                <TableCell className="pl-10 pr-5">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="secondary" className="whitespace-nowrap">
                      Paid
                    </Badge>
                    <HousePaymentDetails house={house} menu />
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {visibleHouses.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="py-12 text-center text-muted-foreground">
                  No houses match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
}

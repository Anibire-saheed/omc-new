import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminLayout } from "@/components/site/AdminLayout";
import { houseAccounts } from "@/lib/house-accounts";
import { demoPayments, formatAmount, formatDate } from "@/lib/house-payments";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

export const Route = createFileRoute("/admin/donate_/$houseId")({
  component: HousePaymentPage,
  head: () => ({ meta: [{ title: "Payment Details — Admin Portal" }] }),
});

function HousePaymentPage() {
  const { houseId } = Route.useParams();
  const house = houseAccounts.find((item) => item.id === houseId);
  const payments = demoPayments
    .filter((payment) => payment.houseId === houseId)
    .sort((a, b) => b.date.localeCompare(a.date));
  const total = payments.reduce((sum, payment) => sum + payment.amount, 0);
  return (
    <AdminLayout title="Payment Details">
      <Link to="/admin/donate" className="text-sm text-primary underline underline-offset-4">
        ← Back to house donations
      </Link>
      {house ? (
        <div className="mt-6 max-w-4xl space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-brand-brown">{house.name} payment history</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Demo payments, newest first. These records do not represent confirmed transfers.
            </p>
          </div>
          <div className="rounded-lg bg-brand-cream p-4">
            <p className="text-sm text-muted-foreground">Total paid</p>
            <p className="mt-1 text-2xl font-bold text-brand-brown">{formatAmount(total)}</p>
            <p className="mt-1 text-sm">
              {payments.length} payment{payments.length === 1 ? "" : "s"}
            </p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date paid</TableHead>
                <TableHead className="text-right">Amount paid</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="whitespace-nowrap">{formatDate(payment.date)}</TableCell>
                  <TableCell className="whitespace-nowrap text-right font-semibold">
                    {formatAmount(payment.amount)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {payments.length === 0 && (
            <p className="text-sm text-muted-foreground">No payments recorded for this house.</p>
          )}
        </div>
      ) : (
        <h1 className="mt-6 text-xl font-semibold">House not found</h1>
      )}
    </AdminLayout>
  );
}

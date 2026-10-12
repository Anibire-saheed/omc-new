import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RiUserLine as User } from "@remixicon/react";
import { cn } from "@/lib/utils";
import ethicaLogo from "@/assets/Ethica.svg";
import { houseAccounts } from "@/lib/house-accounts";

export const Route = createFileRoute("/donate")({
  component: DonatePage,
  head: () => ({
    meta: [
      { title: "Donate — OMC Portal" },
      {
        name: "description",
        content:
          "Donate, calculate Zakat, or pay membership dues to support Omole Community Mosque.",
      },
    ],
  }),
});

type Tab = "donate" | "zakat" | "membership";

function DonatePage() {
  const { hash } = useLocation();
  const initial: Tab =
    hash === "#zakat" ? "zakat" : hash === "#membership" ? "membership" : "donate";
  const [tab, setTab] = useState<Tab>(initial);
  return (
    <SiteLayout>
      <section className="mx-auto max-w-5xl px-6 pb-14 pt-6 text-center md:pt-14">
        <h1 className="font-display text-4xl font-bold text-brand-brown md:text-5xl">
          Support Our Community
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-brand-brown/80">
          Your contributions help maintain our mosque, support community programs, and serve those
          in need.
        </p>

        <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 border-b">
          {(["donate", "zakat", "membership"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "px-6 pb-3 pt-2 text-sm font-medium",
                tab === t
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t === "donate" && "Donate"}
              {t === "zakat" && "Calculate Zakat"}
              {t === "membership" && "Membership Dues"}
            </button>
          ))}
        </div>

        <div className="mt-10 text-left">
          {tab === "donate" && <DonateTab />}
          {tab === "zakat" && <ZakatTab />}
          {tab === "membership" && <MembershipTab />}
        </div>
      </section>
    </SiteLayout>
  );
}

const presetAmounts = [5000, 10000, 15000, 20000, 25000, 50000, 100000];

function DonationDialog({ account }: { account?: (typeof houseAccounts)[number] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="mt-6">Make Donation</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[80dvh] w-[calc(100%-2rem)] max-w-[554px] overflow-y-auto rounded-xl border-0  p-4 text-brand-brown sm:rounded-xl sm:p-">
        <div className="rounded-[32px] bg-background/60 px-5 py-10 text-center sm:px-10 sm:py-14">
          <DialogTitle className="text-2xl font-bold leading-tight tracking-normal sm:text-[32px]">
            Bank Transfer
          </DialogTitle>
          <img src={ethicaLogo} alt="Ethica" className="mx-auto mt-8 h-12 w-auto" />
          <DialogDescription className="mt-6 text-xl text-brand-brown sm:text-[28px] sm:leading-9">
            Ethica Microfinance Bank
          </DialogDescription>
          <dl className="mt-10 space-y-10 sm:mt-12">
            <div>
              <dt className="text-xl sm:text-[28px]">Account number:</dt>
              <dd
                className={cn(
                  "mt-3 font-bold",
                  account?.accountNumber ? "text-xl sm:text-2xl" : "text-lg",
                )}
              >
                {account?.accountNumber || "Account number not provided"}
              </dd>
            </div>
            <div>
              <dt className="text-xl sm:text-[28px]">Account name:</dt>
              <dd className="mt-3 text-xl font-bold sm:text-2xl">{account?.name || "-- -- --"}</dd>
            </div>
          </dl>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DonateTab() {
  const [amount, setAmount] = useState("");
  const [house, setHouse] = useState("none");
  const selectedAccount = houseAccounts.find((account) => account.id === house);
  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-brand-cream p-6 md:p-8">
      <div>
        <h3 className="text-lg font-bold">General Contribution.</h3>
        <p className="mt-1 text-sm">Make contributions to support the mosque and community.</p>
        <div className="mt-6 space-y-2">
          <Label htmlFor="donation-house">House Donation</Label>
          <select
            id="donation-house"
            value={house}
            onChange={(e) => setHouse(e.target.value)}
            className="h-11 w-full rounded-md border border-input bg-background px-4 text-sm"
          >
            <option value="none">Select</option>
            {houseAccounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name}
              </option>
            ))}
          </select>
          {/* <Label>Donation Amount (₦)</Label>
          <Input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="bg-background"
          />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {presetAmounts.map((p) => (
            <button
              key={p}
              onClick={() => setAmount(String(p))}
              className="rounded-md bg-background px-2 py-2 text-xs text-muted-foreground hover:text-foreground"
            >
              ₦{p.toLocaleString()}
            </button>
          ))}
        </div>
        <div className="mt-6 space-y-2">
          <Label>Dedication (Optional)</Label>
          <Input placeholder="In memory of... / In honor of ..." className="bg-background" />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Checkbox id="anon" defaultChecked />
          <Label htmlFor="anon" className="text-sm font-normal">
            I would like to remain anonymous
          </Label> */}
        </div>
        <DonationDialog account={selectedAccount} />
      </div>
    </div>
  );
}

function ZakatTab() {
  const [basis, setBasis] = useState("gold");
  const [v, setV] = useState({
    valueGoldSilver: 0,
    cash: 0,
    future: 0,
    loans: 0,
    business: 0,
    stock: 0,
    debtBorrowed: 0,
    debtBills: 0,
    debtWages: 0,
  });
  const num = (s: string) => Number(s) || 0;
  const totals = useMemo(() => {
    const assets = v.valueGoldSilver + v.cash + v.future + v.loans + v.business + v.stock;
    const debts = v.debtBorrowed + v.debtBills + v.debtWages;
    const net = Math.max(0, assets - debts);
    const zakat = net * 0.025;
    return { assets, debts, net, zakat };
  }, [v]);

  const field = (key: keyof typeof v, label: string) => (
    <div>
      <Label className="text-sm">{label}</Label>
      <Input
        type="number"
        placeholder="0.00"
        className="mt-1 bg-background"
        onChange={(e) => setV({ ...v, [key]: num(e.target.value) })}
      />
    </div>
  );

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="rounded-2xl bg-brand-cream p-6 md:col-span-2">
        <Label className="font-semibold">Calculation Basis</Label>
        <RadioGroup value={basis} onValueChange={setBasis} className="mt-2 flex gap-6">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="gold" id="gold" />
            <Label htmlFor="gold">Gold</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="silver" id="silver" />
            <Label htmlFor="silver">Silver</Label>
          </div>
        </RadioGroup>
        <div className="mt-4 flex items-center justify-between rounded-md bg-primary px-4 py-3 text-primary-foreground">
          <span className="font-medium">
            Nisab threshold for {basis === "gold" ? "Gold" : "Silver"}
          </span>
          <span className="font-bold">₦0.00</span>
        </div>

        <h3 className="mt-6 font-display text-xl font-bold text-primary">Assets</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {field("valueGoldSilver", "Value of Gold / Silver")}
          <div />
          {field("cash", "Cash and Bank Balance")}
          {field("future", "Deposited For Future purpose, e.g. Hajj")}
          {field("loans", "Given Out In Loans")}
          {field("business", "Business Investments, Shares, Savings")}
          {field("stock", "Value Of Stock")}
        </div>

        <h3 className="mt-8 font-display text-xl font-bold text-destructive">Debts</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {field("debtBorrowed", "Borrowed Money, Goods Bought On Credit")}
          {field("debtBills", "Taxes, Rent, Utility Bills Due Immediately")}
          {field("debtWages", "Wages Due To Employees")}
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-brand-cream p-6">
          <div className="flex items-center justify-between">
            <span>Total Assets</span>
            <span className="font-bold">₦{totals.assets.toFixed(2)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span>Debts</span>
            <span className="font-bold text-destructive">- ₦{totals.debts.toFixed(2)}</span>
          </div>
          <div className="my-4 border-t" />
          <div>Net Assets</div>
          <div className="text-xl font-bold">₦{totals.net.toFixed(2)}</div>
          {totals.net === 0 && (
            <p className="mt-2 text-xs text-primary">
              ⓘ Your net assets is below the nisab threshold
            </p>
          )}
          <div className="mt-4 rounded-lg bg-background p-4 text-center">
            <p className="text-sm font-medium">Zakat Amount (2.5%)</p>
            <p className="mt-1 text-2xl font-bold">₦{totals.zakat.toFixed(2)}</p>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Zakat is obligatory on every adult Muslim whose wealth reaches the Nisab threshold and
            has been in possession for one full lunar year.
          </p>
        </div>
        <div className="flex justify-center">
          <Button
            onClick={() =>
              setV({
                valueGoldSilver: 0,
                cash: 0,
                future: 0,
                loans: 0,
                business: 0,
                stock: 0,
                debtBorrowed: 0,
                debtBills: 0,
                debtWages: 0,
              })
            }
          >
            Reset Values
          </Button>
        </div>
      </div>
    </div>
  );
}

function MembershipTab() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl bg-brand-cream p-6 md:p-8">
      <div className="space-y-2">
        <Label>Membership Number</Label>
        <Input defaultValue="OMC-MEM-26" className="bg-background" />
      </div>
      <div className="mt-2 flex items-center gap-2 text-sm text-primary">
        <User className="h-4 w-4" /> Aminah Khalid
      </div>
      <div className="mt-6 space-y-2">
        <Label>Donation Amount (₦)</Label>
        <Input placeholder="₦10,000" className="bg-background" />
      </div>
      <DonationDialog />
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Not a member yet?{" "}
        <Link to="/membership" className="text-primary underline">
          Become one
        </Link>
        .
      </p>
    </div>
  );
}

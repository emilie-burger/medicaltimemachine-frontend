import { FormEvent, ReactNode, useEffect, useState } from "react";

type Page =
  | "dashboard"
  | "caveman-ancient-medicine"
  | "medieval-medicine"
  | "renaissance-breakthroughs"
  | "germ-theory"
  | "historical-breakthroughs"
  | "modern-medicine-technology"
  | "youth-child-health"
  | "myths-mistakes-remedies"
  | "neurodevelopment-disorders"
  | "get-involved";
type IconName =
  | "activity"
  | "arrow"
  | "book"
  | "calendar"
  | "check"
  | "clock"
  | "heart"
  | "home"
  | "leaf"
  | "lock"
  | "mail"
  | "menu"
  | "pill"
  | "shield"
  | "stethoscope"
  | "user"
  | "water"
  | "x"
  | "flame";

const icons: Record<IconName, ReactNode> = {
  activity: <><path d="M3 12h4l2-7 4 14 2-7h6" /></>,
  arrow: <><path d="m9 18 6-6-6-6" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  check: <><path d="m5 12 4 4L19 6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  flame: <><path d="M8.5 14.5A3.5 3.5 0 0 0 12 18a3.5 3.5 0 0 0 3.5-3.5c0-2.2-1.6-3.5-2.5-5.5-.5 1.5-1.4 2.2-2.1 2.8C9.8 12.8 8.5 13.3 8.5 14.5Z" /><path d="M12 22a8 8 0 0 0 8-8c0-4-2.5-6.5-5-9-.2 2-1.1 3.4-2.2 4.5C11.5 5.8 9.5 3.5 7 2c.4 3.5-3 6.5-3 12a8 8 0 0 0 8 8Z" /></>,
  heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
  leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5.5 18.2 3 19 2c.7 7.4-2.3 15.3-8 18Z" /><path d="M2 21c0-3 1.9-5.6 5-7" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  pill: <><path d="m10.5 20.5 10-10a5 5 0 0 0-7-7l-10 10a5 5 0 0 0 7 7Z" /><path d="m8.5 8.5 7 7" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  stethoscope: <>
    <path d="M6 3v7a6 6 0 0 0 12 0V3" />
    <path d="M6 7h12" />
    <path d="M10 18a2 2 0 0 1-2-2v-3" />
    <path d="M14 18a2 2 0 0 0 2-2v-3" />
    <path d="M10 11h4" />
    <circle cx="12" cy="18" r="3" />
  </>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  water: <><path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12Z" /></>,
  x: <><path d="m6 6 12 12M18 6 6 18" /></>,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${light ? "text-[#F4EBDD]" : "text-[#153B50]"}`}>
      <span className={`brand-mark ${light ? "brand-mark-light" : ""}`}>
        <Icon name="stethoscope" size={21} />
      </span>
      <span className="font-serif text-[22px] font-semibold tracking-[-0.02em]">Medical Time Machine</span>
    </div>
  );
}

function formatCurrentDate() {
  const date = new Date();
  const day = date.getDate();
  const suffix = day % 100 >= 11 && day % 100 <= 13
    ? "th"
    : ({ 1: "st", 2: "nd", 3: "rd" }[day % 10] ?? "th");
  const month = date.toLocaleDateString("en", { month: "long" });

  return `${date.toLocaleDateString("en", { weekday: "long" })}, ${day}${suffix} of ${month}`;
}

type StoredAccount = {
  email: string;
  firstName?: string;
  joinedAt?: string;
  salt: string;
  passwordHash: string;
  streakCount?: number;
  lastActiveDate?: string;
  lastVisitedPage?: string;
};

const ACCOUNT_STORAGE_KEY = "medical-time-machine.accounts.v1";
const AUTH_STORAGE_KEY = "medical-time-machine.session.v1";
const PASSWORD_HASH_ITERATIONS = 310_000;

function isStoredAccount(value: unknown): value is StoredAccount {
  return (
    typeof value === "object" &&
    value !== null &&
    "email" in value &&
    typeof value.email === "string" &&
    (!("firstName" in value) || typeof value.firstName === "string") &&
    (!("joinedAt" in value) ||
      (typeof value.joinedAt === "string" && !Number.isNaN(Date.parse(value.joinedAt)))) &&
    (!("streakCount" in value) ||
      (typeof value.streakCount === "number" && Number.isInteger(value.streakCount) && value.streakCount >= 0)) &&
    (!("lastActiveDate" in value) || typeof value.lastActiveDate === "string") &&
    (!("lastVisitedPage" in value) || typeof value.lastVisitedPage === "string") &&
    "salt" in value &&
    typeof value.salt === "string" &&
    "passwordHash" in value &&
    typeof value.passwordHash === "string"
  );
}

function loadAccounts(): StoredAccount[] {
  let serialized: string | null;
  try {
    serialized = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
  } catch {
    throw new Error("Browser storage is unavailable. Enable storage and try again.");
  }

  if (!serialized) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    throw new Error("Saved account data could not be read.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isStoredAccount)) {
    throw new Error("Saved account data is invalid.");
  }

  return parsed;
}

function saveAccounts(accounts: StoredAccount[]) {
  try {
    window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    throw new Error("Your account could not be saved in this browser. Check available storage and try again.");
  }
}

function saveLastVisitedPage(email: string, page: Page) {
  const accounts = loadAccounts();
  const accountIndex = accounts.findIndex((account) => account.email === email);
  if (accountIndex < 0) return;

  accounts[accountIndex] = { ...accounts[accountIndex], lastVisitedPage: page };
  saveAccounts(accounts);
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function recordAccountLogin(email: string) {
  const accounts = loadAccounts();
  const accountIndex = accounts.findIndex((account) => account.email === email);
  if (accountIndex < 0) throw new Error("Your account could not be found in this browser.");

  const account = accounts[accountIndex];
  const today = localDateKey();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const lastActiveDate = account.lastActiveDate;
  const streakCount = lastActiveDate === today
    ? account.streakCount ?? 1
    : lastActiveDate === localDateKey(yesterday)
      ? (account.streakCount ?? 0) + 1
      : 1;

  accounts[accountIndex] = { ...account, streakCount, lastActiveDate: today };
  saveAccounts(accounts);
  return streakCount;
}

function encodeBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return window.btoa(binary);
}

async function hashPassword(password: string, salt?: string) {
  if (!window.crypto?.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser.");
  }

  const saltBytes = salt
    ? Uint8Array.from(window.atob(salt), (character) => character.charCodeAt(0))
    : window.crypto.getRandomValues(new Uint8Array(16));
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derivedBits = await window.crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: saltBytes, iterations: PASSWORD_HASH_ITERATIONS, hash: "SHA-256" },
    key,
    256,
  );

  return { salt: salt ?? encodeBase64(saltBytes), passwordHash: encodeBase64(new Uint8Array(derivedBits)) };
}

function hashesMatch(first: string, second: string): boolean {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index += 1) {
    difference |= first.charCodeAt(index) ^ second.charCodeAt(index);
  }
  return difference === 0;
}

async function createLocalAccount(firstName: string, email: string, password: string): Promise<StoredAccount> {
  const normalizedFirstName = firstName.trim();
  if (!normalizedFirstName) {
    throw new Error("Enter your first name.");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const accounts = loadAccounts();
  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error("An account with that email already exists in this browser.");
  }

  const credentials = await hashPassword(password);
  const account = {
    firstName: normalizedFirstName,
    email: normalizedEmail,
    joinedAt: new Date().toISOString(),
    ...credentials,
  };
  saveAccounts([...accounts, account]);
  return account;
}

async function verifyLocalAccount(email: string, password: string): Promise<StoredAccount> {
  const normalizedEmail = email.trim().toLowerCase();
  const account = loadAccounts().find((savedAccount) => savedAccount.email === normalizedEmail);
  if (!account) throw new Error("Email or password is incorrect.");

  const credentials = await hashPassword(password, account.salt);
  if (!hashesMatch(credentials.passwordHash, account.passwordHash)) {
    throw new Error("Email or password is incorrect.");
  }

  return account;
}

function Login({
  onLogin,
  onCreateAccount,
}: {
  onLogin: (email: string, password: string) => Promise<void>;
  onCreateAccount: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await onLogin(email, password);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4EBDD] lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden overflow-hidden bg-[#153B50] p-12 text-[#F4EBDD] lg:flex lg:flex-col">
        <div className="absolute -left-36 bottom-[-260px] h-[560px] w-[560px] rounded-full border border-[#153B50]/10" />
        <div className="absolute -left-20 bottom-[-200px] h-[420px] w-[420px] rounded-full border border-[#153B50]/10" />
        <Brand light />
        <div className="relative my-auto max-w-[610px] px-[5%]">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6B85C] text-[#153B50]">
            <Icon name="stethoscope" size={30} />
          </div>
          <h1 className="font-serif text-6xl leading-[1.07] tracking-[-0.04em]">
            Discover now
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[#F4EBDD]">
            Unlock the stories behind medicine&apos;s greatest discoveries. Sign in to explore the people, practices and breakthroughs that changed healthcare throughout history.
          </p>
        </div>
        <div className="relative flex items-center gap-3 text-sm text-[#F4EBDD]">
          <Icon name="shield" size={18} />
          <span>Information on this website is trusted.</span>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-[460px]">
          <div className="mb-12 lg:hidden"><Brand /></div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#283746]">Welcome back</p>
          <h2 className="font-serif text-[42px] leading-tight text-[#153B50] sm:text-5xl">Sign in to learn more</h2>
          <p className="mt-4 text-[#283746]">Access useful material on the history of medicine.</p>

          <form onSubmit={submit} className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#153B50]">Email address</span>
              <span className="input-shell">
                <Icon name="mail" size={19} />
                <input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 flex items-center justify-between text-sm font-semibold text-[#153B50]">
                <span>Password</span>
                <button type="button" className="text-[#153B50] hover:underline">Forgot password?</button>
              </span>
              <span className="input-shell">
                <Icon name="lock" size={19} />
                <input required type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
                <button
                  type="button"
                  className="text-xs font-bold uppercase tracking-wider text-[#283746]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            {error && <p className="text-sm text-[#D96C59]" role="alert">{error}</p>}
            <button className="primary-button mt-2 w-full disabled:cursor-wait disabled:opacity-70" type="submit" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"} <Icon name="arrow" size={18} />
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-[#283746]">
            New to Medical Time Machine? <button type="button" onClick={onCreateAccount} className="font-semibold text-[#153B50] hover:underline">Create an account</button>
          </p>
          <p className="mt-12 text-center text-xs leading-5 text-[#283746]">
            For educational purposes only. Always consult a qualified healthcare professional for medical advice.
          </p>
        </div>
      </section>
    </main>
  );
}

function CreateAccount({
  onCreateAccount,
  onBackToLogin,
}: {
  onCreateAccount: (firstName: string, email: string, password: string) => Promise<void>;
  onBackToLogin: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await onCreateAccount(firstName, email, password);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to create your account.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4EBDD] lg:grid lg:grid-cols-[1.08fr_0.92fr]">
      <section className="relative hidden overflow-hidden bg-[#153B50] p-12 text-[#F4EBDD] lg:flex lg:flex-col">
        <div className="absolute -left-36 bottom-[-260px] h-[560px] w-[560px] rounded-full border border-[#153B50]/10" />
        <div className="absolute -left-20 bottom-[-200px] h-[420px] w-[420px] rounded-full border border-[#153B50]/10" />
        <Brand light />
        <div className="relative my-auto max-w-[610px] px-[5%]">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6B85C] text-[#153B50]">
            <Icon name="stethoscope" size={30} />
          </div>
          <h1 className="font-serif text-6xl leading-[1.07] tracking-[-0.04em]">Start exploring.</h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[#283746]">
            Create an account to explore the people, practices, and discoveries that shaped medicine.
          </p>
        </div>
        <div className="relative flex items-center gap-3 text-sm text-[#283746]">
          <Icon name="shield" size={18} />
          <span>Your account is saved in this browser only.</span>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-12">
        <div className="w-full max-w-[460px]">
          <div className="mb-12 lg:hidden"><Brand /></div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#283746]">Join us</p>
          <h2 className="font-serif text-[42px] leading-tight text-[#153B50] sm:text-5xl">Create your account</h2>
          <p className="mt-4 text-[#283746]">Enter your email and choose a password to get started.</p>

          <form onSubmit={submit} className="mt-10 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#153B50]">First name</span>
              <span className="input-shell">
                <Icon name="user" size={19} />
                <input required autoComplete="given-name" maxLength={80} value={firstName} onChange={(event) => setFirstName(event.target.value)} />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#153B50]">Email address</span>
              <span className="input-shell">
                <Icon name="mail" size={19} />
                <input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#153B50]">Password</span>
              <span className="input-shell">
                <Icon name="lock" size={19} />
                <input required minLength={8} type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
              </span>
              <span className="mt-2 block text-xs text-[#283746]">Use at least 8 characters.</span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#153B50]">Re-enter password</span>
              <span className="input-shell">
                <Icon name="lock" size={19} />
                <input required minLength={8} type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
                <button type="button" className="text-xs font-bold uppercase tracking-wider text-[#283746]" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            {error && <p className="text-sm text-[#D96C59]" role="alert">{error}</p>}
            <p className="text-xs leading-5 text-[#283746]">
              This demo saves your account on this browser and device only. Passwords are stored as salted hashes, not plaintext.
            </p>
            <button className="primary-button mt-2 w-full disabled:cursor-wait disabled:opacity-70" type="submit" disabled={submitting}>
              {submitting ? "Creating account..." : "Create account"} <Icon name="arrow" size={18} />
            </button>
          </form>
          <p className="mt-8 text-center text-sm text-[#283746]">
            Already have an account? <button type="button" onClick={onBackToLogin} className="font-semibold text-[#153B50] hover:underline">Sign in</button>
          </p>
        </div>
      </section>
    </main>
  );
}

const navItems: { page: Page; label: string; icon: IconName; image?: string; summary?: string; containImage?: boolean }[] = [
  { page: "dashboard", label: "Overview", icon: "home" },
  { page: "caveman-ancient-medicine", label: "Caveman & Ancient Medicine", icon: "book", image: "/ancient_remedies_high_res.jpg", summary: "Explore how early communities used plants, tools, observation, and shared knowledge to care for illness and injury." },
  { page: "medieval-medicine", label: "Medieval Medicine", icon: "book", image: "/old_wives_tales_high_res.png", summary: "Discover medieval healers, the Black Death, barber-surgeons, and beliefs that shaped care." },
  { page: "renaissance-breakthroughs", label: "Renaissance Breakthroughs", icon: "activity", image: "/anatomical_drawing.webp", summary: "See how anatomy, observation, and experimentation began to reshape medical understanding." },
  { page: "germ-theory", label: "Germ Theory", icon: "shield", image: "/old_wives_tales_high_res.png", summary: "Follow the evidence linking microorganisms to disease and transforming hygiene, surgery, and public health." },
  { page: "historical-breakthroughs", label: "Historical breakthroughs", icon: "book", image: "/willow.webp", summary: "Trace the discoveries and new evidence that helped shape modern medicines and healthcare." },
  { page: "modern-medicine-technology", label: "Modern Medicine and Technology", icon: "pill", image: "/doctor_monkey_transparent.png", summary: "Learn how medicines work in the body and how new treatments are researched and tested.", containImage: true },
  { page: "youth-child-health", label: "Youth/Child health today", icon: "heart", image: "/doctor_monkey_transparent.png", summary: "Explore pediatrics, prevention, and age-appropriate care for children and young people.", containImage: true },
  { page: "myths-mistakes-remedies", label: "Myths, mistakes and weird remedies", icon: "activity", image: "/wormwood_high_res.jpg", summary: "Take a critical look at unusual historical treatments and what evidence taught medicine." },
  { page: "neurodevelopment-disorders", label: "Neurodevelopment disorders in youth/children", icon: "user", image: "/doctor_monkey_transparent.png", summary: "Learn about neurodevelopmental conditions and the importance of respectful, informed support.", containImage: true },
  { page: "get-involved", label: "Get involved", icon: "arrow", image: "/ancient_remedies_high_res.jpg", summary: "Explore reliable sources, ask questions, and share ideas for future topics." },
];

function Shell({
  page,
  setPage,
  firstName,
  joinedAt,
  onLogout,
  children,
}: {
  page: Page;
  setPage: (page: Page) => void;
  firstName: string;
  joinedAt?: string;
  onLogout: () => void;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [todayLabel, setTodayLabel] = useState(formatCurrentDate);

  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 0);
    const timeoutId = window.setTimeout(
      () => setTodayLabel(formatCurrentDate()),
      nextMidnight.getTime() - now.getTime(),
    );

    return () => window.clearTimeout(timeoutId);
  }, [todayLabel]);

  return (
    <div className="min-h-screen bg-[#F4EBDD] text-[#153B50]">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="flex items-center justify-between">
          <Brand light />
          <button className="text-[#F4EBDD]/70 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>
        <nav className="mt-6 min-h-0 flex-1 space-y-2 overflow-y-auto">
          <p className="mb-4 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4EBDD]/45">Medicine history</p>
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => { setPage(item.page); setMenuOpen(false); }}
              className={`nav-item whitespace-normal leading-5 ${page === item.page ? "nav-item-active" : ""}`}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-white/[0.07] p-4">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6B85C] font-serif font-bold text-[#153B50]">{firstName.charAt(0).toUpperCase()}</div>
            <div>
              <p className="text-sm font-semibold text-[#F4EBDD]">{firstName}</p>
              <p className="text-xs text-[#F4EBDD]/50">Personal account</p>
            </div>
          </div>
          <button onClick={onLogout} className="text-xs font-semibold text-[#F4EBDD]/60 transition hover:text-[#F4EBDD]">Sign out</button>
        </div>
      </aside>
      {menuOpen && <button className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close menu" />}
      <div className="lg:pl-[270px]">
        <header className="flex h-20 items-center justify-between border-b border-[#153B50] bg-[#F4EBDD]/90 px-5 backdrop-blur sm:px-9">
          <button className="text-[#153B50] lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Icon name="menu" size={25} />
          </button>
          <p className="hidden text-sm text-[#283746] sm:block">{todayLabel}</p>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{firstName}</p>
              <p className="text-xs text-[#283746]">
                {joinedAt
                  ? `Member since ${new Date(joinedAt).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}`
                  : "Join date unavailable"}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4EBDD] text-sm font-bold">{firstName.charAt(0).toUpperCase()}</div>
          </div>
        </header>
        <main className="mx-auto max-w-[1250px] p-5 sm:p-9 lg:p-10">{children}</main>
      </div>
    </div>
  );
}

function Dashboard({
  navigate,
  firstName,
  isNewUser,
  streakCount,
  lastVisitedPage,
}: {
  navigate: (page: Page) => void;
  firstName: string;
  isNewUser: boolean;
  streakCount: number;
  lastVisitedPage?: Page;
}) {
  const lastVisitedTopic = navItems.find((item) => item.page === lastVisitedPage);

  return (
    <>
      <h1 className="page-title mb-6">{isNewUser ? "Welcome" : "Welcome back"}, {firstName}</h1>
      <section className="mb-6 grid grid-cols-[86px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(130px,190px)_minmax(0,1fr)] sm:gap-5" aria-label="Your learning activity">
        <img
          src="/monkey_waving.png"
          alt="A waving cartoon monkey"
          className="mx-auto w-full max-w-[190px] object-contain"
        />
        <div className="grid min-w-0 gap-3">
          <div className="monkey-speech-bubble monkey-speech-bubble-streak rounded-2xl bg-[#153B50] p-3.5 text-[#F4EBDD] sm:p-5" aria-label="Daily login streak">
            <p className="text-xs font-semibold text-[#E6B85C] sm:text-sm">Daily streak</p>
            <p className="mt-1 font-serif text-xl leading-tight sm:text-2xl">{streakCount} {streakCount === 1 ? "day" : "days"} in a row</p>
            <p className="mt-1 text-xs text-[#F4EBDD]/75 sm:text-sm">Log in tomorrow to keep it going.</p>
          </div>
          {!isNewUser && lastVisitedTopic && (
            <button
              type="button"
              onClick={() => navigate(lastVisitedTopic.page)}
              className="monkey-speech-bubble monkey-speech-bubble-resume flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-[#82B7A5] bg-[#F4EBDD] p-3.5 text-left transition hover:bg-[#82B7A5]/15 sm:gap-4 sm:p-5"
            >
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-[#283746] sm:text-sm">Pick up where you left off</span>
                <span className="mt-1 block font-serif text-base leading-tight text-[#153B50] sm:text-xl">{lastVisitedTopic.label}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#153B50] sm:gap-2 sm:text-sm">
                Continue <Icon name="arrow" size={18} />
              </span>
            </button>
          )}
        </div>
      </section>
      <article className="content-card">
        <div className="card-heading">
          <div><p className="eyebrow">Explore history</p><h2 className="section-title">Medicine through the ages</h2></div>
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {navItems.filter((item) => item.page !== "dashboard").map((item) => (
          <li key={item.page}>
            <button
              type="button"
              onClick={() => navigate(item.page)}
              className="topic-tile group relative isolate flex aspect-[5/4] w-full overflow-hidden rounded-xl border border-[#153B50] bg-[#153B50] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B50]"
            >
              <img
                src={item.image}
                alt=""
                className={`topic-tile-image absolute inset-0 h-full w-full ${item.containImage ? "object-contain p-5" : "object-cover"}`}
              />
              <span className="topic-tile-base-title absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#153B50]/90 to-transparent px-4 pb-4 pt-12 font-serif text-lg leading-tight text-white transition-opacity sm:text-xl">
                {item.label}
              </span>
              <span className="topic-tile-overlay absolute inset-0 z-20 flex flex-col justify-end bg-[#153B50]/75 p-4 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-5">
                <span className="font-serif text-lg leading-tight sm:text-xl">{item.label}</span>
                <span className="mt-2 text-sm leading-5 text-white/90">{item.summary}</span>
              </span>
            </button>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
}

function Medications() {
  const safety = [
    ["Small molecules", "Compact chemical compounds can enter cells and interact with proteins, enzymes, or receptors inside the body."],
    ["Biologic medicines", "Larger, complex medicinesÃ¢â‚¬â€such as antibodies and proteinsÃ¢â‚¬â€are commonly produced using living cells."],
    ["Vaccines", "Vaccines train the immune system to recognize a specific threat before it causes serious disease."],
    ["Gene and cell therapies", "Newer approaches may add genetic instructions or modify cells to address the source of a condition."],
  ];
  return (
    <>
      <section className="page-hero">
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow !text-[#E6B85C]">The science of medicine</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-[#F4EBDD] sm:text-5xl">How medicines work in the body.</h1>
          <p className="mt-5 max-w-xl leading-7 text-[#283746]">Medicines use many different biological pathways to prevent disease, relieve symptoms, or address an underlying cause.</p>
        </div>
        <div className="hero-symbol"><Icon name="pill" size={52} /></div>
      </section>

      <section className="mt-8 grid gap-7 lg:grid-cols-[1.35fr_0.65fr]">
        <article className="content-card">
          <p className="eyebrow">Major categories</p>
          <h2 className="section-title mt-2">Different forms of modern medicine</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {safety.map(([title, text], index) => (
              <div key={title} className="rounded-2xl border border-[#153B50] p-5">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EBDD] text-sm font-bold text-[#153B50]">0{index + 1}</div>
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
              </div>
            ))}
          </div>
        </article>
        <aside className="space-y-6">
          <article className="content-card border-l-4 border-l-[#E6B85C]">
            <Icon name="shield" size={26} />
            <h3 className="mt-4 font-serif text-2xl">Targets and receptors</h3>
            <p className="mt-3 text-sm leading-6 text-[#283746]">Many medicines work by binding to a precise biological target, much like a key fitting a lock.</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#283746]">
              <li><strong>Agonists</strong> activate a receptor.</li>
              <li><strong>Antagonists</strong> block a receptor.</li>
              <li><strong>Enzyme inhibitors</strong> slow a chemical reaction.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#F4EBDD] p-7">
            <p className="text-sm font-bold text-[#153B50]">The dose matters</p>
            <p className="mt-2 text-sm leading-6 text-[#283746]">Pharmacology studies how a medicine moves through the body and how its concentration influences both intended effects and side effects.</p>
          </article>
        </aside>
      </section>
      <p className="medical-note">This overview simplifies complex areas of pharmacology and is provided for general education.</p>
    </>
  );
}

function Wellness() {
  const ranges = [
    { label: "Discovery", value: "Researchers identify a biological target", color: "bg-[#82B7A5]" },
    { label: "Preclinical research", value: "Candidates are studied in laboratories", color: "bg-[#E6B85C]" },
    { label: "Clinical trials", value: "Safety and effectiveness are evaluated", color: "bg-[#E6B85C]" },
    { label: "Regulatory review", value: "Independent experts review the evidence", color: "bg-[#E6B85C]" },
  ];
  return (
    <>
      <section className="mb-10 max-w-3xl">
        <p className="eyebrow">Medicine development Ã‚Â· Research</p>
        <h1 className="page-title mt-3">From scientific idea to approved medicine</h1>
        <p className="mt-5 text-lg leading-8 text-[#283746]">Developing a medicine is a long, evidence-led process. Researchers test each candidate in stages to understand its quality, safety, and effectiveness.</p>
      </section>

      <section className="grid gap-7 lg:grid-cols-[1fr_0.85fr]">
        <article className="content-card">
          <h2 className="section-title">The development pathway</h2>
          <p className="mt-4 leading-7 text-[#283746]">
            Before a medicine reaches a pharmacy, scientists gather extensive evidence. Only a small fraction of early candidates complete every stage, and monitoring continues after approval.
          </p>
          <div className="mt-7 overflow-hidden rounded-2xl border border-[#153B50]">
            {ranges.map((range) => (
              <div key={range.label} className="grid grid-cols-[1fr_1.2fr] items-center border-b border-[#153B50] px-5 py-4 last:border-0">
                <span className="flex items-center gap-3 text-sm font-semibold"><i className={`h-2.5 w-2.5 rounded-full ${range.color}`} />{range.label}</span>
                <span className="text-sm text-[#283746]">{range.value}</span>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-3xl bg-[#153B50] p-7 text-[#F4EBDD] sm:p-9">
          <span className="icon-box bg-white/10 text-[#E6B85C]"><Icon name="heart" /></span>
          <h2 className="mt-6 font-serif text-3xl">Three phases of clinical trials</h2>
          <div className="mt-6 space-y-5">
            {[
              ["Phase I", "A small group helps researchers study safety and dosage."],
              ["Phase II", "Researchers explore effectiveness and common side effects."],
              ["Phase III", "Larger groups provide evidence about benefits and risks."],
            ].map(([title, text]) => (
              <div key={title} className="flex gap-3 border-t border-[#153B50]/10 pt-5 first:border-0 first:pt-0">
                <span className="mt-0.5 text-[#E6B85C]"><Icon name="check" size={18} /></span>
                <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#F4EBDD]/60">{text}</p></div>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="content-card mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="eyebrow">After approval</p>
          <h2 className="mt-2 font-serif text-2xl">Safety monitoring never stops</h2>
          <p className="mt-2 text-sm text-[#283746]">Researchers and regulators continue reviewing real-world reports to identify rare or long-term effects.</p>
        </div>
        <button className="secondary-button shrink-0"><Icon name="book" size={18} /> Explore trial phases</button>
      </section>
      <p className="medical-note">Development pathways and regulatory requirements vary by medicine type and country. This page presents a general overview.</p>
    </>
  );
}

type HistoryTopicPageId = Exclude<Page, "dashboard" | "historical-breakthroughs" | "modern-medicine-technology">;

const historyTopicDetails: Record<HistoryTopicPageId, { title: string; description: string }> = {
  "caveman-ancient-medicine": {
    title: "Caveman & Ancient Medicine",
    description: "Explore how early communities used observation, plants, tools, and shared knowledge to care for illness and injury.",
  },
  "medieval-medicine": {
    title: "Medieval Medicine",
    description: "Learn how medical care in the medieval world was shaped by tradition, religious institutions, trade, and emerging medical texts.",
  },
  "renaissance-breakthroughs": {
    title: "Renaissance Breakthroughs",
    description: "Discover how renewed study of anatomy, observation, and experimentation began to reshape medical understanding.",
  },
  "germ-theory": {
    title: "Germ Theory",
    description: "Follow the evidence that connected microorganisms with disease and changed hygiene, surgery, and public health.",
  },
  "youth-child-health": {
    title: "Youth/Child health today",
    description: "Explore how pediatrics, prevention, and age-appropriate care support the health and development of children and young people.",
  },
  "myths-mistakes-remedies": {
    title: "Myths, mistakes and weird remedies",
    description: "Take a critical look at unusual historical treatments and how evidence has helped medicine learn from past mistakes.",
  },
  "neurodevelopment-disorders": {
    title: "Neurodevelopment disorders in youth/children",
    description: "Learn about neurodevelopmental conditions in children and young people, including the importance of respectful language and qualified professional support.",
  },
  "get-involved": {
    title: "Get involved",
    description: "Help share the history of medicine by exploring reliable sources, asking questions, and contributing ideas for future topics.",
  },
};

function RenaissanceMedicineContent() {
  return (
    <>
      <section className="mb-8 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="max-w-3xl">
          <p className="eyebrow">History of medicine</p>
          <h1 className="page-title mt-3">Renaissance Medicine: New Discoveries and Developments in Medical Science</h1>
          <p className="mt-5 text-lg leading-8 text-[#283746]">
            Explore how new ideas in surgery, anatomy, scientific observation, and technology changed medical understanding.
          </p>
        </div>
        <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E6B85C]/20">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/2/23/Leonardo_da_Vinci_-_RCIN_912627%2C_Recto_Miscellaneous_anatomical_studies.jpg"
            alt="Leonardo da Vinci's anatomical studies of legs, skull, and internal organs"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-[#153B50]/85 px-4 py-3 text-xs leading-5 text-white sm:text-sm">
            Leonardo da Vinci, <em>Miscellaneous Anatomical Studies</em>, c. 1485–90. Public domain via Wikimedia Commons.
          </figcaption>
        </figure>
      </section>

      <div className="grid gap-5">
        <article className="content-card">
          <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <img src="/monkey_clipboard.webp" alt="A cartoon monkey holding a clipboard and presenting the video" className="mb-4 mx-auto w-36 object-contain sm:w-44" />
              <p className="eyebrow">Watch · 4 min 43 sec</p>
              <h2 className="section-title mt-2">Vesalius, Paré and Harvey</h2>
              <p className="mt-3 text-sm leading-6 text-[#283746]">
                Meet three medical pioneers in this animated BBC Bitesize explainer, made for learners aged 14–16.
              </p>
              <a
                href="https://www.youtube.com/watch?v=walfj2dpU-E"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#153B50] underline underline-offset-4"
              >
                Watch on YouTube <Icon name="arrow" size={17} />
              </a>
            </div>
            <video className="aspect-video w-full rounded-xl bg-[#153B50]" controls preload="metadata" aria-label="Video about medieval medicine">
              <source src="/medival_people_medicine.mp4" type="video/mp4" />
              Your browser does not support the video element.
            </video>
          </div>
        </article>

        <article className="content-card">
          <p className="eyebrow">14th to 17th centuries</p>
          <h2 className="section-title mt-2">How Did Medicine Develop During the Renaissance?</h2>
          <p className="mt-4 text-sm leading-7 text-[#283746]">
          During the Renaissance, doctors, scientists, and artists explored new ways to understand the human body. People began questioning traditional medical beliefs and using observation, dissection, and experimentation to investigate how the body worked. Developments in surgery, anatomy, illustration, microscopy, and chemical medicines gradually changed ideas about illness and treatment.
          </p>
        </article>

        <article className="content-card">
          <p className="eyebrow">Surgery</p>
          <h2 className="section-title mt-2">The Development of Surgery</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            Surgery had existed for thousands of years, but Renaissance surgeons developed techniques to treat injuries and control bleeding. Ambroise Paré (1510–1590) helped improve surgical practice and challenged some harsh treatments of the time.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold text-[#153B50]">Ligatures</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Paré used threads to tie blood vessels and control bleeding during operations, reducing reliance on older methods such as cauterizing wounds.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#153B50]">Gunshot wounds</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Some surgeons treated gunshot wounds with boiling oil. Paré questioned this approach and used gentler dressings when he ran out of oil during a campaign.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#153B50]">Improved techniques</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Closer study of anatomy helped surgeons understand injuries and carry out procedures with greater skill, though surgery remained risky.</p>
            </div>
          </div>
        </article>

        <article className="content-card">
          <p className="eyebrow">Anatomy</p>
          <h2 className="section-title mt-2">Dissection and the Study of Human Anatomy</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            Dissection allowed doctors to examine organs, muscles, bones, and other structures directly instead of relying entirely on inherited teachings. Comparing observation with older accounts helped identify and correct errors that had been repeated for centuries.
          </p>
          <h3 className="mt-5 font-semibold text-[#153B50]">Andreas Vesalius</h3>
          <p className="mt-2 text-sm leading-6 text-[#283746]">
            In 1543, Vesalius published <em>De humani corporis fabrica</em> (often translated as <em>The Fabric of the Human Body</em>), with detailed descriptions and illustrations of human anatomy. His work challenged traditional ideas and helped make direct anatomical study an important part of medical education.
          </p>
        </article>

        <article className="content-card">
          <p className="eyebrow">Observation and illustration</p>
          <h2 className="section-title mt-2">Leonardo da Vinci’s Anatomical Drawings</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            Leonardo da Vinci dissected human bodies to investigate how structures were connected and how they worked. He produced detailed studies of muscles, bones, organs, and the heart, combining careful observation with artistic skill.
          </p>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-[#283746] sm:grid-cols-3">
            <li><strong className="text-[#153B50]">Detailed records:</strong> his illustrations captured body structures with remarkable detail for the period.</li>
            <li><strong className="text-[#153B50]">Movement:</strong> his studies explored how muscles and bones work together.</li>
            <li><strong className="text-[#153B50]">Art and science:</strong> drawing helped record observations and communicate complex anatomy.</li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-[#283746]">Many of his anatomical studies were not published during his lifetime, but they remain an important record in the history of medical science.</p>
        </article>

        <article className="content-card">
          <p className="eyebrow">New technology</p>
          <h2 className="section-title mt-2">The Invention of the Microscope</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            The compound microscope is commonly credited to Zacharias Janssen and his father around 1590, although the instrument’s early history is uncertain. Microscopes opened up a world too small to see with the naked eye. Some of their most influential biological observations came in the decades after the Renaissance.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-[#153B50]">Robert Hooke, 1665</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Examining cork through a microscope, Hooke described tiny compartments that reminded him of small rooms and named them “cells.”</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#153B50]">Antonie van Leeuwenhoek</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">By improving lenses and microscopy, van Leeuwenhoek became one of the first people to observe living microorganisms, including bacteria.</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[#283746]">These discoveries helped build understanding of cells and microorganisms and later contributed to microbiology and modern medicine.</p>
        </article>

        <article className="content-card">
          <p className="eyebrow">Chemical medicine</p>
          <h2 className="section-title mt-2">Chemical and Mineral-Based Medicines</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            Some medical thinkers explored chemical and mineral treatments alongside traditional herbal remedies. Paracelsus (1493–1541) argued that particular substances could be used to treat illness and that their effects depended on how they were prepared and used.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <h3 className="font-semibold text-[#153B50]">Mercury</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Mercury was historically used in attempts to treat syphilis. It is highly poisonous and can cause severe harm.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#153B50]">Sulphur</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Sulphur was used in some historical treatments for skin conditions and other illnesses.</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#153B50]">A new approach</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">Paracelsus encouraged investigation of substances and their effects, ideas that helped influence chemical medicine and toxicology.</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[#283746]">These are historical examples, not treatments to use today. Some substances used at the time were dangerous or ineffective.</p>
        </article>

        <article className="content-card">
          <p className="eyebrow">A changing approach</p>
          <h2 className="section-title mt-2">How Medical Knowledge Developed</h2>
          <div className="mt-4 grid items-center gap-6 md:grid-cols-[1fr_0.8fr]">
            <ul className="grid gap-3 text-sm leading-6 text-[#283746] sm:grid-cols-2">
              <li><strong className="text-[#153B50]">Observation:</strong> studying the body closely to understand how it worked.</li>
              <li><strong className="text-[#153B50]">Dissection:</strong> examining human anatomy directly.</li>
              <li><strong className="text-[#153B50]">Experimentation:</strong> investigating treatments and the effects of substances.</li>
              <li><strong className="text-[#153B50]">Scientific illustrations:</strong> recording and sharing anatomical observations.</li>
              <li><strong className="text-[#153B50]">New technology:</strong> using microscopes to study objects too small to see unaided.</li>
            </ul>
            <figure>
              <img
                src="/ancient_remedies_high_res.jpg"
                alt="An ornate cover of an early medical text"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="mt-2 text-xs leading-5 text-[#283746]">
                Medical texts helped preserve and pass on observations across generations.
              </figcaption>
            </figure>
          </div>
        </article>

        <article className="content-card">
          <p className="eyebrow">Key contributions</p>
          <h2 className="section-title mt-2">Why Was the Renaissance Important for Medicine?</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#283746]">
            <li>Dissection improved knowledge of human anatomy.</li>
            <li>Surgeons such as Ambroise Paré developed and shared new techniques.</li>
            <li>Leonardo da Vinci’s drawings recorded detailed anatomical observations.</li>
            <li>Microscopes made cells and microorganisms observable in later generations.</li>
            <li>Paracelsus and others encouraged new approaches to chemical medicines.</li>
          </ul>
        </article>

        <article className="content-card">
          <p className="eyebrow">Lasting influence</p>
          <h2 className="section-title mt-2">The Legacy of Renaissance Medicine</h2>
          <p className="mt-3 leading-7 text-[#283746]">
            Renaissance medicine helped lay foundations for modern medical science by encouraging people to question inherited beliefs, investigate the body, and search for new treatments. Many treatments remained dangerous or ineffective, but observation, experimentation, and the sharing of discoveries helped medical knowledge develop for future generations.
          </p>
        </article>
      </div>
      <p className="medical-note">This page describes historical ideas and treatments for education. It is not medical advice.</p>
    </>
  );
}

function HistoryTopicPage({ page }: { page: HistoryTopicPageId }) {
  if (page === "renaissance-breakthroughs") return <RenaissanceMedicineContent />;

  const { title, description } = historyTopicDetails[page];

  return (
    <>
      <section className="mb-8 max-w-3xl">
        <p className="eyebrow">History of medicine</p>
        <h1 className="page-title mt-3">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-[#283746]">{description}</p>
      </section>
      {page === "caveman-ancient-medicine" ? (
        <AncientMedicineContent />
      ) : page === "medieval-medicine" ? (
        <MedievalMedicineContent />
      ) : (
        <article className="content-card max-w-3xl">
          <span className="icon-box bg-[#F4EBDD] text-[#153B50]"><Icon name="book" /></span>
          <h2 className="mt-5 font-serif text-2xl">Explore this topic</h2>
          <p className="mt-3 text-sm leading-6 text-[#283746]">
            This section introduces key ideas and milestones. Historical accounts can vary, so consult trusted educational and health sources for more detail.
          </p>
        </article>
      )}
    </>
  );
}

function MedievalMedicineContent() {
  const plagueTreatments = [
    ["Herbal mixtures", "Plants and herbs were used in attempts to treat the illness."],
    ["Bloodletting", "Doctors removed blood because they believed illness came from an imbalance in the body's four humours."],
    ["Sweet-smelling herbs", "People carried fragrant plants, believing pleasant smells could protect them from disease."],
  ];
  const beliefs = [
    ["Witches and magic", "Some people attributed illness to witchcraft, evil spirits, or punishment from God. Accusations of using magic could put people at risk."],
    ["Old wives' tales", "Traditional remedies passed through generations varied: some, such as honey on wounds, had useful properties, while others were ineffective."],
    ["Astrology", "Some doctors consulted the positions of planets and stars to choose when to carry out treatments or procedures."],
    ["Religious beliefs", "People prayed to saints, visited shrines, sought help from priests, and took part in religious activities for healing or protection."],
    ["The four humours", "Doctors believed health depended on balancing blood, phlegm, yellow bile, and black bile. This idea influenced treatments such as bloodletting."],
  ];
  const barberSurgeonProcedures = [
    "Pulling out teeth.",
    "Treating wounds and injuries.",
    "Setting broken bones.",
    "Performing bloodletting.",
    "Carrying out amputations in some cases.",
  ];
  const comparison = [
    ["Understanding of the body", "Four humours theory", "Scientific understanding of the human body"],
    ["Treatments", "Herbal mixtures and traditional remedies", "Tested medicines and treatments"],
    ["Medical decisions", "Astrology could influence decisions", "Decisions guided by scientific evidence"],
    ["Treating illness", "Bloodletting used for many conditions", "Evidence-based treatments"],
    ["Infection", "Limited understanding of infection", "Knowledge of bacteria, viruses, and germs"],
    ["Surgery", "Basic surgery without modern anaesthesia", "Advanced surgery with anaesthesia and sterilisation"],
  ];

  return (
    <div className="grid gap-5">
      <article className="content-card">
        <p className="eyebrow">Medicine in the Middle Ages</p>
        <h2 className="mt-2 font-serif text-2xl">How Did People Understand and Treat Illness in the Middle Ages?</h2>
        <p className="mt-4 text-sm leading-7 text-[#283746]">
          Medical knowledge was limited, and people had little understanding of how diseases spread. Without modern science, antibiotics, or effective treatments, they relied on traditional remedies, religious beliefs, and local healers.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          The Black Death, beliefs about illness, and the work of barber-surgeons were important parts of medieval medicine.
        </p>
      </article>

<article className="content-card">
        <p className="eyebrow">The plague</p>
        <h2 className="section-title mt-2">The Black Death</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          The Black Death was one of history's most devastating pandemics. It spread across Europe between 1347 and 1351, killing approximately one-third to one-half of Europe's population and transforming communities across the continent.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Causes and spread</p>
        <h2 className="section-title mt-2">What Caused the Black Death?</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          The plague is caused by the bacterium <em>Yersinia pestis</em>. It can spread through infected fleas, often carried by rodents. Pneumonic plague can also spread between people through respiratory droplets.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Limits of medieval knowledge</p>
        <h2 className="section-title mt-2">Why Couldn't Medival Doctors Stop It?</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          Medieval doctors did not know about bacteria or germs, so they could not identify the cause of plague or understand how infection spread. As a result, they had few effective ways to prevent it.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Historical treatments</p>
        <h2 className="section-title mt-2">What Treatments Were Used?</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {plagueTreatments.map(([name, text]) => (
            <article key={name} className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
              <h3 className="font-semibold text-[#153B50]">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[#283746]">
          These practices did not reliably cure plague because they did not target the bacterial infection.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Beliefs and explanations</p>
        <h2 className="section-title mt-2">Superstitions, Traditions, and Religion</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          Without scientific explanations for disease, superstition, religion, and traditional beliefs shaped how many people understood and responded to illness.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {beliefs.map(([name, text]) => (
            <article key={name} className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
              <h3 className="font-semibold text-[#153B50]">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
            </article>
          ))}
        </div>
      </article>

      <article className="content-card">
        <p className="eyebrow">Medical practitioners</p>
        <h2 className="section-title mt-2">Barber-Surgeons</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          Barber-surgeons combined hairdressing with practical medical procedures. They provided care, especially where physicians were unavailable or unaffordable, and handled sharp instruments for minor operations and treatments.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {barberSurgeonProcedures.map((procedure) => (
            <div key={procedure} className="rounded-xl border border-[#153B50] bg-[#F4EBDD] p-4 text-sm leading-6 text-[#283746]">{procedure}</div>
          ))}
        </div>
      </article>

      <article className="content-card">
        <p className="eyebrow">A familiar symbol</p>
        <h2 className="section-title mt-2">The Barber's Pole</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          The traditional barber's pole recalls the connection between barbering and procedures such as bloodletting. Red is traditionally associated with blood, and white with bandages.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Surgical risks</p>
        <h2 className="section-title mt-2">What Were the Limitations of Surgery?</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            ["Pain", "Modern anaesthetics were unavailable, so operations could cause severe pain."],
            ["Infection", "Germs and sterilisation were not understood, making infection a serious risk."],
            ["Limited knowledge", "Restricted medical understanding meant injuries could not always be treated successfully."],
          ].map(([name, text]) => (
            <article key={name} className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
              <h3 className="font-semibold text-[#153B50]">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[#283746]">Despite these limitations, barber-surgeons provided important practical services to medieval communities.</p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Then and now</p>
        <h2 className="section-title mt-2">How Did Medieval Medicine Compare to Modern Medicine?</h2>
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#153B50]">
          <div className="grid grid-cols-[0.8fr_1fr_1fr] gap-3 bg-[#F4EBDD] px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#283746]">
            <span>Topic</span><span>Medieval medicine</span><span>Modern medicine</span>
          </div>
          {comparison.map(([topic, medieval, modern]) => (
            <div key={topic} className="grid grid-cols-[0.8fr_1fr_1fr] gap-3 border-t border-[#153B50] px-4 py-3 text-sm leading-5 text-[#283746]">
              <span className="font-semibold text-[#153B50]">{topic}</span><span>{medieval}</span><span>{modern}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="content-card">
        <p className="eyebrow">Lasting influence</p>
        <h2 className="section-title mt-2">The Legacy of Medieval Medicine</h2>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          Medieval medicine was limited by a lack of scientific knowledge, but the period remains important to healthcare history. The Black Death showed the devastating effects of infectious disease, traditional beliefs shaped explanations of illness, and barber-surgeons developed practical skills that contributed to the future of surgery.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          Over time, observation, scientific discoveries, and a better understanding of disease transformed medicine. Medieval practices show how people tried to fight illness before modern science reshaped healthcare.
        </p>
      </article>
      <p className="medical-note">This content describes historical beliefs and treatments for education. Do not use historical remedies in place of modern medical care.</p>
      <MedievalMedicineQuiz />
    </div>
  );
}

type IngredientImage = { src: string; alt: string };

function IngredientCarousel({
  ingredients,
  images,
}: {
  ingredients: [string, string][];
  images: Record<string, IngredientImage>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [name, text] = ingredients[activeIndex];
  const image = images[name];
  const showPrevious = () => setActiveIndex((index) => (index - 1 + ingredients.length) % ingredients.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % ingredients.length);

  return (
    <div className="mt-5 flex flex-col items-center gap-4">
      <article className="w-full max-w-[420px] rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4 sm:p-6">
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            className="mb-4 aspect-[4/3] w-full rounded-xl object-cover"
          />
        )}
        <h3 className="font-semibold text-[#153B50]">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
      </article>
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous ingredient"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#153B50] text-[#153B50] transition hover:bg-[#E6B85C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B50]"
        >
          <span className="rotate-180"><Icon name="arrow" size={20} /></span>
        </button>
        <span className="text-sm font-semibold text-[#283746]" aria-live="polite">
          {activeIndex + 1} / {ingredients.length}
        </span>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next ingredient"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#153B50] text-[#153B50] transition hover:bg-[#E6B85C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B50]"
        >
          <Icon name="arrow" size={20} />
        </button>
      </div>
    </div>
  );
}

type QuizQuestion = { question: string; options: string[]; answer: number };

const ancientMedicineQuestions: QuizQuestion[] = [
  { question: "What did ancient civilisations use to treat illnesses before modern medicine existed?", options: ["Plastic and chemicals", "Plants, oils, honey and tree extracts", "Modern tablets", "Machines"], answer: 1 },
  { question: "Which two ancient civilisations used natural ingredients for medicine?", options: ["Roman and Chinese", "Egyptian and Greek", "Egyptian and Roman", "Greek and Indian"], answer: 1 },
  { question: "Which common foods did ancient Egyptian healers use medicinally?", options: ["Potatoes and tomatoes", "Garlic and onions", "Rice and beans", "Apples and oranges"], answer: 1 },
  { question: "What was garlic traditionally used to treat in ancient Greece?", options: ["Broken bones", "Digestive problems and intestinal parasites", "Head injuries", "Eye infections"], answer: 1 },
  { question: "How were some ancient remedies prepared?", options: ["Crushed into powders and pastes", "Frozen into ice", "Turned into plastic", "Made into metal objects"], answer: 0 },
  { question: "What could ingredients be boiled in to create medicinal drinks?", options: ["Oil", "Water", "Sand", "Wood"], answer: 1 },
  { question: "Which ingredient was sometimes mixed with ancient remedies?", options: ["Honey", "Petrol", "Plastic", "Soap"], answer: 0 },
  { question: "Why did ancient healers choose certain ingredients?", options: ["They were expensive", "They were easy to find locally", "They looked attractive", "They were always imported"], answer: 1 },
  { question: "What helped ancient healers decide whether a remedy worked?", options: ["Guessing", "Observation and experience", "Computers", "Modern technology"], answer: 1 },
  { question: "How was traditional medical knowledge passed down?", options: ["Television", "Through generations", "The internet", "Newspapers"], answer: 1 },
  { question: "What was the Ebers Papyrus?", options: ["A collection of Egyptian medical records", "A Greek weapon", "A type of plant", "A medicinal drink"], answer: 0 },
  { question: "Which Greek physician encouraged observing symptoms and natural causes?", options: ["Aristotle", "Hippocrates", "Alexander", "Socrates"], answer: 1 },
  { question: "Which natural ingredient has antibacterial properties?", options: ["Honey", "Sand", "Wood", "Plastic"], answer: 0 },
  { question: "Which plant can soothe some skin irritations and minor burns?", options: ["Garlic", "Willow", "Aloe vera", "Onion"], answer: 2 },
  { question: "Which plant contains compounds related to those used to develop aspirin?", options: ["Aloe vera", "Willow", "Garlic", "Poppy"], answer: 1 },
  { question: "What was one serious risk of opium-based remedies?", options: ["Addiction", "Improved eyesight", "Stronger bones", "Better hearing"], answer: 0 },
  { question: "Why couldn't ancient healers properly test all their remedies?", options: ["They had no natural ingredients", "They lacked modern scientific methods", "They didn't want to help", "There were no illnesses"], answer: 1 },
  { question: "What did ancient remedies help treat?", options: ["Only broken bones", "Illnesses, injuries and pain", "Only skin conditions", "Only stomach problems"], answer: 1 },
  { question: "What helped make Greek medicine more systematic?", options: ["Observing symptoms and natural causes", "Using magic alone", "Avoiding natural ingredients", "Ignoring illnesses"], answer: 0 },
  { question: "What is one lasting influence of ancient medicine?", options: ["It helped lay foundations for later practices", "It replaced all modern medicine", "It stopped people getting sick", "It invented computers"], answer: 0 },
  { question: "What were ointments mainly used for?", options: ["Treating injuries and soothing the body", "Building houses", "Cooking food", "Making clothes"], answer: 0 },
  { question: "What influenced how ancient people understood illness and healing?", options: ["Religious beliefs", "Computers", "Electricity", "Television"], answer: 0 },
  { question: "What did ancient healers often do with remedies that appeared to work?", options: ["Stopped using them", "Used them again", "Threw them away", "Hid them"], answer: 1 },
  { question: "What could ancient remedies be mixed with besides water?", options: ["Wine", "Petrol", "Paint", "Plastic"], answer: 0 },
  { question: "What does ancient medicine show about early communities?", options: ["They ignored illness", "They used nature and shared knowledge", "They only relied on magic", "They had modern hospitals"], answer: 1 },
  { question: "Ancient civilisations used natural ingredients to treat illness before modern medicine.", options: ["True", "False"], answer: 0 },
  { question: "Ancient Egyptian healers used garlic and onions for general health.", options: ["True", "False"], answer: 0 },
  { question: "Ancient Greek healers used garlic for digestive problems.", options: ["True", "False"], answer: 0 },
  { question: "All ancient remedies were safe and effective.", options: ["True", "False"], answer: 1 },
  { question: "Some ancient remedies were made by crushing ingredients into powders and pastes.", options: ["True", "False"], answer: 0 },
  { question: "Ancient healers never used honey in their preparations.", options: ["True", "False"], answer: 1 },
  { question: "Religious beliefs influenced how ancient people understood illness and healing.", options: ["True", "False"], answer: 0 },
  { question: "The Ebers Papyrus recorded hundreds of remedies and treatments.", options: ["True", "False"], answer: 0 },
  { question: "Hippocrates encouraged people to ignore symptoms.", options: ["True", "False"], answer: 1 },
  { question: "Honey is still used in certain modern wound dressings.", options: ["True", "False"], answer: 0 },
  { question: "Willow contains compounds related to those used in developing aspirin.", options: ["True", "False"], answer: 0 },
  { question: "Opium-based remedies could relieve pain but also carried serious risks.", options: ["True", "False"], answer: 0 },
  { question: "Ancient healers had access to the same scientific testing methods we have today.", options: ["True", "False"], answer: 1 },
  { question: "Experience helped ancient healers decide which remedies to use again.", options: ["True", "False"], answer: 0 },
  { question: "Ancient medicine had no influence on later medical practices.", options: ["True", "False"], answer: 1 },
  { question: "Ancient healers sometimes combined natural ingredients with oils and fats.", options: ["True", "False"], answer: 0 },
  { question: "Aloe vera can soothe some minor burns and skin irritations.", options: ["True", "False"], answer: 0 },
  { question: "Opium-based remedies were completely harmless.", options: ["True", "False"], answer: 1 },
  { question: "Ancient Greek medicine was influenced by observations of how plants affected the body.", options: ["True", "False"], answer: 0 },
  { question: "Medical knowledge was sometimes recorded and shared to help future generations.", options: ["True", "False"], answer: 0 },
  { question: "Ancient Egyptians used the Ebers Papyrus to record medical knowledge.", options: ["True", "False"], answer: 0 },
  { question: "Ancient remedies were only used for illnesses and never injuries.", options: ["True", "False"], answer: 1 },
  { question: "Some natural ingredients used in ancient times are still recognised for medicinal properties.", options: ["True", "False"], answer: 0 },
  { question: "Ancient healers understood every possible risk of the ingredients they used.", options: ["True", "False"], answer: 1 },
  { question: "Ancient medicine helped people understand illness before modern science existed.", options: ["True", "False"], answer: 0 },
];

const medievalMedicineQuestions: QuizQuestion[] = [
  { question: "During which period did medieval medicine develop?", options: ["The Stone Age", "The Middle Ages", "The Renaissance", "The Modern Age"], answer: 1 },
  { question: "What did people mainly rely on to treat illnesses during the Middle Ages?", options: ["Antibiotics", "Modern surgery", "Traditional remedies, religious beliefs and local healers", "Computers"], answer: 2 },
  { question: "Why did medieval doctors struggle to treat diseases?", options: ["They had too many medicines", "They had limited medical knowledge", "They had modern technology", "They understood bacteria"], answer: 1 },
  { question: "Between which years did the Black Death spread across Europe?", options: ["1200–1205", "1347–1351", "1400–1410", "1500–1505"], answer: 1 },
  { question: "Approximately how much of Europe's population died during the Black Death?", options: ["One-tenth", "One-quarter", "One-third to one-half", "All of the population"], answer: 2 },
  { question: "What bacterium causes the plague?", options: ["E. coli", "Yersinia pestis", "Salmonella", "Staphylococcus"], answer: 1 },
  { question: "How was the plague commonly spread?", options: ["Through infected fleas carried by rodents", "Through drinking clean water", "Through eating fruit", "Through sunlight"], answer: 0 },
  { question: "What animals often carried the infected fleas responsible for spreading plague?", options: ["Horses", "Cows", "Rodents", "Sheep"], answer: 2 },
  { question: "How can pneumonic plague spread between people?", options: ["Through respiratory droplets", "Through sunlight", "Through touching plants", "Through eating vegetables"], answer: 0 },
  { question: "Why couldn't medieval doctors identify the cause of plague?", options: ["They did not know about bacteria or germs", "They had too many doctors", "They refused to treat patients", "They had no hospitals"], answer: 0 },
  { question: "What was bloodletting?", options: ["Giving someone water", "Removing blood from the body", "Cleaning a wound", "Giving someone medicine"], answer: 1 },
  { question: "Why did medieval doctors practise bloodletting?", options: ["They believed illness came from an imbalance of the four humours", "They wanted to remove all infections", "They believed blood was poisonous", "They wanted to improve eyesight"], answer: 0 },
  { question: "Which of these was one of the four humours?", options: ["Oxygen", "Blood", "Water", "Iron"], answer: 1 },
  { question: "Which of the following was NOT one of the four humours?", options: ["Phlegm", "Yellow bile", "Black bile", "Oxygen"], answer: 3 },
  { question: "Why did people carry sweet-smelling herbs during the plague?", options: ["They believed pleasant smells could protect them from disease", "They wanted to cook with them", "They believed herbs caused illness", "They used them only as decorations"], answer: 0 },
  { question: "What did some people believe caused illnesses?", options: ["Witchcraft and evil spirits", "Computers", "Exercise", "Healthy food"], answer: 0 },
  { question: "What did some medieval doctors use astrology for?", options: ["Choosing when to carry out treatments or procedures", "Making medicines taste better", "Building hospitals", "Performing blood tests"], answer: 0 },
  { question: "How did religious beliefs influence medieval medicine?", options: ["People prayed to saints and visited shrines for healing", "People stopped believing in healing", "People only used surgery", "People ignored religion completely"], answer: 0 },
  { question: "What were old wives' tales in medieval medicine?", options: ["Traditional remedies and beliefs passed down through generations", "Modern medical textbooks", "Scientific experiments", "Hospital rules"], answer: 0 },
  { question: "What was a barber-surgeon?", options: ["Someone who only made medicines", "Someone who combined hairdressing with practical medical procedures", "Someone who studied stars", "Someone who only treated animals"], answer: 1 },
  { question: "Which procedures could barber-surgeons perform?", options: ["Pulling teeth", "Bloodletting", "Treating wounds", "All of the above"], answer: 3 },
  { question: "What could barber-surgeons do to broken bones?", options: ["Ignore them", "Set them", "Remove all the blood", "Turn them into medicine"], answer: 1 },
  { question: "What does the red colour on a traditional barber's pole represent?", options: ["Water", "Blood", "Medicine", "Fire"], answer: 1 },
  { question: "What does the white colour on a traditional barber's pole represent?", options: ["Bandages", "Bones", "Water", "Clothing"], answer: 0 },
  { question: "Why were medieval operations extremely painful?", options: ["Modern anaesthetics were unavailable", "Doctors used too much water", "Patients were not allowed to move", "Medicines were too expensive"], answer: 0 },
  { question: "Why was infection a serious risk during medieval surgery?", options: ["Germs and sterilisation were not understood", "Doctors used too many bandages", "There were too many hospitals", "Patients drank too much water"], answer: 0 },
  { question: "Which type of medicine guides modern medical decisions?", options: ["Astrology", "Superstition", "Scientific evidence", "Magic"], answer: 2 },
  { question: "What does modern medicine understand about infection?", options: ["Infection is caused by evil spirits", "Bacteria, viruses and germs can cause infection", "Infection is caused by astrology", "Infection is always bad luck"], answer: 1 },
  { question: "Which is a modern improvement in surgery?", options: ["Bloodletting", "Astrology", "Anaesthesia and sterilisation", "Sweet-smelling herbs"], answer: 2 },
  { question: "What is one important legacy of medieval medicine?", options: ["It helped develop practical medical and surgical skills", "It discovered computers", "It eliminated all diseases", "It replaced scientific medicine"], answer: 0 },
  { question: "Medical knowledge during the Middle Ages was limited.", options: ["True", "False"], answer: 0 },
  { question: "Medieval doctors understood how bacteria and germs spread diseases.", options: ["True", "False"], answer: 1 },
  { question: "The Black Death spread across Europe between 1347 and 1351.", options: ["True", "False"], answer: 0 },
  { question: "The Black Death killed approximately one-third to one-half of Europe's population.", options: ["True", "False"], answer: 0 },
  { question: "The plague is caused by the bacterium Yersinia pestis.", options: ["True", "False"], answer: 0 },
  { question: "Infected fleas carried by rodents helped spread the plague.", options: ["True", "False"], answer: 0 },
  { question: "Medieval doctors had effective antibiotics to cure the plague.", options: ["True", "False"], answer: 1 },
  { question: "Bloodletting was based on the belief that illness came from an imbalance in the four humours.", options: ["True", "False"], answer: 0 },
  { question: "The four humours were blood, phlegm, yellow bile and black bile.", options: ["True", "False"], answer: 0 },
  { question: "People carried sweet-smelling herbs because they believed pleasant smells could protect them from disease.", options: ["True", "False"], answer: 0 },
  { question: "Some medieval people believed witchcraft and evil spirits could cause illness.", options: ["True", "False"], answer: 0 },
  { question: "Astrology sometimes influenced when medieval doctors performed treatments.", options: ["True", "False"], answer: 0 },
  { question: "Religious beliefs played no role in medieval medicine.", options: ["True", "False"], answer: 1 },
  { question: "People sometimes prayed to saints and visited shrines for healing.", options: ["True", "False"], answer: 0 },
  { question: "Barber-surgeons only cut hair and never performed medical procedures.", options: ["True", "False"], answer: 1 },
  { question: "Barber-surgeons could pull out teeth and treat wounds.", options: ["True", "False"], answer: 0 },
  { question: "The red and white barber's pole is connected to bloodletting and bandages.", options: ["True", "False"], answer: 0 },
  { question: "Modern anaesthetics were available during the Middle Ages.", options: ["True", "False"], answer: 1 },
  { question: "Lack of knowledge about germs made infections a serious risk during medieval surgery.", options: ["True", "False"], answer: 0 },
  { question: "Modern medicine relies more on scientific evidence than astrology and superstition.", options: ["True", "False"], answer: 0 },
];

function AncientMedicineQuiz() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    startQuiz();
  }, []);
  const startQuiz = () => {
    const shuffled = [...ancientMedicineQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuestions(shuffled.slice(0, 5));
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };
  const question = questions[current];

  return (
    <article className="content-card" aria-live="polite">
      <p className="eyebrow">Test your knowledge</p>
      <h2 className="section-title mt-2">Ancient Medicine Quiz</h2>
      {!questions.length ? (
        <div className="mt-4"><p className="text-sm leading-6 text-[#283746]">Take five randomly selected questions from the 50-question quiz.</p><button type="button" onClick={startQuiz} className="mt-4 rounded-xl bg-[#153B50] px-5 py-3 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">Start quiz</button></div>
      ) : finished ? (
        <div className="mt-5"><p className="text-xl font-semibold text-[#153B50]">You scored {score} out of 5!</p><button type="button" onClick={startQuiz} className="mt-4 rounded-xl bg-[#153B50] px-5 py-3 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">Try another five</button></div>
      ) : question ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-[#8A5A24]">Question {current + 1} of 5</p>
          <h3 className="mt-2 text-lg font-semibold leading-7 text-[#153B50]">{question.question}</h3>
          <div className="mt-4 grid gap-2">{question.options.map((option, index) => <button key={option} type="button" disabled={selected !== null} onClick={() => { setSelected(index); if (index === question.answer) setScore((value) => value + 1); }} className={`rounded-xl border p-3 text-left text-sm transition ${selected === null ? "border-[#153B50]/20 bg-[#F4EBDD] text-[#283746] hover:border-[#153B50]" : index === question.answer ? "border-green-700 bg-green-50 text-green-900" : selected === index ? "border-red-700 bg-red-50 text-red-900" : "border-[#153B50]/10 bg-[#F4EBDD] text-[#283746]/70"}`}>{option}</button>)}</div>
          {selected !== null && <div className="mt-4"><p className={`font-semibold ${selected === question.answer ? "text-green-800" : "text-red-800"}`}>{selected === question.answer ? "Correct!" : `Not quite. The correct answer is: ${question.options[question.answer]}`}</p><button type="button" onClick={() => { if (current === 4) setFinished(true); else setCurrent((value) => value + 1); setSelected(null); }} className="mt-4 rounded-xl bg-[#153B50] px-5 py-3 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">{current === 4 ? "See your score" : "Next question"}</button></div>}
        </div>
      ) : null}
    </article>
  );
}

function MedievalMedicineQuiz() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const startQuiz = () => {
    const shuffled = [...medievalMedicineQuestions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuestions(shuffled.slice(0, 5));
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };
  useEffect(() => { startQuiz(); }, []);
  const question = questions[current];

  return (
    <article className="content-card" aria-live="polite">
      <p className="eyebrow">Test your knowledge</p>
      <h2 className="section-title mt-2">Medieval Medicine Quiz</h2>
      {finished ? (
        <div className="mt-5"><p className="text-xl font-semibold text-[#153B50]">You scored {score} out of 5!</p><button type="button" onClick={startQuiz} className="mt-4 rounded-xl bg-[#153B50] px-5 py-3 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">Try another five</button></div>
      ) : question ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-[#8A5A24]">Question {current + 1} of 5</p>
          <h3 className="mt-2 text-lg font-semibold leading-7 text-[#153B50]">{question.question}</h3>
          <div className="mt-4 grid gap-2">{question.options.map((option, index) => <button key={option} type="button" disabled={selected !== null} onClick={() => { setSelected(index); if (index === question.answer) setScore((value) => value + 1); }} className={`rounded-xl border p-3 text-left text-sm transition ${selected === null ? "border-[#153B50]/20 bg-[#F4EBDD] text-[#283746] hover:border-[#153B50]" : index === question.answer ? "border-green-700 bg-green-50 text-green-900" : selected === index ? "border-red-700 bg-red-50 text-red-900" : "border-[#153B50]/10 bg-[#F4EBDD] text-[#283746]/70"}`}>{option}</button>)}</div>
          {selected !== null && <div className="mt-4"><p className={`font-semibold ${selected === question.answer ? "text-green-800" : "text-red-800"}`}>{selected === question.answer ? "Correct!" : `Not quite. The correct answer is: ${question.options[question.answer]}`}</p><button type="button" onClick={() => { if (current === 4) setFinished(true); else setCurrent((value) => value + 1); setSelected(null); }} className="mt-4 rounded-xl bg-[#153B50] px-5 py-3 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">{current === 4 ? "See your score" : "Next question"}</button></div>}
        </div>
      ) : <p className="mt-4 text-sm text-[#283746]">Preparing your questions…</p>}
    </article>
  );
}

function AncientMedicineContent() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const egyptianIngredients = [
    ["Garlic and Onions", "Used for various illnesses and general health. These common foods were believed to have healing properties."],
    ["Honey", "Applied to wounds and cuts. Honey has antibacterial properties and is still used in some modern wound dressings."],
    ["Aloe Vera", "Used to soothe skin problems, burns, and wounds for its cooling and soothing qualities."],
    ["Castor Oil", "Made from castor beans and used as a laxative remedy for constipation."],
    ["Willow and Other Plants", "Prepared in remedies selected through observation, tradition, and personal experience."],
    ["Tree Resins", "Used in ointments and wound treatments; some resins may help reduce inflammation or prevent infection."],
  ];
  const greekIngredients = [
    ["Garlic", "Used for digestive problems and intestinal parasites, based on its availability and traditional medicinal reputation."],
    ["Willow Bark and Leaves", "Used in remedies for pain. Willow contains salicin-related compounds that helped inspire the development of modern aspirin."],
    ["Opium Poppy", "Used for pain relief and sleep. Its powerful compounds affect the nervous system and can also cause addiction and serious harm."],
    ["Wormwood", "Used for conditions including fever, with its use informed by observed effects and traditional beliefs."],
  ];

  return (
    <div className="grid gap-5">
      <style>{`.ancient-reader > article { display: none; }.ancient-reader > article:nth-child(${currentSlide + 1}) { display: block; }`}</style>
      <div className="ancient-reader">
      <article className="content-card">
        <p className="eyebrow">Ancient medicine</p>
        <h2 className="mt-2 font-serif text-2xl">How Did Ancient Civilisations Use Natural Ingredients to Treat Illness?</h2>
        <p className="mt-4 text-sm leading-7 text-[#283746]">
          Long before modern medicine existed, ancient civilisations relied on natural ingredients such as plants, oils, honey, and tree extracts to treat illnesses and injuries. Ancient Egyptian and Greek healers used observations, knowledge of nature, and traditional beliefs to create remedies.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          Many ingredients had genuine medicinal properties, and some are still recognised for medical uses today.
        </p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Ancient Egypt</p>
        <h2 className="section-title mt-2">Ancient Egyptian Medicine</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          Egyptian healers used ingredients available in their surroundings to treat illness, soothe injuries, and support general health.
        </p>
        <IngredientCarousel
          ingredients={egyptianIngredients}
          images={{
            "Garlic and Onions": { src: "/garlic_onion_high_res.jpg", alt: "Garlic and onions" },
            Honey: { src: "/honey_high_res.jpg", alt: "Honey" },
            "Aloe Vera": { src: "/aloe_vera_high_res.jpg", alt: "Aloe vera" },
            "Castor Oil": { src: "/castor_oil_high_res.jpg", alt: "Castor oil plant" },
            "Willow and Other Plants": { src: "/willow.webp", alt: "Willow" },
            "Tree Resins": { src: "/tree_resin.jpg", alt: "Tree resin" },
          }}
        />
      </article>

      <article className="content-card">
        <p className="eyebrow">Ancient Greece</p>
        <h2 className="section-title mt-2">Ancient Greek Medicine</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">
          Greek remedies drew on traditional knowledge and observations of how plants affected the body.
        </p>
        <IngredientCarousel
          ingredients={greekIngredients}
          images={{
            Garlic: { src: "/garlic_high_res.jpg", alt: "Garlic" },
            "Willow Bark and Leaves": { src: "/willow.webp", alt: "Willow bark and leaves" },
            "Opium Poppy": { src: "/opium_poppy_high_res.jpg", alt: "Opium poppy" },
            Wormwood: { src: "/wormwood_high_res.jpg", alt: "Wormwood" },
          }}
        />
      </article>

      <article className="content-card">
        <p className="eyebrow">Preparation</p>
        <h2 className="section-title mt-2">How Were Ancient Remedies Made?</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">Ingredients were often prepared in several ways:</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            "Crushed or ground into powders and pastes.",
            "Boiled in water to create medicinal drinks.",
            "Mixed with water or wine.",
            "Combined with honey, oils, and fats.",
            "Made into ointments and wound dressings.",
          ].map((item) => (
            <li key={item} className="rounded-xl border border-[#153B50] bg-[#F4EBDD] p-4 text-sm leading-6 text-[#283746]">{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-[#283746]">These preparations were used to treat illness, soothe injuries, and relieve pain.</p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Choosing ingredients</p>
        <h2 className="section-title mt-2">Why Were These Ingredients Chosen?</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Observation", "Healers noticed how plants and other natural substances affected the body."],
            ["Experience", "Remedies that appeared to help were often used again."],
            ["Availability", "Locally grown or easy-to-obtain ingredients were commonly used."],
            ["Traditional knowledge", "Practices and remedies were passed down through generations."],
            ["Religious beliefs", "Spiritual beliefs influenced how people understood illness and healing."],
          ].map(([name, text]) => (
            <article key={name} className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
              <h3 className="font-semibold text-[#153B50]">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
            </article>
          ))}
        </div>
      </article>

      <article className="content-card">
        <p className="eyebrow">Recorded knowledge</p>
        <h2 className="section-title mt-2">How Did Ancient Medicine Develop?</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <article className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
            <h3 className="font-semibold text-[#153B50]">Ancient Egypt</h3>
            <p className="mt-2 text-sm leading-6 text-[#283746]">Medical papyri, including the Ebers Papyrus, recorded hundreds of remedies and treatments, providing evidence of Egyptian approaches to illness and injury.</p>
          </article>
          <article className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
            <h3 className="font-semibold text-[#153B50]">Ancient Greece</h3>
            <p className="mt-2 text-sm leading-6 text-[#283746]">Physicians such as Hippocrates encouraged observing symptoms and studying natural causes, helping make approaches to illness more systematic.</p>
          </article>
        </div>
        <p className="mt-4 text-sm leading-6 text-[#283746]">Recording and sharing experience helped shape later medical practices.</p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Evidence and risk</p>
        <h2 className="section-title mt-2">Did Ancient Remedies Actually Work?</h2>
        <p className="mt-3 text-sm leading-6 text-[#283746]">Some ancient remedies contained ingredients with medicinal properties, while others were ineffective or potentially harmful.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Honey", "Has antibacterial properties and is still used in certain modern wound dressings."],
            ["Aloe Vera", "Can help soothe some skin irritations and minor burns."],
            ["Willow", "Contains compounds related to those used in the development of aspirin."],
            ["Opium-based remedies", "Could relieve pain but carried serious risks, including addiction and harm."],
          ].map(([name, text]) => (
            <article key={name} className="rounded-2xl border border-[#153B50] bg-[#F4EBDD] p-4">
              {name === "Honey" && (
                <img
                  src="/honey_high_res.jpg"
                  alt="Honey"
                  className="mb-4 aspect-video w-full rounded-xl object-cover"
                />
              )}
              {name === "Aloe Vera" && (
                <img
                  src="/aloe_vera_high_res.jpg"
                  alt="Aloe vera"
                  className="mb-4 aspect-video w-full rounded-xl object-cover"
                />
              )}
              {name === "Willow" && (
                <img
                  src="/willow.webp"
                  alt="Willow"
                  className="mb-4 aspect-video w-full rounded-xl object-cover"
                />
              )}
              {name === "Opium-based remedies" && (
                <img
                  src="/opium_poppy_high_res.jpg"
                  alt="Opium poppy"
                  className="mb-4 aspect-video w-full rounded-xl object-cover"
                />
              )}
              <h3 className="font-semibold text-[#153B50]">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#283746]">{text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[#283746]">Ancient healers had valuable knowledge but lacked modern scientific methods to properly test treatments for safety and effectiveness.</p>
      </article>

      <article className="content-card">
        <p className="eyebrow">Lasting influence</p>
        <h2 className="section-title mt-2">The Legacy of Ancient Medicine</h2>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          Ancient Egyptian and Greek medicine contributed to the development of medical knowledge. Their use of natural ingredients, careful observations, and recorded treatments helped lay foundations for later practices.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#283746]">
          Although modern medicine has developed significantly, some ingredients first used in ancient times are still recognised for medicinal properties. Ancient medicine shows how people used the natural world to understand illness, treat injuries, and improve health long before modern science existed.
        </p>
        <p className="medical-note mt-4">This content is for historical education and is not medical advice. Historical remedies should not be used as substitutes for evidence-based care.</p>
      </article>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#153B50]/15 bg-[#F4EBDD] p-3">
        <button type="button" onClick={() => setCurrentSlide((slide) => Math.max(0, slide - 1))} disabled={currentSlide === 0} aria-label="Previous slide" className="inline-flex items-center gap-2 rounded-xl px-3 py-2 font-semibold text-[#153B50] hover:bg-[#153B50]/10 disabled:cursor-not-allowed disabled:opacity-40">
          <Icon name="arrow" size={20} /> <span className="hidden sm:inline">Back</span>
        </button>
        <span className="text-sm font-semibold text-[#283746]">Slide {currentSlide + 1} of 8</span>
        {currentSlide < 7 ? (
          <button type="button" onClick={() => setCurrentSlide((slide) => Math.min(7, slide + 1))} aria-label="Next slide" className="inline-flex items-center gap-2 rounded-xl bg-[#153B50] px-3 py-2 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">
            <span className="hidden sm:inline">Next</span> <Icon name="arrow" size={20} />
          </button>
        ) : (
          <button type="button" onClick={() => setQuizStarted(true)} className="rounded-xl bg-[#153B50] px-4 py-2 font-semibold text-[#F4EBDD] hover:bg-[#24556B]">Start quiz now</button>
        )}
      </div>
      {quizStarted && <AncientMedicineQuiz />}
    </div>
  );
}

export default function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [joinedAt, setJoinedAt] = useState<string>();
  const [streakCount, setStreakCount] = useState(0);
  const [lastVisitedPage, setLastVisitedPage] = useState<Page>();
  const [isNewUser, setIsNewUser] = useState(false);
  const [page, setPage] = useState<Page>("dashboard");
  const [authMode, setAuthMode] = useState<"sign-in" | "create-account">("sign-in");
  const [restoringSession, setRestoringSession] = useState(true);

  useEffect(() => {
    try {
      const email = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (email) {
        const account = loadAccounts().find((savedAccount) => savedAccount.email === email);
        if (account) {
          setAccountEmail(account.email);
          setFirstName(account.firstName || "Member");
          setJoinedAt(account.joinedAt);
          setStreakCount(account.streakCount ?? 0);
          setLastVisitedPage(navItems.some((item) => item.page === account.lastVisitedPage)
            ? account.lastVisitedPage as Page
            : undefined);
          setIsNewUser(false);
          setSignedIn(true);
        } else {
          window.localStorage.removeItem(AUTH_STORAGE_KEY);
        }
      }
    } catch {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setRestoringSession(false);
    }
  }, []);

  if (restoringSession) return null;

  if (!signedIn && authMode === "create-account") {
    return (
      <CreateAccount
        onCreateAccount={async (firstName, email, password) => {
          const account = await createLocalAccount(firstName, email, password);
          setStreakCount(recordAccountLogin(account.email));
          setAccountEmail(account.email);
          setLastVisitedPage(undefined);
          setFirstName(account.firstName ?? "Member");
          setJoinedAt(account.joinedAt);
          setIsNewUser(true);
          window.localStorage.setItem(AUTH_STORAGE_KEY, account.email);
          setSignedIn(true);
          setPage("dashboard");
        }}
        onBackToLogin={() => setAuthMode("sign-in")}
      />
    );
  }

  if (!signedIn) {
    return (
      <Login
        onLogin={async (email, password) => {
          const account = await verifyLocalAccount(email, password);
          setStreakCount(recordAccountLogin(account.email));
          setAccountEmail(account.email);
          setLastVisitedPage(navItems.some((item) => item.page === account.lastVisitedPage)
            ? account.lastVisitedPage as Page
            : undefined);
          setFirstName(account.firstName || "Member");
          setJoinedAt(account.joinedAt);
          setIsNewUser(false);
          window.localStorage.setItem(AUTH_STORAGE_KEY, account.email);
          setSignedIn(true);
        }}
        onCreateAccount={() => setAuthMode("create-account")}
      />
    );
  }

  function navigateToPage(nextPage: Page) {
    setPage(nextPage);
    if (nextPage !== "dashboard") {
      setLastVisitedPage(nextPage);
      saveLastVisitedPage(accountEmail, nextPage);
    }
  }

  return (
    <Shell
      page={page}
      setPage={navigateToPage}
      firstName={firstName}
      joinedAt={joinedAt}
      onLogout={() => {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        setSignedIn(false);
        setFirstName("");
        setAccountEmail("");
        setJoinedAt(undefined);
        setStreakCount(0);
        setLastVisitedPage(undefined);
      }}
    >
      {page === "dashboard" && <Dashboard navigate={navigateToPage} firstName={firstName} isNewUser={isNewUser} streakCount={streakCount} lastVisitedPage={lastVisitedPage} />}
      {page === "modern-medicine-technology" && <Medications />}
      {page === "historical-breakthroughs" && <Wellness />}
      {page !== "dashboard" && page !== "modern-medicine-technology" && page !== "historical-breakthroughs" && (
        <HistoryTopicPage page={page} />
      )}
    </Shell>
  );
}

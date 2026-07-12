import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Boxes, Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const Login = () => {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("admin@assetflow.io");
  const [password, setPassword] = useState("demo1234");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      login(email, password);
    } else {
      signup(name || "New Employee", email, password);
    }
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen w-full">
      {/* Left Panel - Branding */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-primary p-12 lg:flex">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary-foreground/5 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3 text-primary-foreground">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-foreground/10 backdrop-blur">
            <Boxes className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">AssetFlow</span>
        </div>

        <div className="relative z-10 space-y-6 text-primary-foreground">
          <h1 className="text-4xl font-bold leading-tight text-balance">
            Enterprise Asset & Resource Management, reimagined.
          </h1>
          <p className="text-lg text-primary-foreground/70 max-w-md">
            Track, allocate, and optimize every asset across your organization with AI-powered insights.
          </p>
          <div className="space-y-3 pt-4">
            {[
              { icon: Sparkles, text: "AI-powered receipt parsing & predictive maintenance" },
              { icon: ShieldCheck, text: "Full audit trail with anomaly detection" },
              { icon: Zap, text: "Smart conflict resolution for resource booking" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-primary-foreground/80">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground/10">
                  <item.icon className="h-4 w-4" />
                </div>
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-sm text-primary-foreground/50">
          © 2026 AssetFlow Inc. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex w-full items-center justify-center bg-background p-6 lg:w-1/2">
        <div className="w-full max-w-md animate-in-fade">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Boxes className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">AssetFlow</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {mode === "login"
              ? "Sign in to access your asset management dashboard."
              : "Sign up creates an employee account — admin roles assigned later."}
          </p>

          {/* Mode Toggle */}
          <div className="mt-6 flex rounded-lg border bg-muted p-1">
            <button
              onClick={() => setMode("login")}
              className={cn(
                "flex-1 rounded-md py-2 text-sm font-medium transition-all",
                mode === "login" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("signup")}
              className={cn(
                "flex-1 rounded-md py-2 text-sm font-medium transition-all",
                mode === "signup" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === "login" && (
                  <button type="button" className="text-xs font-medium text-primary hover:underline">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 pr-9"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">
              {mode === "login" ? "Sign In" : "Create Account"}
              <ArrowRight className="h-4 w-4" />
            </Button>

            {mode === "signup" && (
              <p className="text-center text-xs text-muted-foreground">
                By creating an account, you agree to our Terms of Service and Privacy Policy.
              </p>
            )}

            {mode === "login" && (
              <div className="rounded-lg border border-dashed bg-muted/50 p-3 text-center text-xs text-muted-foreground">
                Demo mode — use <span className="font-mono font-semibold text-foreground">admin@assetflow.io</span> for admin access
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

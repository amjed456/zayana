"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Store, User } from "lucide-react"

interface AuthPageProps {
  embedded?: boolean
  onSuccess?: () => void
}

export function AuthPage({ embedded = false, onSuccess }: AuthPageProps) {
  const { signIn, signUp } = useAppStore()
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin")
  const [signUpRole, setSignUpRole] = useState<"user" | "store_owner">("user")

  const [signInEmail, setSignInEmail] = useState("")
  const [signInPassword, setSignInPassword] = useState("")
  const [signInError, setSignInError] = useState("")

  const [signUpName, setSignUpName] = useState("")
  const [signUpEmail, setSignUpEmail] = useState("")
  const [signUpPassword, setSignUpPassword] = useState("")
  const [signUpStoreName, setSignUpStoreName] = useState("")
  const [signUpError, setSignUpError] = useState("")

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault()
    setSignInError("")
    if (!signInEmail || !signInPassword) {
      setSignInError("Please fill in all fields.")
      return
    }
    const success = signIn(signInEmail, signInPassword)
    if (success) {
      onSuccess?.()
    } else {
      setSignInError("Invalid credentials.")
    }
  }

  function handleSignUp(e: React.FormEvent) {
    e.preventDefault()
    setSignUpError("")
    if (!signUpName || !signUpEmail || !signUpPassword) {
      setSignUpError("Please fill in all fields.")
      return
    }
    if (signUpRole === "store_owner" && !signUpStoreName) {
      setSignUpError("Please enter your store name.")
      return
    }
    const success = signUp(signUpName, signUpEmail, signUpPassword, signUpRole, signUpStoreName || undefined)
    if (success) {
      onSuccess?.()
    } else {
      setSignUpError("Sign up failed.")
    }
  }

  const content = (
    <Tabs value={authMode} onValueChange={(v) => setAuthMode(v as "signin" | "signup")}>
      <TabsList className="grid w-full grid-cols-2 mb-6">
        <TabsTrigger value="signin">Sign In</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>

      <TabsContent value="signin">
        <form onSubmit={handleSignIn} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="signin-email">Email</Label>
            <Input
              id="signin-email"
              type="email"
              placeholder="you@example.com"
              value={signInEmail}
              onChange={(e) => setSignInEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="signin-password">Password</Label>
            <Input
              id="signin-password"
              type="password"
              placeholder="Your password"
              value={signInPassword}
              onChange={(e) => setSignInPassword(e.target.value)}
            />
          </div>
          {signInError && <p className="text-sm text-destructive">{signInError}</p>}
          <Button type="submit" className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">Sign In</Button>
          <p className="text-xs text-center text-muted-foreground mt-1">
            Demo: use <strong>store@demo.com</strong> for store owner, or any email for a regular user.
          </p>
        </form>
      </TabsContent>

      <TabsContent value="signup">
        <form onSubmit={handleSignUp} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>I am a...</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={signUpRole === "user" ? "default" : "outline"}
                className="gap-2"
                onClick={() => setSignUpRole("user")}
              >
                <User className="size-4" />
                Shopper
              </Button>
              <Button
                type="button"
                variant={signUpRole === "store_owner" ? "default" : "outline"}
                className="gap-2"
                onClick={() => setSignUpRole("store_owner")}
              >
                <Store className="size-4" />
                Store Owner
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="signup-name">Full Name</Label>
            <Input
              id="signup-name"
              type="text"
              placeholder="Your full name"
              value={signUpName}
              onChange={(e) => setSignUpName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={signUpEmail}
              onChange={(e) => setSignUpEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              placeholder="Create a password"
              value={signUpPassword}
              onChange={(e) => setSignUpPassword(e.target.value)}
            />
          </div>
          {signUpRole === "store_owner" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="signup-store">Store Name</Label>
              <Input
                id="signup-store"
                type="text"
                placeholder="Your store name"
                value={signUpStoreName}
                onChange={(e) => setSignUpStoreName(e.target.value)}
              />
            </div>
          )}
          {signUpError && <p className="text-sm text-destructive">{signUpError}</p>}
          <Button type="submit" className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground">Create Account</Button>
        </form>
      </TabsContent>
    </Tabs>
  )

  if (embedded) {
    return content
  }

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-[0.1em] uppercase text-foreground">ZAYANA</h1>
          <p className="mt-1 text-sm text-muted-foreground">Discover local stores and their products</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          {content}
        </div>
      </div>
    </div>
  )
}

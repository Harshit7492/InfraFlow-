"use client"

import Link from "next/link"
import { useForm } from "react-hook-form"
import { ArrowLeft, Hotel, Loader2, Lock, ShieldCheck } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/dist/client/components/navigation"

type LoginFormValues = {
  adminId: string
  securityKey: string
}

export default function LoginForm() {
  const form = useForm<LoginFormValues>({
    defaultValues: { adminId: "", securityKey: "" },
  })
const router = useRouter()
  async function onSubmit(values: LoginFormValues) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      router.push("/admin/dashboard")
      toast.success("Access Authorized", {
        description: "Welcome back, Senior Administrator.",
        className: "bg-zinc-900 border-amber-500/50 text-white",
      })
    } catch (error) {
      toast.error("Authentication Failed", {
        description: "Invalid credentials. Please contact security.",
      })
    }
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden bg-zinc-950">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070')",
          }}
        />
        {/* Deep charcoal & Champagne gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-zinc-950/80 to-amber-900/10 backdrop-blur-[2px]" />
      </div>

      {/* Global Navigation */}
      <nav className="absolute top-6 left-6 lg:top-12 lg:left-12 z-20">
        <Link href="/dining/rooms">
          <Button
            variant="ghost"
            className="group text-zinc-400 hover:text-amber-200 hover:bg-white/5 transition-all duration-500 tracking-widest text-[10px] uppercase font-light"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Rooms
          </Button>
        </Link>
      </nav>

      {/* Luxury Glassmorphism Card */}
      <Card className="relative z-10 w-full max-w-lg border-white/10 bg-zinc-900/40 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-10 md:p-16">

        {/* Top Accent Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

        <div className="mb-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-5 rounded-full bg-amber-500/5 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
              <ShieldCheck className="h-10 w-10 text-amber-500/80 font-light" />
            </div>
          </div>
          <h1 className="text-4xl font-serif text-white italic tracking-tight">The Imperial</h1>
          <p className="text-[10px] uppercase tracking-[0.5em] text-amber-500/50 mt-4 font-medium">
            Super Admin Portal
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            <FormField
              control={form.control}
              name="adminId"
              rules={{
                required: "Administrator ID is mandatory.",
                minLength: { value: 5, message: "Credential format invalid." },
              }}
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Admin Identifier</FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <Input
                        {...field}
                        placeholder="ADM-777-000"
                        className="h-14 pl-12 bg-white/5 border-zinc-800 rounded-2xl text-zinc-100 placeholder:text-zinc-700 focus:border-amber-500/40 focus:ring-amber-500/10 transition-all duration-300"
                      />
                      <Hotel className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-amber-500/50 transition-colors" />
                    </div>
                  </FormControl>
                  <FormMessage className="text-[11px] font-light text-red-400/80 italic" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="securityKey"
              rules={{
                required: "Security Key is required.",
                minLength: { value: 8, message: "Minimum 8 characters required." },
              }}
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="text-[10px] uppercase tracking-widest text-zinc-500 ml-1">Security Key</FormLabel>
                  <FormControl>
                    <div className="relative group">
                      <Input
                        type="password"
                        {...field}
                        placeholder="••••••••"
                        className="h-14 pl-12 bg-white/5 border-zinc-800 rounded-2xl text-zinc-100 placeholder:text-zinc-700 focus:border-amber-500/40 focus:ring-amber-500/10 transition-all duration-300"
                      />
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600 group-focus-within:text-amber-500/50 transition-colors" />
                    </div>
                  </FormControl>
                  <FormMessage className="text-[11px] font-light text-red-400/80 italic" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full h-14 bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase tracking-[0.2em] rounded-2xl transition-all duration-500 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] active:scale-[0.98]"
            >
              {form.formState.isSubmitting ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-xs uppercase">Authenticating</span>
                </div>
              ) : (
                "Authorize Access"
              )}
            </Button>
          </form>
        </Form>
      </Card>

      {/* Aesthetic Footer */}
      <footer className="absolute bottom-10 z-10">
        <p className="text-[9px] tracking-[0.6em] uppercase text-zinc-600 font-light">
          Global Hospitality Intelligence • Secure Node
        </p>
      </footer>
    </div>
  )
}
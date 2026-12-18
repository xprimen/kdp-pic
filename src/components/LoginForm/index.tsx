"use client";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { LoginFormInput, LoginFormInputSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LoaderIcon,
  ArrowRight,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useToast } from "../ui/use-toast";

export function LoginForm() {
  const [show, toggle] = React.useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const form = useForm<LoginFormInput>({
    resolver: zodResolver(LoginFormInputSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormInput) {
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const loginProcess = await response.json();
      if (response.ok && loginProcess.success) {
        toast({
          description: loginProcess.message,
          title: "Berhasil masuk",
          variant: "default",
          duration: 3000,
        });

        setLoading(false);
        router.replace("/secure");
      } else {
        setLoading(false);
        toast({
          description: loginProcess.message,
          title: "Login Gagal",
          variant: "destructive",
          duration: 3000,
        });
      }
    } catch (err: any) {
      setLoading(false);
      toast({
        description: err.message,
        title: "Login Gagal",
        variant: "destructive",
        duration: 3000,
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {(["username", "password"] as const).map((name) => {
          const pass = name === "password";
          return (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{pass ? "Kata sandi" : "Username"}</FormLabel>
                  <div className="credential">
                    {pass ? <LockKeyhole /> : <UserRound />}
                    <FormControl>
                      <Input
                        {...field}
                        autoComplete={pass ? "current-password" : "username"}
                        type={pass && !show ? "password" : "text"}
                        placeholder={
                          pass ? "Masukkan kata sandi" : "Masukkan username"
                        }
                      />
                    </FormControl>
                    {pass && (
                      <button
                        className="reveal-password"
                        type="button"
                        aria-label={
                          show
                            ? "Sembunyikan kata sandi"
                            : "Tampilkan kata sandi"
                        }
                        onClick={() => toggle(!show)}
                      >
                        <span>{show ? <EyeOff /> : <Eye />}</span>
                      </button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          );
        })}
        <Button disabled={loading} type="submit">
          {loading ? (
            <LoaderIcon className="animate-spin" />
          ) : (
            <>
              Masuk
              <ArrowRight />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}

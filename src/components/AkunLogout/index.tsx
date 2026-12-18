"use client";
import { logoutAction } from "@/lib/actions/login";
import { queryClient } from "@/lib/utils";
import { LogOut } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
export default function AkunLogout() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="logout">
        <LogOut size={20} />
        Keluar
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Keluar dari KDP PIC?</AlertDialogTitle>
        <AlertDialogDescription>
          Anda perlu masuk lagi untuk mengakses akun.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={async () => {
              queryClient.removeQueries();
              await logoutAction();
            }}
          >
            Keluar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

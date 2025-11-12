import { GalleryVerticalEnd } from "lucide-react"
import Link from "next/link"

import { LoginForm } from "@/components/forms/LoginForm"

export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="self-start text-blue-600 hover:underline">
          Home
        </Link>
        <LoginForm />
      </div>
    </div>
  )
}
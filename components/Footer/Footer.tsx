"use client"
import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gray-100 px-4 py-4 text-center text-sm text-gray-600 sm:px-6">
      <div className="mb-2">
        &copy; {currentYear} Your Company. All rights reserved.
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link href="/terms-of-agreement" className="underline hover:text-gray-800">
          Terms of Agreement
        </Link>
        <Link href="/copyright-regulations" className="underline hover:text-gray-800">
          Copyright Regulations
        </Link>
        <Link href="/cookie-settings" className="underline hover:text-gray-800">
          Cookie Settings
        </Link>
      </div>
    </footer>
  )
}

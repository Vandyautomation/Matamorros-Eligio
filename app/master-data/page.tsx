"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

export default function MasterDataIndexPage() {
  return (
    <div className="p-2 w-full mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Link href="/master-data/coois" className="block">
          <Card className="h-28 rounded-xl border bg-card hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
            <CardContent className="h-full flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold tracking-wide">UPLOAD COOIS</span>
            </CardContent>
          </Card>
        </Link>

        <Link href="/master-data/routing" className="block">
          <Card className="h-28 rounded-xl border bg-card hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors">
            <CardContent className="h-full flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-bold tracking-wide">UPLOAD ROUTING</span>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}

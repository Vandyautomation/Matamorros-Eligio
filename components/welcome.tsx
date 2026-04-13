"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Clock, Database } from "lucide-react"
import Link from "next/link"

export default function Welcome() {
  return (
    <div className="h-full flex flex-col space-y-8 p-8 md:flex">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Welcome!</h2>
        <h3>Which menu do you want to go?</h3>
        <div className="grid grid-cols-1 py-4 gap-4 md:grid-cols-2">
          <Link href="/qco" passHref legacyBehavior>
            <a className="w-full">
              <Card className="flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer h-full">
                <CardContent className="text-center pt-6">
                  <Label
                    style={{
                      cursor: "pointer",
                      fontFamily: "sans-serif",
                      fontWeight: "bold",
                    }}
                    className="flex items-center justify-center gap-4"
                  >
                    <Clock />
                    SMED (QCO)
                  </Label>
                </CardContent>
              </Card>
            </a>
          </Link>

          <Link href="/master-data" passHref legacyBehavior>
            <a className="w-full">
              <Card className="flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer h-full">
                <CardContent className="text-center pt-6">
                  <Label
                    style={{
                      cursor: "pointer",
                      fontFamily: "sans-serif",
                      fontWeight: "bold",
                    }}
                    className="flex items-center justify-center gap-4"
                  >
                    <Database />
                    Master Data COOIS
                  </Label>
                </CardContent>
              </Card>
            </a>
          </Link>
        </div>
      </div>
    </div>
  )
}

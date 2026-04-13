"use client"

import * as React from "react"
import { User } from "lucide-react"


import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { useEffect, useState } from "react"

export function UserSetting() {
  const [user, setUser] = useState('');

  useEffect(() => {
    const getStoredUser = () => {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem('user') || '';
      }
      return '';
    }

    const syncUser = () => setUser(getStoredUser());
    syncUser();
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);


  const handleLogout = () => {
    document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;";
    // Keep non-auth local preferences (e.g. zhafir section colors) after logout.
    localStorage.removeItem('user');

    window.dispatchEvent(new CustomEvent("storage"))
    const pathName = window.location.pathname
    const params = window.location.search || '' 
    window.location.href = `/login?redirect=${pathName}${params || ''}`
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={user  ? "default" : "outline"} size="icon" className="items-center justify-center align-middle mb-2">
        {
          user  ? <p className="text-xs items-center justify-center align-middle">{user.charAt(0).toUpperCase()}</p> :  <User/> 
        }
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          Setting
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLogout()} >
        {user ? "Logout" : "Login"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

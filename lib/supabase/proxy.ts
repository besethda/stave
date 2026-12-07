import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export const updateSession = async (request:NextRequest) => {
  let supabaseResponse = NextResponse.next({request})

  const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL as string,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string,
      {
        cookies:{
          getAll(){
            return request.cookies.getAll()
          },
          setAll(cookiesToSet, headers){
            cookiesToSet.forEach(({name, value})=> request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({request})
            cookiesToSet.forEach(({name, value, options}) => supabaseResponse.cookies.set(name, value, options))
            Object.entries(headers).forEach(([key, value])=> supabaseResponse.headers.set(key, value))
          }
        }
      }
  )

  const {data: {user}, error } = await supabase.auth.getUser()

  const protectedRoutes:string[] = [
    "/profile"
  ]

  if(!user && protectedRoutes.some(e=> request.nextUrl.pathname.startsWith(e))) {
    return NextResponse.redirect(new URL(`/signup`, request.url))
  }
  return supabaseResponse
}
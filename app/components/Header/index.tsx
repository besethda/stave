import Image from "next/image"
import Profile from "../Profile"
import Link from "next/link"
import SearchIcon from "../icons/search"
import NavLink from "./navLink"
import NewSong from "../NewSong"
import getCurrentUser from "@/lib/supabase/getUser"

const Header = async () => {

  const user = await getCurrentUser()

  return (
    <header className="md:h-1/12 h-14 md:max-h-20 w-full items-center z-20 justify-between md:px-5 px-3 flex shrink-0 shadow-xl bg-primary">
      <div className="flex items-center h-full w-fit ">
        <Link href="/" className="relative h-7/10 aspect-3/5 mr-4">
          <Image className="absolute" fill src={"/Clef Logo (transparent).png"} alt="logo" />
        </Link>
        <div className="md:flex hidden gap-2">
          <NavLink href="/feed" name="Feed" />
        </div>
      </div>
      <div className="h-full gap-3 md:gap-10 items-center flex grow md:grow-0">
        <form action={"/feed"} className="border-text3 grow md:grow-0 md:w-84 bg-white rounded-lg px-3 py-1.5 border-2 flex gap-3">
          <SearchIcon />
          <input name="q" type="text" placeholder="search..." className="focus:outline-none text-xl w-full min-w-0"/>
        </form>
        {user && <NewSong />}
        <div className="md:h-7/10 h-10 aspect-square items-center">
          <Profile />
        </div>
      </div>
    </header>
  )
}

export default Header
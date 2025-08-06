import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Calendar, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { LuBookOpen } from "react-icons/lu";
import { MdMovie, MdOutlineLogout } from "react-icons/md";
import { PiListStar } from "react-icons/pi";

const Header = () => {
  return (
    <header className="flex items-center gap-4">
      <Sheet>
        <SheetTrigger>
          <IoMdMenu size={30} />
        </SheetTrigger>
        <SheetContent side="left" className="w-64 bg-[#001C29] border-none">
          <SheetHeader>
            <SheetTitle></SheetTitle>
            <SheetDescription></SheetDescription>
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-5 mt-8">
                <FaUser
                  size={60}
                  fill="#FFCB14"
                  className="bg-white p-2 rounded-full"
                />
                <div className="flex flex-col">
                  <span className="text-[#FFCA45] font-semibold">
                    Raphael Silva Freitas
                  </span>
                  <span className="text-xs">@rsfdev</span>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <Link href="#" className="flex items-center gap-5">
                  <MdMovie size={24} />
                  <span className="text-md font-semibold">Filmes</span>
                </Link>
                <Link href="#" className="flex items-center gap-5">
                  <Calendar size={24} />
                  <span className="text-md font-semibold">Logger</span>
                </Link>
                <Link href="#" className="flex items-center gap-5">
                  <LuBookOpen size={24} />
                  <span className="text-md font-semibold">Rewies</span>
                </Link>
                <Link href="#" className="flex items-center gap-5">
                  <PiListStar size={24} />
                  <span className="text-md font-semibold">Wishlist</span>
                </Link>
                <Link href="#" className="flex items-center gap-5">
                  <List size={24} />
                  <span className="text-md font-semibold">Lista</span>
                </Link>
              </div>
              <div className="flex items-center gap-5 text-red-500 cursor-pointer fixed bottom-0 mb-8">
                <MdOutlineLogout />
                <span className="text-md font-semibold">Sair</span>
              </div>
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>

      <Image
        src="/images/logo.png"
        alt="Logo"
        width={150}
        height={50}
        className="rounded-full"
      />
    </header>
  );
};

export default Header;

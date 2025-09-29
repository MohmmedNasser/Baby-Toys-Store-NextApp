"use client";

import { ShoppingCart, Truck, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
const Header = () => {
    const { user } = useUser();

    return (
        <header>
            <div
                style={{ backgroundImage: "url(/img/header-top-bg.png)" }}
                className="bg-no-repeat bg-cover h-[50px] lg:h-[52px] 2xl:bg-[#0f83b2]! flex items-center"
            >
                <div className="container mx-auto">
                    <div className="flex items-center justify-center -mt-3 2xl:mt-0">
                        <div className="flex items-center gap-2 text-white text-sm">
                            <Truck strokeWidth={1.3} />
                            <span>Free free shipping with over $150</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="py-10">
                <div className="container mx-auto">
                    <div className="flex items-center gap-2 justify-between">
                        <div className="flex items-center space-x-20">
                            <Link href={"/"}>
                                <Image
                                    src="/img/logo.svg"
                                    alt="logo"
                                    width={144}
                                    height={53}
                                />
                            </Link>
                            <nav className="hidden md:flex items-center gap-8 ">
                                <Link
                                    href={"/"}
                                    className="px-2 py-1 text-main hover:text-primary transition duration-300 text-md font-bold"
                                >
                                    Home
                                </Link>
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        asChild
                                        className="outline-none!"
                                    >
                                        <Link
                                            href={"/"}
                                            className="px-2 py-1 text-main hover:text-primary transition duration-300 text-md font-bold"
                                        >
                                            Category
                                        </Link>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>
                                            Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            Billing
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            Team
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            Subscription
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Link
                                    href={"/"}
                                    className="px-2 py-1 text-main hover:text-primary transition duration-300 text-md font-bold"
                                >
                                    Contact
                                </Link>
                                <Link
                                    href={"/"}
                                    className="px-2 py-1 text-main hover:text-primary transition duration-300 text-md font-bold"
                                >
                                    FAQ’S
                                </Link>
                            </nav>
                        </div>
                        <div className="flex items-center gap-4">
                            {user ? (
                                <UserButton />
                            ) : (
                                <SignInButton mode="modal">
                                    <User className="text-main cursor-pointer" />
                                </SignInButton>
                            )}
                            <Link href={"/"} className="cursor-pointer">
                                <ShoppingCart className="text-main" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

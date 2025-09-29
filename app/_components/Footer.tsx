import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer
            className="pt-30 min-h-[566px] repeat-0 bg-cover"
            style={{ backgroundImage: "url(/img/footer-bg.png)" }}
        >
            <div className="container mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-20 gap-y-8">
                    <div>
                        <Image
                            src="/img/logo.svg"
                            alt="logo"
                            width={215}
                            height={80}
                        />
                        <p className="text-gray-800 my-4">
                            Nunc consequat interdum varius sit amet mattis.
                        </p>
                        <ul className="flex items-center gap-4">
                            <li>
                                <Link
                                    href={"/"}
                                    className="text-black/95"
                                    target="_blank"
                                >
                                    <Instagram className="text-[#F26C62]" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={"/"}
                                    className="text-black/95"
                                    target="_blank"
                                >
                                    <Twitter className="text-[#F26C62]" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={"/"}
                                    className="text-black/95"
                                    target="_blank"
                                >
                                    <Facebook className="text-[#F26C62]" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={"/"}
                                    className="text-black/95"
                                    target="_blank"
                                >
                                    <Linkedin className="text-[#F26C62]" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h6 className="font-bold text-md mb-6">My account</h6>
                        <ul className="space-y-3">
                            <li>
                                <Link href={"/"}>Track my order</Link>
                            </li>
                            <li>
                                <Link href={"/"}>Terms of use</Link>
                            </li>
                            <li>
                                <Link href={"/"}>Wishlist</Link>
                            </li>
                            <li>
                                <Link href={"/"}>Submit Your feedback</Link>
                            </li>
                        </ul>
                    </div>
                    <div className="col-span-2">
                        <h6 className="font-bold text-md mb-6">
                            Customer sevice
                        </h6>
                        <div className="space-y-3">
                            <p>Monday to Friday</p>
                            <p>10am - 6pm( NewYork time)</p>
                            <p>
                                Call us:{" "}
                                <a
                                    href="tel:1234567868"
                                    className="text-[#0F83B2]"
                                >
                                    123-456-7868
                                </a>
                            </p>
                            <p>
                                Email us:{" "}
                                <a
                                    href="mailto:info@example.com"
                                    className="text-[#0F83B2]"
                                >
                                    info@example.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

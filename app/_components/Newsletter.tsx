import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Newsletter = () => {
    return (
        <section className="py-10">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Newsletter
                    </h6>
                    <p className="text-gray-800 font-medium max-w-xl mx-auto">
                        Get 15% off your first purchase! Plus, be the first to
                        know about sales, new product launches, and exclusive
                        offers!
                    </p>
                </div>
                <div className="flex items-center gap-2 justify-center mt-4">
                    <Input
                        placeholder="Enter your email"
                        className="w-[377px] h-13"
                    />
                    <Button className="text-white h-13 min-w-20 font-semibold">
                        Join
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

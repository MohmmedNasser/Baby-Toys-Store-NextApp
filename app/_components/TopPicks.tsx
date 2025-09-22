import ProductList from "./Product/List";

const TopPicks = () => {
    return (
        <section className="py-13">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Top picks for your little ones
                    </h6>
                </div>
                <ProductList />
            </div>
        </section>
    );
};

export default TopPicks;

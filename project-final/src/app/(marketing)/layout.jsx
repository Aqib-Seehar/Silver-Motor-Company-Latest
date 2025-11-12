import "../globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export const metadata = {
  title: "Silver River Motor Company - Home",
  description: "Premium vehicle sales and services",
};

export default function MarketingLayout({ children }) {
    return (
        <>
            <Header />
            <div className="min-h-screen">
                {children}
            </div>
            <Footer />
        </>
    );
}
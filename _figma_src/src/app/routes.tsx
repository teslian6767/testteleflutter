import { createBrowserRouter } from "react-router";
import { Outlet } from "react-router";
import { BottomNavigation } from "./components/bottom-navigation";
import Messages from "./screens/conversations";
import Connect from "./screens/connect";
import Network from "./screens/network";
import You from "./screens/you";
import Account from "./screens/account";
import AllProducts from "./screens/all-products";
import CreateProduct from "./screens/create-product";
import EditProfile from "./screens/edit-profile";
import ProfileView from "./screens/profile-view";
import Chat from "./screens/chat";
import ProductDetail from "./screens/product-detail";
import Subscription from "./screens/subscription";
import SubscriptionPlans from "./screens/subscription-plans";
import Content from "./screens/content";
import Leads from "./screens/leads";
import SharedWith from "./screens/shared-with";
import PaymentMethods from "./screens/payment-methods";
import Notifications from "./screens/notifications";
import PrivacySecurity from "./screens/privacy-security";
import HelpSupport from "./screens/help-support";
import TermsConditions from "./screens/terms-conditions";
import Login from "./screens/login";
import VerifyOTP from "./screens/verify-otp";
import Signup from "./screens/signup";
import RegisterBusiness from "./screens/register-business";
import RegisterPersonal from "./screens/register-personal";

function Root() {
  return (
    <div className="relative">
      <Outlet />
      <BottomNavigation />
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
      <div className="text-center">
        <h1 className="text-4xl mb-2">404</h1>
        <p className="text-gray-600">Page not found</p>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  // Auth routes (without bottom navigation)
  { path: "/login", Component: Login },
  { path: "/verify-otp", Component: VerifyOTP },
  { path: "/signup", Component: Signup },
  { path: "/register-business", Component: RegisterBusiness },
  { path: "/register-personal", Component: RegisterPersonal },

  // Main app routes (with bottom navigation)
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Connect },
      { path: "network", Component: Network },
      { path: "conversations", Component: Messages },
      { path: "you", Component: You },
      { path: "account", Component: Account },
      { path: "all-products", Component: AllProducts },
      { path: "create-product", Component: CreateProduct },
      { path: "edit-profile", Component: EditProfile },
      { path: "profile/:id", Component: ProfileView },
      { path: "chat/:id", Component: Chat },
      { path: "product/:id", Component: ProductDetail },
      { path: "subscription", Component: Subscription },
      { path: "subscription-plans", Component: SubscriptionPlans },
      { path: "payment-methods", Component: PaymentMethods },
      { path: "content", Component: Content },
      { path: "leads", Component: Leads },
      { path: "shared-with", Component: SharedWith },
      { path: "notifications", Component: Notifications },
      { path: "privacy-security", Component: PrivacySecurity },
      { path: "help-support", Component: HelpSupport },
      { path: "terms-conditions", Component: TermsConditions },
      { path: "*", Component: NotFound },
    ],
  },
]);
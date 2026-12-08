import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout.jsx";
import Home from "../pages/Home.jsx";
import Services from "../pages/Services.jsx";
import About from "../pages/About.jsx";
import Blog from "../pages/Blog.jsx";
import Contactus from "../pages/Contact.jsx";
import Pricing from "../pages/Pricing.jsx";
import Career from "../pages/Career.jsx";
import WWD from "../pages/WWD.jsx";
import ProtectedRoute from "../admin/routes/ProtectedRoute.jsx";
import AdminLayout from "../admin/layouts/AdminLayout.jsx";
import Login from "../admin/pages/auth/Login.jsx";
import Dashboard from "../admin/pages/dashboard/Dashboard.jsx";
import CategoryList from "../admin/pages/blogCategories/CategoryList.jsx";
import EditBlog from "../admin/pages/blogs/EditBlog.jsx";
import BlogList from "../pages/Blog/BlogList.jsx";
import BlogDetails from "../pages/Blog/BlogDetails.jsx";
import AddJob from "../admin/pages/jobs/AddJob.jsx";
import EditJob from "../admin/pages/jobs/EditJob.jsx";
import JobList from "../admin/pages/jobs/JobList.jsx";
import ApplicationList from "../admin/pages/applications/ApplicationList.jsx";
import ApplicationDetails from "../admin/pages/applications/ApplicationDetails.jsx";
import Sms from "../components/school/Sms.jsx";
import AboutCMS from "../admin/pages/website/AboutCMS.jsx";
import ServicesCMS from "../admin/pages/website/ServicesCMS.jsx";
import ServiceList from "../admin/pages/services/ServiceList.jsx";
import HomepageSettings from "../admin/homepage/HomepageSettings.jsx";
import Settings from "../admin/pages/settings/Settings.jsx";
import WhyChooseList from "../admin/pages/why-choose-us/WhyChooseList.jsx";
import GalleryCMS from "../admin/pages/gallery/GalleryCMS.jsx";
import Lms from "../components/school/Lms.jsx";
import FintechReseller from "../components/school/FintechReseller.jsx";
import TicketBooking from "../components/school/TicketBooking.jsx";
import TermofUse from "../pages/Support/TermofUse.jsx";
import PrivacyStatement from "../pages/Support/PrivacyStatement.jsx";
import CookiePolicy from "../pages/Support/CookiePolicy.jsx";
import NotFound from "../pages/NotFound.jsx";

export const createRouter = () => {
  return createBrowserRouter(
    createRoutesFromElements(
      <>
        {/* ==============================
            Public Routes
        ============================== */}

        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />

          <Route path="services" element={<Services />} />

          <Route path="about" element={<About />} />

          <Route path="blog" element={<Blog />} />

          <Route path="blog/list" element={<BlogList />} />

          <Route path="blog/:slug" element={<BlogDetails />} />

          <Route path="contact" element={<Contactus />} />

          <Route path="pricingcontact" element={<Contactus />} />

          <Route path="pricing" element={<Pricing />} />

          <Route path="careers" element={<Career />} />

          <Route path="whatwedo" element={<WWD />} />

          <Route path="ERP" element={<Sms />} />

          <Route path="lms" element={<Lms />} />

          <Route path="fintech" element={<FintechReseller />} />

          <Route path="ticket" element={<TicketBooking   />} />

          <Route path="terms" element={<TermofUse />} />

          <Route path="privacy" element={<PrivacyStatement />} />

          <Route path="cookie-policy" element={<CookiePolicy />} />


        </Route>

        {/* ==============================
            Admin Login
        ============================== */}

        <Route path="/admin/login" element={<Login />} />

        {/* ==============================
            Protected Admin Routes
        ============================== */}

        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            {/* Dashboard */}
            <Route index element={<Dashboard />} />

            <Route path="dashboard" element={<Dashboard />} />

            {/* Blog Categories */}
            <Route path="blog-categories" element={<CategoryList />} />

            <Route path="blog" element={<BlogList />} />

            {/* Admin Blog Edit */}
            <Route path="blogs/edit/:id" element={<EditBlog />} />

            {/* Jobs */}
            <Route path="jobs" element={<JobList />} />

            <Route path="jobs/create" element={<AddJob />} />

            <Route path="jobs/edit/:id" element={<EditJob />} />

            {/* Applications */}
            <Route path="applications" element={<ApplicationList />} />

            <Route path="applications/:id" element={<ApplicationDetails />} />

            <Route path="/admin/about" element={<AboutCMS />} />

            <Route path="/admin/home" element={<HomepageSettings />} />

            <Route path="/admin/services" element={<ServiceList />} />

            <Route path="/admin/settings" element={<Settings />} />

            {/* <Route path="/admin/why-choose-us" element={<WhyChooseList />} /> */}

            <Route path="/admin/gallery" element={<GalleryCMS />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </>,
    ),
  );
};

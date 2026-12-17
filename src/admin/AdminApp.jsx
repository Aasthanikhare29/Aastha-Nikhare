import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import { ToastProvider } from "./context/ToastContext";
import { syncAdminData } from "./services/adminDataService";
import "./styles/admin.css";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import AdminLayout from "./components/AdminLayout";
import AdminLogin from "./pages/Login";
import AdminDashboard from "./pages/Dashboard";
import AdminProjects from "./pages/Projects";
import AdminProjectForm from "./pages/ProjectForm";
import AdminBlogs from "./pages/Blogs";
import AdminBlogForm from "./pages/BlogForm";
import AdminSkills from "./pages/Skills";
import AdminExperience from "./pages/Experience";
import AdminEducation from "./pages/Education";
import AdminTestimonials from "./pages/Testimonials";
import AdminServices from "./pages/Services";
import AdminMessages from "./pages/Messages";
import AdminProfile from "./pages/Profile";
import AdminResume from "./pages/Resume";
import AdminSocialLinks from "./pages/SocialLinks";
import AdminSettings from "./pages/Settings";
import AdminCaseStudies from "./pages/CaseStudies";
import AdminCaseStudyForm from "./pages/CaseStudyForm";

function AdminRoutes() {
  return (
    <Routes>
      <Route path="/admin/login" element={<div className="page-entrance"><AdminLogin /></div>} />
      <Route path="/admin" element={<ProtectedAdminRoute><AdminLayout><AdminDashboard /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/projects" element={<ProtectedAdminRoute><AdminLayout><AdminProjects /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/projects/new" element={<ProtectedAdminRoute><AdminLayout><AdminProjectForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/projects/edit/:id" element={<ProtectedAdminRoute><AdminLayout><AdminProjectForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/case-studies" element={<ProtectedAdminRoute><AdminLayout><AdminCaseStudies /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/case-studies/new" element={<ProtectedAdminRoute><AdminLayout><AdminCaseStudyForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/case-studies/edit/:id" element={<ProtectedAdminRoute><AdminLayout><AdminCaseStudyForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/blogs" element={<ProtectedAdminRoute><AdminLayout><AdminBlogs /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/blogs/new" element={<ProtectedAdminRoute><AdminLayout><AdminBlogForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/blogs/edit/:id" element={<ProtectedAdminRoute><AdminLayout><AdminBlogForm /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/skills" element={<ProtectedAdminRoute><AdminLayout><AdminSkills /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/experience" element={<ProtectedAdminRoute><AdminLayout><AdminExperience /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/education" element={<ProtectedAdminRoute><AdminLayout><AdminEducation /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/testimonials" element={<ProtectedAdminRoute><AdminLayout><AdminTestimonials /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/services" element={<ProtectedAdminRoute><AdminLayout><AdminServices /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/messages" element={<ProtectedAdminRoute><AdminLayout><AdminMessages /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/profile" element={<ProtectedAdminRoute><AdminLayout><AdminProfile /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/resume" element={<ProtectedAdminRoute><AdminLayout><AdminResume /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/social-links" element={<ProtectedAdminRoute><AdminLayout><AdminSocialLinks /></AdminLayout></ProtectedAdminRoute>} />
      <Route path="/admin/settings" element={<ProtectedAdminRoute><AdminLayout><AdminSettings /></AdminLayout></ProtectedAdminRoute>} />
    </Routes>
  );
}

export default function AdminApp() {
  useEffect(() => {
    syncAdminData();
  }, []);

  return (
    <AdminAuthProvider>
      <ToastProvider>
        <AdminRoutes />
      </ToastProvider>
    </AdminAuthProvider>
  );
}

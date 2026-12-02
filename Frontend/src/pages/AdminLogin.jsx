import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  Users,
  BookOpen,
} from "lucide-react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_ENDPOINT}/api/admin/login`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);
      localStorage.setItem("admin", res.data.token)
      navigate("/admindashboard");
      
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Email & password incorrect"
      );
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#07184F]">
      <ToastContainer/>
      {/* Navbar */}
      <header className="h-[72px] border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
          
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/images/logo.jpeg"
              alt="Xis"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Admin Badge */}
          <div className="flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
            <ShieldCheck size={17} className="text-[#1477F8]" />
            <span className="text-sm font-semibold text-[#1477F8]">
              Admin Portal
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative min-h-[calc(100vh-72px)] overflow-hidden">
        
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-50 blur-3xl" />

        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-[1320px] grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-16">

          {/* LEFT SECTION */}
          <section className="hidden lg:block">
            
            {/* Small Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2.5">
              <span className="h-2 w-2 rounded-full bg-[#1477F8]" />
              <span className="text-sm font-semibold text-[#1477F8]">
                Xis Administration
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-[570px] text-[58px] font-extrabold leading-[1.08] tracking-[-2px] text-[#07184F] xl:text-[64px]">
              Manage Your
              <br />
              <span className="text-[#1477F8]">Education Platform.</span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[570px] text-[17px] leading-8 text-slate-600">
              Access your Xis administration dashboard to manage students,
              subjects, DPPs, online tests, resources and everything related
              to your learning platform.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 grid max-w-[590px] grid-cols-2 gap-4">
              
              <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_10px_35px_rgba(20,119,248,0.07)] transition hover:-translate-y-1">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                  <LayoutDashboard
                    size={22}
                    className="text-[#1477F8]"
                  />
                </div>

                <h3 className="font-bold text-[#07184F]">
                  Dashboard
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Manage your platform easily
                </p>
              </div>

              <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_10px_35px_rgba(20,119,248,0.07)] transition hover:-translate-y-1">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                  <Users size={22} className="text-[#1477F8]" />
                </div>

                <h3 className="font-bold text-[#07184F]">
                  Students
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Manage student accounts
                </p>
              </div>

              <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_10px_35px_rgba(20,119,248,0.07)] transition hover:-translate-y-1">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                  <BookOpen size={22} className="text-[#1477F8]" />
                </div>

                <h3 className="font-bold text-[#07184F]">
                  Learning
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Manage courses & content
                </p>
              </div>

              <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_10px_35px_rgba(20,119,248,0.07)] transition hover:-translate-y-1">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                  <CheckCircle2
                    size={22}
                    className="text-[#1477F8]"
                  />
                </div>

                <h3 className="font-bold text-[#07184F]">
                  Secure Access
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Protected admin portal
                </p>
              </div>

            </div>
          </section>

          {/* RIGHT LOGIN CARD */}
          <section className="flex w-full items-center justify-center">
            <div className="w-full max-w-[520px] rounded-[30px] border border-slate-200 bg-white p-7 shadow-[0_25px_80px_rgba(7,24,79,0.10)] sm:p-9 md:p-11">

              {/* Mobile Brand */}
              <div className="mb-7 flex items-center justify-between lg:hidden">
                <img
                  src="/logo.png"
                  alt="Xis"
                  className="h-11 w-auto"
                />

                <div className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5">
                  <ShieldCheck
                    size={15}
                    className="text-[#1477F8]"
                  />
                  <span className="text-xs font-semibold text-[#1477F8]">
                    Admin
                  </span>
                </div>
              </div>

              {/* Card Header */}
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <ShieldCheck
                    size={28}
                    strokeWidth={2}
                    className="text-[#1477F8]"
                  />
                </div>

                <h2 className="text-3xl font-extrabold tracking-[-0.8px] text-[#07184F] sm:text-[34px]">
                  Admin Login
                </h2>

                <p className="mt-2 text-[15px] leading-6 text-slate-500">
                  Sign in to access your Xis administration dashboard.
                </p>
              </div>

              {/* Form */}
              <form className="mt-8 space-y-5" onSubmit={handleLogin}>

                {/* Email */}
                <div>
                  <label className="mb-2.5 block text-sm font-semibold text-[#07184F]">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      value={email}
                      onChange={(e)=>{
                        setEmail(e.target.value)
                      }}

                      placeholder="Enter admin email"
                      className="h-[56px] w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-[15px] text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2.5 block text-sm font-semibold text-[#07184F]">
                    Password
                  </label>

                  <div className="relative">
                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e)=>{
                        setPassword(e.target.value)
                      }}

                      placeholder="Enter your password"
                      className="h-[56px] w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-[15px] text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:ring-4 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-[#1477F8]"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between gap-4">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 accent-[#1477F8]"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-sm font-semibold text-[#1477F8] transition hover:text-blue-700"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="group flex h-[57px] w-full items-center justify-center gap-2 rounded-xl bg-[#1477F8] text-[15px] font-bold text-white shadow-[0_12px_25px_rgba(20,119,248,0.25)] transition hover:bg-[#086BEA] hover:shadow-[0_15px_30px_rgba(20,119,248,0.32)] active:scale-[0.99]"
                >
                  Login to Admin Panel

                  <ArrowRight
                    size={19}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </form>

              {/* Security Notice */}
              <div className="mt-7 flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3.5">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[#1477F8]"
                />

                <p className="text-xs leading-5 text-slate-500">
                  This is a secure administrator-only area. Please do not
                  share your login credentials with anyone.
                </p>
              </div>

            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminLogin;
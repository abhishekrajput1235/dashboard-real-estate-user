// import React, { useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../../contexts/AuthContext";
// import {
//   Home,
//   User,
//   Building2,
//   Heart,
//   CreditCard,
//   Gift,
//   Settings,
//   LogOut,
//   X,
//   BarChart3,
//   Wallet,
//   ChevronDown,
// } from "lucide-react";

// import logo from "../../assets/logo/CompanyLogo.png";

// interface SidebarProps {
//   isOpen: boolean;
//   setIsOpen: (isOpen: boolean) => void;
// }

// const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
//   const { logout } = useAuth();
//   const navigate = useNavigate();
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null);

//   const navigation = [
//     { name: "Overview", href: "/dashboard/overview", icon: BarChart3 },
//     { name: "Profile", href: "/dashboard/profile", icon: User },
//     {
//       name: "Properties",
//       icon: Building2,
//       children: [
//         { name: "My Properties",icon: Building2, href: "/dashboard/properties/my" },
//         { name: "Buy New Property", icon: Building2, href: "/dashboard/properties/buy" },
//       ],
//     },
//     { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
//     { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
//     { name: "Wallet", href: "/dashboard/wallet", icon: Wallet },
//     { name: "Rewards", href: "/dashboard/rewards", icon: Gift },
//     { name: "Settings", href: "/dashboard/settings", icon: Settings },
//   ];

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <>
//       {/* Mobile sidebar overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 z-50 bg-gray-900/80 lg:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={`
//         fixed inset-y-0 z-50 flex w-72 flex-col transition-transform duration-300 ease-in-out lg:translate-x-0
//         ${isOpen ? "translate-x-0" : "-translate-x-full"}
//       `}
//       >
//         {/* Sidebar content */}
//         <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 shadow-xl">
//           <div className="flex h-16 shrink-0 items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="p-2">
//                 <img src={logo} className="h-8 w-8 text-white" />
//               </div>
//               <span className="text-sm font-bold text-gray-900">
//                 ODH Developers Pvt Ltd
//               </span>
//             </div>
//             <button
//               className="lg:hidden p-2 text-gray-400 hover:text-gray-600"
//               onClick={() => setIsOpen(false)}
//             >
//               <X className="h-6 w-6" />
//             </button>
//           </div>

//           <nav className="flex flex-1 flex-col">
//             <ul role="list" className="flex flex-1 flex-col gap-y-7">
//               <li>
//                 <ul role="list" className="-mx-2 space-y-1">
//                   {navigation.map((item) => {
//                     const Icon = item.icon;

//                     if (item.children) {
//                       const isOpen = openDropdown === item.name;

//                       return (
//                         <li key={item.name}>
//                           <button
//                             onClick={() =>
//                               setOpenDropdown(isOpen ? null : item.name)
//                             }
//                             className={`group flex w-full items-center justify-between rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200 ${
//                               isOpen
//                                 ? "bg-gradient-to-r from-blue-50 to-emerald-50 text-blue-600 shadow-sm border border-blue-100"
//                                 : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//                             }`}
//                           >
//                             <span className="flex items-center gap-x-3">
//                               <Icon className="h-6 w-6 shrink-0" />
//                               {item.name}
//                             </span>
//                             <ChevronDown
//                               className={`h-4 w-4 transition-transform ${
//                                 isOpen ? "rotate-180" : ""
//                               }`}
//                             />
//                           </button>

//                           {/* Dropdown menu */}
//                           {isOpen && (
//                             <ul className="mt-1 ml-10 space-y-1">
//                               {item.children.map((child) => (
//                                 <li key={child.name}>
//                                   <NavLink
//                                     to={child.href}
//                                     className={({ isActive }) => `
//                                       block rounded-lg px-3 py-2 text-sm font-medium transition-colors
//                                       ${
//                                         isActive
//                                           ? "text-blue-600 bg-blue-50"
//                                           : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
//                                       }
//                                     `}
//                                     onClick={() => setIsOpen(false)}
//                                   >
//                                     {child.name}
//                                   </NavLink>
//                                 </li>
//                               ))}
//                             </ul>
//                           )}
//                         </li>
//                       );
//                     }

//                     return (
//                       <li key={item.name}>
//                         <NavLink
//                           to={item.href!}
//                           className={({ isActive }) => `
//                             group flex gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200
//                             ${
//                               isActive
//                                 ? "bg-gradient-to-r from-blue-50 to-emerald-50 text-blue-600 shadow-sm border border-blue-100"
//                                 : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
//                             }
//                           `}
//                           onClick={() => setIsOpen(false)}
//                         >
//                           <Icon className="h-6 w-6 shrink-0" />
//                           {item.name}
//                         </NavLink>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </li>

//               {/* Logout */}
//               <li className="mt-auto">
//                 <button
//                   onClick={handleLogout}
//                   className="group -mx-2 flex w-full gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
//                 >
//                   <LogOut className="h-6 w-6 shrink-0" />
//                   Sign out
//                 </button>
//               </li>
//             </ul>
//           </nav>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sidebar;



import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  Home,
  User,
  Building2,
  Heart,
  CreditCard,
  Gift,
  Settings,
  LogOut,
  X,
  BarChart3,
  Wallet,
  ChevronDown,
  ClipboardList,
  Users,
} from "lucide-react";

import logo from "../../assets/logo/CompanyLogo.png";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  activePanel: "user" | "agent"; // 👈 Add this prop
}

import { usePanel } from "../../contexts/PanelContext";

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const { activePanel } = usePanel();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // ----------------- USER NAVIGATION -----------------
  const userNavigation = [
    { name: "Overview", href: "/dashboard/overview", icon: BarChart3 },
    { name: "Profile", href: "/dashboard/profile", icon: User },
    {
      name: "Properties",
      icon: Building2,
      children: [
        { name: "My Properties", icon: Building2, href: "/dashboard/properties/my" },
        { name: "Buy New Property", icon: Building2, href: "/dashboard/properties/buy" },
      ],
    },
    { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
    { name: "Payments", href: "/dashboard/payments", icon: CreditCard },
    { name: "Wallet", href: "/dashboard/wallet", icon: Wallet },
    { name: "Rewards", href: "/dashboard/rewards", icon: Gift },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  // ----------------- AGENT NAVIGATION -----------------
  const agentNavigation = [
    { name: "Agent Dashboard", href: "/agent/overview", icon: BarChart3 },
    { name: "My Clients", href: "/agent/clients", icon: Users },
    { name: "Leads", href: "/agent/leads", icon: ClipboardList },
    {
      name: "Property Management",
      icon: Building2,
      children: [
        { name: "Listed Properties", icon: Building2, href: "/agent/properties/listed" },
        { name: "Add New Property", icon: Building2, href: "/agent/properties/add" },
      ],
    },
    { name: "Payments", href: "/agent/payments", icon: CreditCard },
    { name: "Wallet", href: "/agent/wallet", icon: Wallet },
    { name: "Rewards", href: "/agent/rewards", icon: Gift },
    { name: "Settings", href: "/agent/settings", icon: Settings },
  ];

  // Choose menu based on active panel
  const navigation = activePanel === "agent" ? agentNavigation : userNavigation;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-gray-900/80 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 z-50 flex w-72 flex-col transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        {/* Sidebar content */}
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-6 pb-4 shadow-xl">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2">
                <img src={logo} className="h-8 w-8 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-900">
                ODH Developers Pvt Ltd
              </span>
            </div>
            <button
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const isDropdown = !!item.children;

                    if (isDropdown) {
                      const isOpenDropdown = openDropdown === item.name;

                      return (
                        <li key={item.name}>
                          <button
                            onClick={() =>
                              setOpenDropdown(isOpenDropdown ? null : item.name)
                            }
                            className={`group flex w-full items-center justify-between rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200 ${
                              isOpenDropdown
                                ? "bg-gradient-to-r from-blue-50 to-emerald-50 text-blue-600 shadow-sm border border-blue-100"
                                : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                            }`}
                          >
                            <span className="flex items-center gap-x-3">
                              <Icon className="h-6 w-6 shrink-0" />
                              {item.name}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isOpenDropdown ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {/* Dropdown menu */}
                          {isOpenDropdown && (
                            <ul className="mt-1 ml-10 space-y-1">
                              {item.children!.map((child) => (
                                <li key={child.name}>
                                  <NavLink
                                    to={child.href}
                                    className={({ isActive }) => `
                                      block rounded-lg px-3 py-2 text-sm font-medium transition-colors
                                      ${
                                        isActive
                                          ? "text-blue-600 bg-blue-50"
                                          : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                                      }
                                    `}
                                    onClick={() => setIsOpen(false)}
                                  >
                                    {child.name}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    }

                    return (
                      <li key={item.name}>
                        <NavLink
                          to={item.href!}
                          className={({ isActive }) => `
                            group flex gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200
                            ${
                              isActive
                                ? "bg-gradient-to-r from-blue-50 to-emerald-50 text-blue-600 shadow-sm border border-blue-100"
                                : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                            }
                          `}
                          onClick={() => setIsOpen(false)}
                        >
                          <Icon className="h-6 w-6 shrink-0" />
                          {item.name}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </li>

              {/* Logout */}
              <li className="mt-auto">
                <button
                  onClick={handleLogout}
                  className="group -mx-2 flex w-full gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                >
                  <LogOut className="h-6 w-6 shrink-0" />
                  Sign out
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;


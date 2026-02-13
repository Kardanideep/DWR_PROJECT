import { Routes, Route } from "react-router-dom";
import AdminLayout from "./Components/AdminLayout/AdminLayout";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Users from "./Pages/Users/AllUser/Users";
import Vendors from "./Pages/Vendors/AllVendor/Vendors";
import AllServices from "./Pages/AllServices/AllServices";
import Price from "./Pages/PriceManage/Price/Price";
import ViewUser from "./Pages/Users/ViewUser/ViewUser";
import ViewVendor from "./Pages/Vendors/ViewVendor/ViewVendor";
import ServiceOffer from "./Pages/Vendors/ServiceOffer/ServiceOffer";
import UserEdit from "./Pages/Users/EditUser/EditUser";
import VendorEdit from "./Pages/Vendors/EditVendor/EditVendor"
import ServiceEdit from "./Pages/Vendors/ServiceEdit/ServiceEdit";
import ViewPriceDetalis from "./Pages/PriceManage/PriceDetails/PriceDetails"


import { AdminUsersProvider } from "./Context/AdminUsersContext";
import { AdminVendorsProvider } from "./Context/AdminVendorsContext";
import { AdminServicesProvider } from "./Context/AdminServicesContext";




const AdminRoutes = () => {
  return (
    <AdminUsersProvider>
      <AdminVendorsProvider>
        <AdminServicesProvider>


          <AdminLayout>
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="vendors" element={<Vendors />} />
              <Route path="vendors/services" element={<AllServices />} />
              <Route path="price" element={<Price />} />
              <Route path="users/view/:id" element={<ViewUser />} />
              <Route path="vendors/view/:id" element={<ViewVendor />} />
              <Route path="vendors/service/:id" element={<ServiceOffer />} />
              <Route path="users/edit/:id" element={<UserEdit/>} />
              <Route path="vendors/edit/:id" element={<VendorEdit/>} />
              <Route path="services/edit/:id" element={<ServiceEdit/>} />
              <Route path="price/:id" element={<ViewPriceDetalis />} />
            </Routes>
          </AdminLayout>


        </AdminServicesProvider>
      </AdminVendorsProvider>
    </AdminUsersProvider>
  );
};

export default AdminRoutes;

import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Bounties from './pages/bounties';
import BountiesCreate from './pages/bountiesCreate';
import BountiesEdit from './pages/bountiesEdit';
import BountyDetails from './pages/bountyDetails';

import ContactCreate from './pages/contactCreate';
import ContactEdit from './pages/contactEdit';
import Contacts from './pages/contacts';

import Dashboard from './pages/dashboard';
import Login from './pages/login';

import OrganizationCreate from './pages/organizationCreate';
import OrganizationEdit from './pages/organizationEdit';
import Organizations from './pages/organizations';

import PaymentCreate from './pages/paymentCreate';
import Payments from './pages/Payments';
import PaymentsEdit from './pages/PaymentsEdit';

import ProgramEdit from './pages/ProgramEdit';
import Programs from './pages/Programs';
import ProgramsCreate from './pages/ProgramsCreate';

import Search from './pages/Search';

import SocialMedia from './pages/SocialMedia';
import SocialMediaAdds from './pages/SocialMediaAdds';
import SocialMediaEdit from './pages/SocialMediaEdit';

import Triage from './pages/Triage';
import TriageCreate from './pages/TriageCreate';
import TriageEdit from './pages/TriageEdit';

import UserCreate from './pages/UserCreate';
import UserEdit from './pages/UserEdit';
import Users from './pages/Users';

import VulnerabilitiesCreate from './pages/VulnerabilitiesCreate';
import VulnerabilityDetails from './pages/VulnerabilityDetails';
import VulnerabilityEdit from './pages/VulnerabilityEdit';
import Vulnerabilities from './pages/Vulnerabilities';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route index element={<Dashboard />} />

        {/* Users */}
        <Route path="users" element={<Users />} />
        <Route path="users/create" element={<UserCreate />} />
        <Route path="users/edit/" element={<UserEdit />} />

        {/* Organizations */}
        <Route path="organizations" element={<Organizations />} />
        <Route path="organizations/create" element={<OrganizationCreate />} />
        <Route path="organizations/edit/" element={<OrganizationEdit />} />

        {/* Bounties */}
        <Route path="bounties" element={<Bounties />} />
        <Route path="bounties/create" element={<BountiesCreate />} />
        <Route path="bounties/edit/" element={<BountiesEdit />} />
        <Route path="bounties/details/" element={<BountyDetails />} />

        {/* Programs */}
        <Route path="programs" element={<Programs />} />
        <Route path="programs/create" element={<ProgramsCreate />} />
        <Route path="programs/edit/" element={<ProgramEdit />} />

        {/* Payments */}
        <Route path="payments" element={<Payments />} />
        <Route path="payments/create" element={<PaymentCreate />} />
        <Route path="payments/edit/" element={<PaymentsEdit />} />

        {/* Social Media */}
        <Route path="social-media" element={<SocialMedia />} />
        <Route path="social-media/add" element={<SocialMediaAdds />} />
        <Route path="social-media/edit/" element={<SocialMediaEdit />} />

        {/* Triage */}
        <Route path="triage" element={<Triage />} />
        <Route path="triage/create" element={<TriageCreate />} />
        <Route path="triage/edit/" element={<TriageEdit />} />

        {/* Vulnerabilities */}
        <Route path="vulnerabilities" element={<Vulnerabilities />} />
        <Route path="vulnerabilities/create" element={<VulnerabilitiesCreate />} />
        <Route path="vulnerabilities/details/" element={<VulnerabilityDetails />} />
        <Route path="vulnerabilities/edit/" element={<VulnerabilityEdit />} />

        {/* Contacts */}
        <Route path="contacts" element={<Contacts />} />
        <Route path="contacts/create" element={<ContactCreate />} />
        <Route path="contacts/edit/" element={<ContactEdit />} />

        {/* Search */}
        <Route path="search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

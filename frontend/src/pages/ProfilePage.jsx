import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProfilePage() {
  const { currentUser, isAdmin, switchRole, logout } = useAuth();
  const name = currentUser?.name ?? "Guest User";
  const email = currentUser?.email ?? "No active account";

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <header className="relative mb-12 overflow-hidden rounded-[24px] bg-stone-200 p-8">
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-stone-900 text-3xl font-black text-white">{name.charAt(0)}</div>
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.22em] text-kinetic-800">Gourmet Member</p>
              <h1 className="text-4xl font-extrabold tracking-tight text-stone-950">{name}</h1>
              <p className="text-stone-500">{email}</p>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-kinetic-800 px-6 py-3 font-bold text-white" onClick={logout} type="button"><span className="material-symbols-outlined text-base">logout</span>Logout</button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-6 md:col-span-4">
          <div className="rounded-[24px] bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-stone-500">Account Navigation</h2>
            <div className="space-y-2">
              <Link className="flex items-center justify-between rounded-lg bg-red-50 p-4 font-bold text-red-700" to="/profile"><span className="flex items-center gap-3"><span className="material-symbols-outlined">person</span>Personal Details</span><span className="material-symbols-outlined text-sm">chevron_right</span></Link>
              <Link className="flex items-center justify-between rounded-lg p-4 font-semibold text-stone-600 hover:bg-stone-100" to="/orders"><span className="flex items-center gap-3"><span className="material-symbols-outlined">history</span>Order History</span><span className="material-symbols-outlined text-sm">chevron_right</span></Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[20px] bg-amber-100 p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-900">Role</p>
            <div className="mt-3 text-4xl font-black tracking-[-0.05em] text-amber-950">{isAdmin ? "Admin" : "User"}</div>
            <p className="mt-2 text-sm text-amber-900/80">Change the current account mode from here when needed.</p>
            <button className="mt-5 rounded-lg bg-white px-5 py-2 text-sm font-bold text-stone-900" onClick={switchRole} type="button">Switch Role</button>
          </div>
        </div>

        <div className="space-y-6 md:col-span-8">
          <div className="rounded-[20px] bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center justify-between"><h2 className="text-2xl font-extrabold tracking-tight text-stone-950">Account Information</h2><button className="text-sm font-bold text-kinetic-800" type="button">Update Info</button></div>
            <div className="grid gap-8 md:grid-cols-2">
              <div><label className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Full Name</label><p className="mt-1 text-lg font-semibold text-stone-950">{name}</p></div>
              <div><label className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Email Address</label><p className="mt-1 text-lg font-semibold text-stone-950">{email}</p></div>
              <div><label className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Reward Points</label><p className="mt-1 text-lg font-semibold text-stone-950">{currentUser?.rewards ?? 0}</p></div>
              <div><label className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Saved Addresses</label><p className="mt-1 text-lg font-semibold text-stone-950">{currentUser?.savedAddresses ?? 0}</p></div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border-l-4 border-kinetic-800 bg-stone-100 p-6 shadow-sm"><h3 className="font-bold text-stone-950">Urban Sanctuary</h3><p className="mt-2 text-sm leading-6 text-stone-500">742 Evergreen Terrace,<br />Springfield, OR 97403</p></div>
            <div className="rounded-[24px] bg-white p-6 shadow-sm"><h3 className="font-bold text-stone-950">Design Studio</h3><p className="mt-2 text-sm leading-6 text-stone-500">2021 Fashion District,<br />Building B, 4th Floor, NY 10018</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
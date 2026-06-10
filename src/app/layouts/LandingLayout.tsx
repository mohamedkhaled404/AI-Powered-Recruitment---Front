import { Outlet } from 'react-router';

export default function LandingLayout() {
  return (
    <div className="min-h-screen bg-[#0a0b1a]">
      <Outlet />
    </div>
  );
}

import { Link, NavLink, Outlet } from 'react-router-dom';
import logo from '../assets/lisk-logo.jpg';
import { useApp } from '../store/AppContext';
import CurrencySwitcher from './CurrencySwitcher';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium ${isActive ? 'text-ink' : 'text-ink/50 hover:text-ink'}`;

export default function Layout() {
  const { activeDesign, activeMeasurements, orders } = useApp();
  const cartReady = Boolean(activeDesign && activeMeasurements);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="LISK" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-serif text-xl font-semibold tracking-wide">LISK</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={navClass}>
              Collection
            </NavLink>
            <NavLink to="/measurements" className={navClass}>
              Measurements
            </NavLink>
            <NavLink to="/orders" className={navClass}>
              Orders{orders.length > 0 ? ` (${orders.length})` : ''}
            </NavLink>
            <NavLink to="/checkout" className={navClass}>
              Checkout{cartReady ? ' •' : ''}
            </NavLink>
          </nav>
          <CurrencySwitcher />
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 md:pb-16">
        <Outlet />
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around border-t border-line bg-white py-3 md:hidden">
        <NavLink to="/" className={navClass}>
          Collection
        </NavLink>
        <NavLink to="/measurements" className={navClass}>
          Measure
        </NavLink>
        <NavLink to="/orders" className={navClass}>
          Orders
        </NavLink>
        <NavLink to="/checkout" className={navClass}>
          Checkout{cartReady ? ' •' : ''}
        </NavLink>
      </nav>
      <footer className="border-t border-line py-6 text-center text-xs text-ink/40">
        LISK prototype — mock data only, no real payments or authentication.
      </footer>
    </div>
  );
}
